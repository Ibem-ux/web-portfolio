import { useEffect, useRef } from "react";
import { usePreferences } from "../../context/PreferencesContext";

interface Mote {
  x: number;
  y: number;
  radius: number;
  speed: number;
  sway: number;
  phase: number;
  alpha: number;
}

const MOTE_COUNT = 28;

export function DustMotes() {
  const { motion } = usePreferences();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const enabled = motion === "full";

  useEffect(() => {
    if (!enabled) {
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    let raf = 0;
    let inView = true;
    let time = 0;
    let width = 0;
    let height = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const motes: Mote[] = [];

    function seedMotes() {
      motes.length = 0;
      for (let i = 0; i < MOTE_COUNT; i++) {
        motes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.8 + Math.random() * 1.8,
          speed: 0.06 + Math.random() * 0.25,
          sway: 6 + Math.random() * 14,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.12 + Math.random() * 0.3,
        });
      }
    }

    function resize() {
      if (!canvas || !context) {
        return;
      }
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (motes.length === 0) {
        seedMotes();
      }
    }

    function frame() {
      if (!context) {
        return;
      }
      if (!inView || document.hidden) {
        raf = requestAnimationFrame(frame);
        return;
      }

      time += 0.008;
      context.clearRect(0, 0, width, height);

      for (const mote of motes) {
        mote.y -= mote.speed;
        if (mote.y < -4) {
          mote.y = height + 4;
          mote.x = Math.random() * width;
        }
        const x = mote.x + Math.sin(time * 2 + mote.phase) * mote.sway * 0.2;
        const twinkle = mote.alpha * (0.75 + 0.25 * Math.sin(time * 3 + mote.phase));

        context.beginPath();
        context.arc(x, mote.y, mote.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(214, 164, 74, ${twinkle.toFixed(3)})`;
        context.fill();
      }

      raf = requestAnimationFrame(frame);
    }

    resize();
    raf = requestAnimationFrame(frame);

    const observer = new IntersectionObserver((entries) => {
      inView = entries.some((entry) => entry.isIntersecting);
    });
    observer.observe(canvas);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
