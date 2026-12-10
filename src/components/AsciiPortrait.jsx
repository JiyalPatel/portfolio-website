import { useEffect, useRef } from "react";
import { ASCII_LIME_HINTS, ASCII_PORTRAIT_ART } from "../data/portfolio";
import { useMotionPreferences } from "../hooks/useMotionPreferences";

const FLICKER_POOL = ["'", ":", "-", "=", "+"];
const SHADES = {
  "'": "#363636",
  ":": "#4E4E4E",
  "-": "#646464",
  "=": "#7C7C7C",
  "+": "#949494",
  "*": "#AEAEAE",
  c: "#C4C4C4",
  s: "#D8D8D8",
  "#": "#EAEAEA",
  "%": "#F5F5F5",
  "@": "#F5F5F5",
};

export function AsciiPortrait() {
  const canvasRef = useRef(null);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rows = ASCII_PORTRAIT_ART.length;
    const cols = Math.max(...ASCII_PORTRAIT_ART.map((r) => r.length));

    const particles = [];
    for (let r = 0; r < rows; r++) {
      const line = ASCII_PORTRAIT_ART[r];
      for (let c = 0; c < line.length; c++) {
        const ch = line[c];
        if (ch === " ") continue;
        const key = `${r},${c}`;
        const isLime = ASCII_LIME_HINTS.has(key);
        particles.push({
          row: r,
          col: c,
          ch,
          displayCh: ch,
          baseColor: isLime ? "#B6F36B" : SHADES[ch] || "#929292",
          x: 0,
          y: 0,
          ox: 0,
          oy: 0,
          vx: 0,
          vy: 0,
          phase: r * 0.35 + c * 0.21,
          flickerTimer: Math.random() * 240,
        });
      }
    }

    let width = 0;
    let height = 0;
    let fontSize = 13;

    const layoutParticles = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 400;
      height = rect.height || 420;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cellW = width / (cols + 2);
      const cellH = height / (rows + 2);
      fontSize = Math.max(9, Math.min(cellW * 1.45, cellH * 0.92));

      const gridW = cols * cellW;
      const gridH = rows * cellH;
      const offsetX = (width - gridW) / 2;
      const offsetY = (height - gridH) / 2;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.ox = offsetX + p.col * cellW + cellW * 0.5;
        p.oy = offsetY + p.row * cellH + cellH * 0.5;
        if (p.x === 0 && p.y === 0) {
          p.x = p.ox;
          p.y = p.oy;
        }
      }
    };

    const pointer = { x: -9999, y: -9999, active: false };

    const updatePointer = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      pointer.active = true;
    };

    const onMouseMove = (e) => updatePointer(e.clientX, e.clientY);
    const onMouseLeave = () => {
      pointer.active = false;
    };
    const onTouchStart = (e) => {
      if (e.touches && e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchEnd = () => {
      pointer.active = false;
    };

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);
    canvas.addEventListener("touchstart", onTouchStart, { passive: true });
    canvas.addEventListener("touchmove", onTouchMove, { passive: true });
    canvas.addEventListener("touchend", onTouchEnd);

    let frame = 0;
    let rafId = 0;
    const RADIUS = 88;
    const SPRING = 0.085;
    const DAMPING = 0.8;

    const tick = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);
      ctx.font = `500 ${fontSize.toFixed(1)}px "Geist Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        let targetX = p.ox;
        let targetY = p.oy;
        if (!reducedMotion) {
          targetX += Math.sin(frame * 0.018 + p.phase) * 0.9;
          targetY += Math.cos(frame * 0.015 + p.phase) * 0.9;
        }

        let dispRatio = 0;
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < RADIUS * RADIUS && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = 1 - dist / RADIUS;
            const push = force * force * 3.6;
            p.vx += (dx / dist) * push;
            p.vy += (dy / dist) * push;
            dispRatio = force;
          }
        }

        p.vx += (targetX - p.x) * SPRING;
        p.vy += (targetY - p.y) * SPRING;
        p.vx *= DAMPING;
        p.vy *= DAMPING;
        p.x += p.vx;
        p.y += p.vy;

        if (!reducedMotion && (p.ch === "." || p.ch === ":")) {
          p.flickerTimer -= 1;
          if (p.flickerTimer <= 0) {
            p.flickerTimer = 90 + Math.random() * 260;
            p.displayCh =
              Math.random() < 0.14
                ? FLICKER_POOL[Math.floor(Math.random() * FLICKER_POOL.length)]
                : p.ch;
          }
        }

        const speed = Math.abs(p.vx) + Math.abs(p.vy);
        ctx.fillStyle =
          dispRatio > 0.38 || speed > 1.8 ? "#B6F36B" : p.baseColor;
        ctx.fillText(p.displayCh, p.x, p.y);
      }

      rafId = requestAnimationFrame(tick);
    };

    layoutParticles();
    window.addEventListener("resize", layoutParticles);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layoutParticles);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      id="ascii-face-canvas"
      aria-label="Interactive ASCII art portrait of Jiyal Patel"
      role="img"
      className="w-full h-full block cursor-crosshair touch-none"
    />
  );
}
