import React, { useEffect, useRef, useState } from 'react';

interface HalftoneWaveBackgroundProps {
  variant?: 'canvas' | 'crimson-card';
  className?: string;
}

/**
 * Renders the crimson-and-ivory halftone wave aesthetic:
 * - "canvas": Fixed full-viewport backdrop combining a warm ivory field (#F7ECEC)
 *   with a diagonal halftone dot matrix modulated by vertical caustic fabric folds,
 *   plus gentle mouse/scroll parallax and automatic prefers-reduced-motion fallback.
 * - "crimson-card": Frosted deep-crimson focal backdrop with subtle halftone sheen
 *   and high-contrast burgundy scrim for readable #FFF8F8 foreground text.
 */
export const HalftoneWaveBackground: React.FC<HalftoneWaveBackgroundProps> = ({
  variant = 'canvas',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const layerRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  // Draw crisp diagonal halftone dot matrix modulated by vertical caustic fabric waves
  useEffect(() => {
    if (variant !== 'canvas') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderHalftone = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      // Slight overscan margin so subtle scroll/pointer parallax never reveals edges
      const pad = 48;
      const w = vw + pad * 2;
      const h = vh + pad * 2;

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Warm ivory base
      ctx.fillStyle = '#F7ECEC';
      ctx.fillRect(0, 0, w, h);

      // Soft vertical caustic blush bands before halftone dot pass
      const foldBands = [0.14, 0.34, 0.56, 0.78, 0.92];
      foldBands.forEach((pos, idx) => {
        const cx = w * pos;
        const radius = w * (idx % 2 === 0 ? 0.16 : 0.12);
        const grad = ctx.createLinearGradient(cx - radius, 0, cx + radius, 0);
        grad.addColorStop(0, 'rgba(201, 42, 50, 0)');
        grad.addColorStop(0.5, idx % 2 === 0 ? 'rgba(201, 42, 50, 0.085)' : 'rgba(181, 34, 42, 0.065)');
        grad.addColorStop(1, 'rgba(201, 42, 50, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(cx - radius, 0, radius * 2, h);
      });

      // Diagonal 45-degree halftone grid modulated by vertical fabric folds
      const step = 11;
      const halfStep = step / 2;

      for (let row = 0; row * halfStep < h + step; row += 1) {
        const y = row * halfStep;
        const ny = y / h;
        const offsetX = row % 2 === 0 ? 0 : halfStep;

        for (let col = 0; col * step < w + step; col += 1) {
          const x = col * step + offsetX;
          const nx = x / w;

          // Flowing vertical fabric fold caustics (inspired by the crimson-and-ivory wave print)
          const fold1 = Math.sin(nx * 13.5 + ny * 2.1 + Math.sin(ny * 4.2) * 0.85);
          const fold2 = Math.cos(nx * 23.0 - ny * 1.4 + Math.sin(nx * 7.0) * 0.65);
          const fold3 = Math.sin((nx * 6.5 + ny * 3.1) * Math.PI);
          const waveIntensity = (fold1 * 0.5 + fold2 * 0.3 + fold3 * 0.2 + 1) * 0.5;

          // Edge fade slightly stronger near corners, keeping center editorial calm
          const edgeBoost = 0.72 + Math.abs(nx - 0.5) * 0.55;
          const norm = Math.max(0.08, Math.min(1, waveIntensity * edgeBoost));

          const radius = 0.7 + Math.pow(norm, 1.55) * 2.75;
          const alpha = 0.08 + norm * 0.31;

          ctx.fillStyle =
            norm > 0.68
              ? `rgba(181, 34, 42, ${alpha.toFixed(3)})`
              : `rgba(201, 42, 50, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Gentle center ivory veil so underlying halftone texture stays calm and atmospheric
      const veil = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.1, w * 0.5, h * 0.45, w * 0.75);
      veil.addColorStop(0, 'rgba(247, 236, 236, 0.38)');
      veil.addColorStop(1, 'rgba(247, 236, 236, 0.06)');
      ctx.fillStyle = veil;
      ctx.fillRect(0, 0, w, h);
    };

    renderHalftone();
    window.addEventListener('resize', renderHalftone);
    return () => window.removeEventListener('resize', renderHalftone);
  }, [variant]);

  // Subtle GPU-composited scroll + pointer parallax (skipped when prefers-reduced-motion)
  useEffect(() => {
    if (variant !== 'canvas' || reducedMotion) return;
    const layer = layerRef.current;
    if (!layer) return;

    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;
    let scrollOffset = 0;

    const commitTransform = () => {
      rafId = 0;
      const tx = Math.max(-18, Math.min(18, pointerX));
      const ty = Math.max(-24, Math.min(24, pointerY - scrollOffset));
      layer.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(commitTransform);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      const ry = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      pointerX = -rx * 16;
      pointerY = -ry * 12;
      schedule();
    };

    const handleScroll = () => {
      scrollOffset = Math.min(18, window.scrollY * 0.025);
      schedule();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      layer.style.transform = 'translate3d(0, 0, 0)';
    };
  }, [variant, reducedMotion]);

  if (variant === 'crimson-card') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden select-none [contain:paint] ${className}`}
      >
        {/* Deep crimson-to-burgundy editorial base */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#4A0A10] via-[#8E1720] to-[#C92A32]" />

        {/* Flowing vertical caustic highlights */}
        <div
          className="absolute inset-0 opacity-75"
          style={{
            background:
              'radial-gradient(ellipse 46% 90% at 78% 18%, rgba(255, 248, 248, 0.22) 0%, rgba(201, 42, 50, 0.08) 55%, transparent 78%), radial-gradient(ellipse 35% 80% at 45% 85%, rgba(255, 232, 234, 0.14) 0%, transparent 70%)',
          }}
        />

        {/* Diagonal crimson/ivory halftone dot matrix overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="crimson-card-halftone"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <circle cx="2.5" cy="2.5" r="1.35" fill="#FFF8F8" fillOpacity="0.45" />
              <circle cx="7.5" cy="7.5" r="0.95" fill="#2A0B0E" fillOpacity="0.55" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#crimson-card-halftone)" />
        </svg>

        {/* Left-to-right high-contrast burgundy scrim ensuring WCAG AA/AAA text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2A0B0E]/92 via-[#4E0D14]/76 to-[#7D141B]/34" />

        {/* Crisp specular ivory top edge */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#FFF8F8]/10 via-[#FFF8F8]/35 to-[#FFF8F8]/10" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`no-print pointer-events-none fixed inset-0 z-0 overflow-hidden select-none [contain:strict] bg-[#F7ECEC] ${className}`}
    >
      <div
        ref={layerRef}
        className="absolute -inset-12 will-change-transform halftone-wave-dots"
      >
        <canvas ref={canvasRef} className="block w-full h-full" />
      </div>
    </div>
  );
};
