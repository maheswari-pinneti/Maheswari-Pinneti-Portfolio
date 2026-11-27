import React, { useEffect, useRef } from 'react';

export const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    class Particle3D {
      x: number = 0;
      y: number = 0;
      z: number = 0;
      baseSize: number = 1;
      speedZ: number = 0.5;
      color: string = '';

      constructor() {
        this.reset();
      }

      reset() {
        this.x = (Math.random() - 0.5) * width * 1.5;
        this.y = (Math.random() - 0.5) * height * 1.5;
        this.z = Math.random() * 800 + 200;
        this.baseSize = Math.random() * 2 + 1;
        this.speedZ = Math.random() * 0.8 + 0.3;
        this.color = Math.random() > 0.4 ? 'rgba(6, 182, 212,' : 'rgba(139, 92, 246,';
      }

      update() {
        this.z -= this.speedZ;
        if (this.z <= 10) this.reset();
      }

      draw(c: CanvasRenderingContext2D) {
        const fov = 350;
        const scale = fov / this.z;
        const projX = this.x * scale + width / 2;
        const projY = this.y * scale + height / 2;
        const size = this.baseSize * scale;

        if (projX >= 0 && projX <= width && projY >= 0 && projY <= height) {
          const alpha = Math.min(1, (1000 - this.z) / 700) * 0.5;
          c.beginPath();
          c.arc(projX, projY, Math.max(0.5, size), 0, Math.PI * 2);
          c.fillStyle = `${this.color} ${alpha})`;
          c.fill();
        }
      }
    }

    const particles: Particle3D[] = [];
    const count = Math.min(window.innerWidth < 768 ? 35 : 70, 80);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle3D());
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.update();
        p.draw(ctx);
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} id="bg-canvas" />;
};
