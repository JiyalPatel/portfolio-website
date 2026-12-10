import { useEffect, useRef } from "react";
import { useMotionPreferences } from "../hooks/useMotionPreferences";

const TRAIL_CHARS = [".", ":", "-", "=", "+", "*", "#"];
const TRAIL_LIFE = 600;

export function AsciiTrailCanvas() {
  const canvasRef = useRef(null);
  const { reducedMotion, finePointer } = useMotionPreferences();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !finePointer || reducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles = [];
    let tW = 0;
    let tH = 0;
    let lastSpawnTime = 0;
    let lastPointerX = -999;
    let lastPointerY = -999;
    let rafId = 0;

    const resize = () => {
      tW = window.innerWidth;
      tH = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(tW * dpr);
      canvas.height = Math.round(tH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const onMouseMove = (e) => {
      const now = performance.now();
      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      if (dx * dx + dy * dy < 144 || now - lastSpawnTime < 28) return;

      const faceCanvas = document.getElementById("ascii-face-canvas");
      if (faceCanvas) {
        const fRect = faceCanvas.getBoundingClientRect();
        if (
          e.clientX >= fRect.left &&
          e.clientX <= fRect.right &&
          e.clientY >= fRect.top &&
          e.clientY <= fRect.bottom
        ) {
          return;
        }
      }

      lastSpawnTime = now;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;

      particles.push({
        x: e.clientX + (Math.random() - 0.5) * 8,
        y: e.clientY + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.25 - Math.random() * 0.35,
        ch: TRAIL_CHARS[Math.floor(Math.random() * TRAIL_CHARS.length)],
        born: now,
      });

      if (particles.length > 48) {
        particles.shift();
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const render = (now) => {
      ctx.clearRect(0, 0, tW, tH);
      if (particles.length > 0) {
        ctx.font = '500 12px "Geist Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          const age = now - p.born;
          if (age >= TRAIL_LIFE) {
            particles.splice(i, 1);
            continue;
          }
          p.x += p.vx;
          p.y += p.vy;
          const alpha = (1 - age / TRAIL_LIFE) * 0.55;
          ctx.fillStyle = `rgba(182, 243, 107, ${alpha.toFixed(3)})`;
          ctx.fillText(p.ch, p.x, p.y);
        }
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [finePointer, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      id="ascii-trail-canvas"
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
