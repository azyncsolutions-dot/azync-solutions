import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery';

// Fibonacci sphere + nearest-neighbour links, computed once at module load.
const N = 180;
const POINTS = Array.from({ length: N }, (_, i) => {
  const y = 1 - (i / (N - 1)) * 2;
  const r = Math.sqrt(1 - y * y);
  const th = Math.PI * (3 - Math.sqrt(5)) * i;
  return [Math.cos(th) * r, y, Math.sin(th) * r];
});
const LINKS = (() => {
  const seen = new Set();
  const out = [];
  POINTS.forEach((p, i) => {
    POINTS.map((q, j) => [j, (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2])
      .filter(([j]) => j !== i)
      .sort((a, b) => a[1] - b[1])
      .slice(0, 3)
      .forEach(([j]) => {
        const k = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!seen.has(k)) {
          seen.add(k);
          out.push([i, j]);
        }
      });
  });
  return out;
})();

/**
 * Interactive neural globe on <canvas>.
 * - Drawn outside React (no re-renders), ~1–2 ms per frame.
 * - Drag to spin (with inertia); hover tilts it toward the pointer.
 * - Pauses when off-screen. Reduced motion → static frame that still responds to drag.
 * `pulse` — change this number to fire a ripple from the core.
 */
const HeroGlobe = ({ pulse = 0, className }) => {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const pulsesRef = useRef([]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (pulse) pulsesRef.current.push(performance.now());
  }, [pulse]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let rotY = 0.6;
    let rotX = 0.38;
    let tiltTarget = 0.38;
    let spin = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    const proj = new Float32Array(N * 3);

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const draw = (now) => {
      if (!w) return;
      const cx = w / 2;
      const cy = h * 0.47;
      const R = Math.min(w, h) * 0.3;
      ctx.clearRect(0, 0, w, h);

      const cY = Math.cos(rotY);
      const sY = Math.sin(rotY);
      const cX = Math.cos(rotX);
      const sX = Math.sin(rotX);
      for (let i = 0; i < N; i++) {
        const [x0, y0, z0] = POINTS[i];
        const x1 = x0 * cY + z0 * sY;
        const z1 = -x0 * sY + z0 * cY;
        const y2 = y0 * cX - z1 * sX;
        const z2 = y0 * sX + z1 * cX;
        proj[i * 3] = cx + x1 * R;
        proj[i * 3 + 1] = cy + y2 * R;
        proj[i * 3 + 2] = z2;
      }

      // links: back hemisphere then front, one stroke call each
      for (const front of [false, true]) {
        ctx.beginPath();
        for (const [a, b] of LINKS) {
          const za = proj[a * 3 + 2];
          const zb = proj[b * 3 + 2];
          if ((za + zb > 0) !== front) continue;
          ctx.moveTo(proj[a * 3], proj[a * 3 + 1]);
          ctx.lineTo(proj[b * 3], proj[b * 3 + 1]);
        }
        ctx.strokeStyle = front ? 'rgba(16,109,255,0.22)' : 'rgba(69,23,234,0.07)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      for (let i = 0; i < N; i++) {
        const d = (proj[i * 3 + 2] + 1) / 2;
        ctx.globalAlpha = 0.15 + d * 0.85;
        ctx.fillStyle = d > 0.5 ? '#106DFF' : '#8B7CF6';
        ctx.beginPath();
        ctx.arc(proj[i * 3], proj[i * 3 + 1], 0.8 + d * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // equator ring
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 1.28, R * 1.28 * Math.sin(rotX + 0.12), 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(16,109,255,0.18)';
      ctx.setLineDash([2, 7]);
      ctx.stroke();
      ctx.setLineDash([]);

      // event ripples
      pulsesRef.current = pulsesRef.current.filter((t0) => now - t0 < 1100);
      for (const t0 of pulsesRef.current) {
        const p = (now - t0) / 1100;
        const e = 1 - (1 - p) ** 3;
        ctx.beginPath();
        ctx.arc(cx, cy, R * (0.9 + e * 0.6), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(16,109,255,${0.55 * (1 - p)})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    };

    let lastDraw = 0;
    const tick = (now) => {
      if (running) raf = requestAnimationFrame(tick);
      // 30 fps while idle is plenty for a slow spin; full rate while the visitor drags.
      if (!dragging && now - lastDraw < 30) return;
      const k = Math.min((now - lastDraw) / 16.7, 4); // frames elapsed at 60 fps, so speed is frame-rate independent
      lastDraw = now;
      if (!dragging) {
        spin *= 0.94 ** k;
        rotY += (0.0032 + spin) * k;
        rotX += (tiltTarget - rotX) * Math.min(0.06 * k, 1);
      }
      draw(now);
    };

    const start = () => {
      if (running || reduced) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        rotY += dx * 0.008;
        rotX = Math.max(-0.2, Math.min(1.1, rotX + dy * 0.006));
        tiltTarget = rotX;
        spin = dx * 0.0016;
        lastX = e.clientX;
        lastY = e.clientY;
        if (!running) draw(performance.now());
      } else {
        tiltTarget = 0.38 + ((e.clientY - r.top) / r.height - 0.5) * 0.5;
      }
    };
    const onUp = () => {
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    let inView = false;
    const io = new IntersectionObserver(
      ([en]) => {
        inView = en.isIntersecting;
        if (inView) start();
        else stop();
      },
      { threshold: 0 },
    );
    io.observe(wrap);
    const onVis = () => (document.visibilityState === 'visible' && inView ? start() : stop());
    document.addEventListener('visibilitychange', onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
    };
  }, [reduced]);

  return (
    <div ref={wrapRef} className={className}>
      {/* static core glow (CSS, painted once — not redrawn every frame) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[47%] h-[95%] w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(16,109,255,0.14),rgba(69,23,234,0.06)_55%,transparent)]"
      />
      <canvas
        ref={canvasRef}
        className="relative h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
        aria-label="Interactive globe of AZync's AI systems. Drag to spin."
        role="img"
      />
    </div>
  );
};

export default HeroGlobe;
