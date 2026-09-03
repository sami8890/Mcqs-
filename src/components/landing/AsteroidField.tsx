import React, { useEffect, useRef } from 'react';

interface Meteor {
  x: number;
  y: number;
  length: number;
  speed: number;
  size: number;
  opacity: number;
  angle: number; // in radians
  color: string;
  glowColor: string;
  trail: { x: number; y: number; alpha: number }[];
}

export const AsteroidField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || 600;
    };

    window.addEventListener('resize', handleResize);

    const meteorPalette = [
      { color: '#34D399', glow: 'rgba(52, 211, 153, 0.6)' }, // Emerald
      { color: '#FCD34D', glow: 'rgba(252, 211, 77, 0.6)' },  // Amber/Gold
      { color: '#6EE7B7', glow: 'rgba(110, 231, 183, 0.5)' }, // Mint
      { color: '#38BDF8', glow: 'rgba(56, 189, 248, 0.5)' },  // Cyan
    ];

    const meteors: Meteor[] = [];
    const maxMeteors = 6;

    const createMeteor = (initial = false): Meteor => {
      const palette = meteorPalette[Math.floor(Math.random() * meteorPalette.length)];
      const angle = (Math.PI / 180) * (125 + (Math.random() * 15 - 7.5)); // ~125 deg angle (top-right to bottom-left)
      const startX = Math.random() * (width + 300) - 100;
      const startY = initial ? Math.random() * height * 0.7 - 100 : -50 - Math.random() * 150;

      return {
        x: startX,
        y: startY,
        length: 80 + Math.random() * 140,
        speed: 6 + Math.random() * 9,
        size: 1.8 + Math.random() * 2.2,
        opacity: 0.6 + Math.random() * 0.4,
        angle,
        color: palette.color,
        glowColor: palette.glow,
        trail: [],
      };
    };

    // Initialize initial meteors
    for (let i = 0; i < maxMeteors; i++) {
      meteors.push(createMeteor(true));
    }

    let lastSpawn = performance.now();

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Periodically add new asteroid if under count
      if (time - lastSpawn > 800 && meteors.length < maxMeteors + 2) {
        if (Math.random() < 0.6) {
          meteors.push(createMeteor(false));
          lastSpawn = time;
        }
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];

        // Move meteor along angle
        const vx = Math.cos(m.angle) * m.speed;
        const vy = Math.sin(m.angle) * m.speed;

        m.x += vx;
        m.y += vy;

        // Record trail for particle glow
        m.trail.push({ x: m.x, y: m.y, alpha: m.opacity });
        if (m.trail.length > 18) {
          m.trail.shift();
        }

        // Draw glowing tail
        const tailX = m.x - Math.cos(m.angle) * m.length;
        const tailY = m.y - Math.sin(m.angle) * m.length;

        const gradient = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        gradient.addColorStop(0, m.color);
        gradient.addColorStop(0.3, m.glowColor);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = m.size;
        ctx.lineCap = 'round';
        ctx.shadowBlur = 14;
        ctx.shadowColor = m.color;
        ctx.stroke();

        // Draw glowing head
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowBlur = 18;
        ctx.shadowColor = m.color;
        ctx.fill();

        // Small fiery spark trail
        if (Math.random() < 0.35) {
          ctx.beginPath();
          const sparkOffset = (Math.random() - 0.5) * 6;
          ctx.arc(m.x - vx * 0.5 + sparkOffset, m.y - vy * 0.5 + sparkOffset, m.size * 0.6, 0, Math.PI * 2);
          ctx.fillStyle = m.color;
          ctx.shadowBlur = 8;
          ctx.fill();
        }

        ctx.restore();

        // Remove if off-screen
        if (m.y > height + 150 || m.x < -200 || m.x > width + 300) {
          meteors.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-65 mix-blend-screen"
      aria-hidden="true"
    />
  );
};
