/**
 * FoldyPane — Web port of Foldy's hinged frosted-glass fold & page-turn animation.
 *
 * Original Swift/Metal library: https://github.com/InsaneArts/foldy
 * MIT License — Copyright (c) 2026 Foldy contributors; Portions Copyright (c) 2026 Elijah Semyonov.
 */

import React, { useRef, useState, useCallback, useEffect } from 'react';

export type FoldAppearance = 'frosted' | 'clear' | 'grain' | 'gloss' | 'ink' | 'midnight';
export type FoldChoreography = 'reveal' | 'pageTurn';
export type FoldHinge = 'left' | 'right';

export interface FoldStyle {
  appearance: FoldAppearance;
  choreography: FoldChoreography;
  hinge: FoldHinge;
  maxBlurPx?: number;
  perspectivePx?: number;
}

export const FOLD_APPEARANCES: { id: FoldAppearance; label: string }[] = [
  { id: 'frosted', label: 'Frosted' },
  { id: 'clear', label: 'Clear' },
  { id: 'grain', label: 'Grain' },
  { id: 'gloss', label: 'Gloss' },
  { id: 'ink', label: 'Ink' },
  { id: 'midnight', label: 'Midnight' }
];

interface FoldyPaneProps {
  progress: number; // 0 = front (source), 1 = back (destination)
  onProgressChange: (next: number) => void;
  style?: Partial<FoldStyle>;
  source: React.ReactNode;
  destination: React.ReactNode;
  className?: string;
}

export const FoldyPane: React.FC<FoldyPaneProps> = ({
  progress,
  onProgressChange,
  style: customStyle,
  source,
  destination,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ active: boolean; startX: number; startProgress: number; moved: boolean }>({
    active: false,
    startX: 0,
    startProgress: 0,
    moved: false
  });
  const [isDragging, setIsDragging] = useState(false);

  const appearance: FoldAppearance = customStyle?.appearance ?? 'frosted';
  const choreography: FoldChoreography = customStyle?.choreography ?? 'reveal';
  const hinge: FoldHinge = customStyle?.hinge ?? 'left';
  const maxBlurPx = customStyle?.maxBlurPx ?? 14;
  const perspectivePx = customStyle?.perspectivePx ?? 1400;

  const clamped = Math.max(0, Math.min(1, progress));
  const angleDeg = clamped * 90;
  const angleRad = (angleDeg * Math.PI) / 180;
  const lift = Math.sin(angleRad); // 0 at rest, 1 at 90deg

  // Optical properties derived from Foldy shader model (Docs/Shader.md)
  const blurRadius = appearance === 'clear' ? 0 : lift * maxBlurPx;
  const darkening = appearance === 'clear' ? 0 : appearance === 'midnight' ? lift * 0.42 : lift * 0.22;

  const sourceRotateY = hinge === 'left' ? -angleDeg : angleDeg;
  const sourceOpacity = choreography === 'reveal'
    ? clamped < 0.7 ? 1 : Math.max(0, 1 - (clamped - 0.7) / 0.3)
    : clamped < 0.5 ? 1 - clamped * 0.6 : Math.max(0, 1 - (clamped - 0.45) / 0.35);

  const destRotateY = choreography === 'pageTurn'
    ? (hinge === 'left' ? 90 - angleDeg : -(90 - angleDeg))
    : 0;
  const destOpacity = choreography === 'pageTurn'
    ? Math.min(1, clamped * 1.4)
    : Math.min(1, 0.25 + clamped * 0.75);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startProgress: clamped,
      moved: false
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  }, [clamped]);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !containerRef.current) return;
    const width = containerRef.current.offsetWidth || 380;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 4) dragState.current.moved = true;

    const delta = hinge === 'left' ? -dx / (width * 0.75) : dx / (width * 0.75);
    const next = Math.max(0, Math.min(1, dragState.current.startProgress + delta));
    onProgressChange(next);
  }, [hinge, onProgressChange]);

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const wasMoved = dragState.current.moved;
    dragState.current.active = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if pointer already released
    }

    if (wasMoved) {
      // Settle to nearer endpoint just like Foldy's .foldSwipe(progress:)
      onProgressChange(clamped >= 0.45 ? 1 : 0);
    }
  }, [clamped, onProgressChange]);

  // Ensure smooth CSS transitions only when not actively dragging
  useEffect(() => {
    if (!isDragging && clamped > 0 && clamped < 1) {
      const timer = setTimeout(() => {
        onProgressChange(clamped >= 0.5 ? 1 : 0);
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [isDragging, clamped, onProgressChange]);

  const originX = hinge === 'left' ? 'left center' : 'right center';
  const transitionStyle = isDragging
    ? 'none'
    : 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease, filter 0.35s ease';

  return (
    <div
      ref={containerRef}
      className={`foldy-container foldy-appearance-${appearance} ${className}`}
      style={{ perspective: `${perspectivePx}px` }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* Destination Plane (Stationary in .reveal, Unfolding in .pageTurn) */}
      <div
        className="foldy-pane foldy-destination"
        style={{
          transformOrigin: originX,
          transform: `rotateY(${destRotateY}deg)`,
          opacity: destOpacity,
          zIndex: clamped > 0.65 ? 3 : 1,
          pointerEvents: clamped > 0.65 ? 'auto' : 'none',
          transition: transitionStyle
        }}
      >
        {destination}
      </div>

      {/* Source Folding Glass Pane */}
      <div
        className="foldy-pane foldy-source"
        style={{
          transformOrigin: originX,
          transform: `rotateY(${sourceRotateY}deg)`,
          opacity: sourceOpacity,
          zIndex: clamped <= 0.65 ? 3 : 1,
          pointerEvents: clamped <= 0.65 ? 'auto' : 'none',
          filter: blurRadius > 0.2 ? `blur(${(blurRadius * 0.45).toFixed(2)}px) brightness(${(1 - darkening).toFixed(2)})` : undefined,
          transition: transitionStyle
        }}
      >
        {source}

        {/* Foldy Material Optical Overlay (Frosted / Grain / Gloss / Ink / Midnight) */}
        <div
          className="foldy-optics-overlay"
          style={{
            opacity: lift,
            backdropFilter: blurRadius > 0.1 ? `blur(${blurRadius.toFixed(1)}px)` : 'none',
            WebkitBackdropFilter: blurRadius > 0.1 ? `blur(${blurRadius.toFixed(1)}px)` : 'none',
            background:
              appearance === 'gloss'
                ? `linear-gradient(${hinge === 'left' ? '90deg' : '270deg'}, transparent ${Math.max(0, lift * 70 - 20)}%, rgba(255,255,255,${(0.28 * lift).toFixed(2)}) ${lift * 75}%, transparent ${Math.min(100, lift * 70 + 25)}%)`
                : appearance === 'ink'
                ? `linear-gradient(${hinge === 'left' ? '90deg' : '270deg'}, rgba(0,0,0,${(0.62 * lift).toFixed(2)}) 0%, rgba(0,0,0,0.12) 28%, transparent 65%)`
                : appearance === 'midnight'
                ? `rgba(12, 16, 36, ${(0.45 * lift).toFixed(2)})`
                : appearance === 'grain'
                ? `rgba(24, 24, 28, ${(0.24 * lift).toFixed(2)})`
                : 'transparent'
          }}
        />
      </div>
    </div>
  );
};
