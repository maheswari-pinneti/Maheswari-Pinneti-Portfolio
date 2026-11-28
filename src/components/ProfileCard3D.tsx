import React, { useState, useRef, useEffect, useCallback } from 'react';
import { TiltState, WordPressProfilePayload } from '../types/portfolio';
import { FoldyPane, FoldAppearance, FOLD_APPEARANCES } from './FoldyPane';

interface ProfileCard3DProps {
  profile: WordPressProfilePayload;
  isFlipped?: boolean;
  onFlipChange?: (isFlipped: boolean) => void;
}

export const ProfileCard3D: React.FC<ProfileCard3DProps> = ({ profile, isFlipped: propIsFlipped, onFlipChange }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [internalFlipped, setInternalFlipped] = useState<boolean>(false);
  const isFlipped = propIsFlipped !== undefined ? propIsFlipped : internalFlipped;
  const [foldProgress, setFoldProgress] = useState<number>(isFlipped ? 1 : 0);
  const [appearance, setAppearance] = useState<FoldAppearance>('frosted');
  const [tilt, setTilt] = useState<TiltState>({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    isHovered: false
  });

  useEffect(() => {
    setFoldProgress(isFlipped ? 1 : 0);
  }, [isFlipped]);

  const handleFoldProgressChange = useCallback((next: number) => {
    setFoldProgress(next);
    if (next === 1 && !isFlipped) {
      setInternalFlipped(true);
      if (onFlipChange) onFlipChange(true);
    } else if (next === 0 && isFlipped) {
      setInternalFlipped(false);
      if (onFlipChange) onFlipChange(false);
    }
  }, [isFlipped, onFlipChange]);

  const toggleFlip = useCallback(() => {
    const next = !isFlipped;
    setInternalFlipped(next);
    setFoldProgress(next ? 1 : 0);
    if (onFlipChange) onFlipChange(next);
  }, [isFlipped, onFlipChange]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isFlipped || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;

    const diffX = e.clientX - cardCenterX;
    const diffY = e.clientY - cardCenterY;

    // Only tilt when cursor is within 450px radius
    const distance = Math.hypot(diffX, diffY);
    if (distance < 500) {
      const maxTilt = 18; // Maximum tilt angle in degrees
      const rotX = (-diffY / (rect.height / 2)) * maxTilt;
      const rotY = (diffX / (rect.width / 2)) * maxTilt;

      const glareX = Math.min(Math.max(((e.clientX - rect.left) / rect.width) * 100, 0), 100);
      const glareY = Math.min(Math.max(((e.clientY - rect.top) / rect.height) * 100, 0), 100);

      setTilt({
        rotateX: parseFloat(rotX.toFixed(2)),
        rotateY: parseFloat(rotY.toFixed(2)),
        glareX: parseFloat(glareX.toFixed(1)),
        glareY: parseFloat(glareY.toFixed(1)),
        isHovered: true
      });
    } else {
      setTilt(prev => prev.isHovered ? { ...prev, rotateX: 0, rotateY: 0, isHovered: false } : prev);
    }
  }, [isFlipped]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  // Mobile Device Orientation Gyroscope
  useEffect(() => {
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (isFlipped || !e.gamma || !e.beta) return;
      const tiltX = Math.min(Math.max(e.beta - 45, -18), 18);
      const tiltY = Math.min(Math.max(e.gamma, -18), 18);
      setTilt(prev => ({
        ...prev,
        rotateX: parseFloat(tiltX.toFixed(2)),
        rotateY: parseFloat(tiltY.toFixed(2)),
        isHovered: true
      }));
    };

    if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', handleOrientation);
    }
    return () => {
      if (window.DeviceOrientationEvent) {
        window.removeEventListener('deviceorientation', handleOrientation);
      }
    };
  }, [isFlipped]);

  const cardTransform = foldProgress > 0.02
    ? 'none'
    : `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`;

  const frontFace = (
    <div className="card-face card-face-front" style={{ transform: 'none', position: 'relative', height: '100%' }}>
      <div
        className="card-glare"
        style={{
          opacity: tilt.isHovered ? 1 : 0,
          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 255, 255, 0.16), transparent 60%)`
        }}
      />

      <div className="card-header-3d depth-1">
        <span className="developer-id-tag">DEV PROFILE // 2026</span>
        <div className="wp-react-duo">
          <span className="badge-icon badge-react" title="React Specialist">⚛</span>
          <span className="badge-icon badge-wp" title="WordPress Developer">W</span>
        </div>
      </div>

      <div className="avatar-center depth-3">
        <div className="avatar-sphere">MP</div>
        <h2 className="card-name">{profile.name}</h2>
        <div className="card-role">{profile.title}</div>
        <div className="card-location">{profile.location}</div>
      </div>

      <div className="card-stats-grid depth-2">
        <div className="stat-item">
          <div className="val">14+</div>
          <div className="lbl">GitHub Repos</div>
        </div>
        <div className="stat-item">
          <div className="val">22+</div>
          <div className="lbl">Verified Certs</div>
        </div>
        <div className="stat-item">
          <div className="val">2</div>
          <div className="lbl">Papers (IARJSET)</div>
        </div>
      </div>

      <div className="card-footer-3d depth-2">
        <button
          type="button"
          className="btn-flip"
          onClick={(e) => {
            e.stopPropagation();
            toggleFlip();
          }}
          aria-label="Fold card to explore multi-domain stack"
        >
          <span>Explore Multi-Domain Stack</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );

  const backFace = (
    <div className="card-face card-face-back" style={{ transform: 'none', position: 'relative', height: '100%' }}>
      <div className="back-header depth-1">
        <h3 className="back-title">Multi-Domain Stack</h3>
        <p className="back-subtitle">React, Salesforce, AI/ML & BI Analytics</p>
      </div>

      <div className="wp-stack-list depth-2">
        <div className="wp-stack-item">
          <span className="wp-stack-item-icon">SF</span>
          <div className="wp-stack-item-text">
            <h4>Salesforce Architecture</h4>
            <p>Lightning Web Components (LWC), Apex, SOQL & Flows.</p>
          </div>
        </div>

        <div className="wp-stack-item">
          <span className="wp-stack-item-icon">AI</span>
          <div className="wp-stack-item-text">
            <h4>AI/ML & Computer Vision</h4>
            <p>LSTM Deep Learning, Chest X-ray CNN, and GenAI Chatbots.</p>
          </div>
        </div>

        <div className="wp-stack-item">
          <span className="wp-stack-item-icon">BI</span>
          <div className="wp-stack-item-text">
            <h4>Power BI Executive Analytics</h4>
            <p>DAX modeling, Star Schema, Power Query ETL, and HR Dashboards.</p>
          </div>
        </div>

        <div className="wp-stack-item">
          <span className="wp-stack-item-icon">WP</span>
          <div className="wp-stack-item-text">
            <h4>React & WordPress Ecosystem</h4>
            <p>Gutenberg blocks, Headless REST API, and RBAC dashboards.</p>
          </div>
        </div>
      </div>

      <div className="card-footer-3d depth-2">
        <button
          type="button"
          className="btn-flip"
          onClick={(e) => {
            e.stopPropagation();
            toggleFlip();
          }}
          aria-label="Unfold card back to overview"
        >
          <span>← Back to Overview</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="profile-3d-wrapper">
      <div
        ref={cardRef}
        className={`card-3d ${isFlipped ? 'flipped' : ''}`}
        style={{ transform: cardTransform }}
        role="region"
        aria-label="Interactive Foldy Profile Card"
      >
        <FoldyPane
          progress={foldProgress}
          onProgressChange={handleFoldProgressChange}
          style={{ appearance, choreography: 'pageTurn', hinge: 'left' }}
          source={frontFace}
          destination={backFace}
        />
      </div>

      <div className="foldy-controls">
        <div className="foldy-material-pills" role="group" aria-label="Foldy glass material">
          {FOLD_APPEARANCES.map((mat) => (
            <button
              key={mat.id}
              type="button"
              className={`foldy-mat-btn ${appearance === mat.id ? 'active' : ''}`}
              onClick={() => setAppearance(mat.id)}
            >
              {mat.label}
            </button>
          ))}
        </div>
        <div className="card-hint">
          <span>Swipe card or click to fold • Glass optics powered by{' '}
            <a href="https://github.com/InsaneArts/foldy" target="_blank" rel="noreferrer" className="foldy-credit-link">
              Foldy
            </a>
          </span>
        </div>
      </div>
    </div>
  );
};
