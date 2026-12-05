import React, { useEffect, useRef, useState } from 'react';
import './not-found.css';
import { OceanEngine } from './vendor/ascii-sharks/src/engine.ts';

const particles = Array.from({ length: 42 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  top: (i * 61 + 7) % 100,
  delay: -((i * 0.37) % 9),
  duration: 7 + (i % 8),
  size: 2 + (i % 4)
}));

function Particle404() {
  const canvasRef = useRef(null);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const width = 900;
    const height = 330;
    canvas.width = width;
    canvas.height = height;

    const source = document.createElement('canvas');
    source.width = width;
    source.height = height;
    const sourceCtx = source.getContext('2d', { willReadFrequently: true });
    if (!sourceCtx) return undefined;
    sourceCtx.clearRect(0, 0, width, height);
    sourceCtx.fillStyle = '#fff';
    sourceCtx.textAlign = 'center';
    sourceCtx.textBaseline = 'middle';
    sourceCtx.font = '900 286px Arial, Helvetica, sans-serif';
    sourceCtx.fillText('404', width / 2, height / 2 + 7);

    const pixels = sourceCtx.getImageData(0, 0, width, height).data;
    const dots = [];
    const step = 5;
    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        if (pixels[(y * width + x) * 4 + 3] > 100) {
          dots.push({
            x, y,
            px: x + (Math.random() - .5) * 18,
            py: y + (Math.random() - .5) * 18,
            vx: 0, vy: 0,
            size: 1.05 + Math.random() * 1.15,
            phase: Math.random() * Math.PI * 2
          });
        }
      }
    }

    setCanvasReady(true);

    const pointer = { x: -1000, y: -1000, active: false, time: 0 };
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let running = true;

    const updatePointer = event => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width * width;
      pointer.y = (event.clientY - rect.top) / rect.height * height;
      pointer.active = true;
      pointer.time = performance.now() / 1000;
    };
    const clearPointer = event => { if (!event || event.pointerType !== 'touch') pointer.active = false; };

    canvas.addEventListener('pointermove', updatePointer);
    canvas.addEventListener('pointerdown', updatePointer);
    canvas.addEventListener('pointerleave', clearPointer);
    canvas.addEventListener('pointerup', clearPointer);

    const draw = now => {
      if (!running) return;
      const t = now / 1000;
      ctx.clearRect(0, 0, width, height);
      for (const dot of dots) {
        let tx = dot.x;
        let ty = dot.y;

        if (!reducedMotion && pointer.active && t - pointer.time < 1.5) {
          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          const radius = 145;
          if (distance < radius) {
            const influence = 1 - distance / radius;
            const wave = Math.sin(distance * .075 - (t - pointer.time) * 8) * 16 * influence;
            const push = 34 * influence * influence;
            const safeDistance = Math.max(distance, 1);
            tx += dx / safeDistance * (push + wave);
            ty += dy / safeDistance * (push + wave);
          }
        }

        const driftX = reducedMotion ? 0 : Math.sin(t * 1.1 + dot.phase) * .7;
        const driftY = reducedMotion ? 0 : Math.cos(t * .9 + dot.phase) * .7;
        dot.vx += (tx + driftX - dot.px) * .075;
        dot.vy += (ty + driftY - dot.py) * .075;
        dot.vx *= .82;
        dot.vy *= .82;
        dot.px += dot.vx;
        dot.py += dot.vy;

        const glow = pointer.active && Math.hypot(dot.x - pointer.x, dot.y - pointer.y) < 145;
        ctx.beginPath();
        ctx.fillStyle = glow ? '#f4d35e' : '#f4f0e8';
        ctx.globalAlpha = glow ? .98 : .88;
        ctx.arc(dot.px, dot.py, dot.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      canvas.removeEventListener('pointermove', updatePointer);
      canvas.removeEventListener('pointerdown', updatePointer);
      canvas.removeEventListener('pointerleave', clearPointer);
      canvas.removeEventListener('pointerup', clearPointer);
    };
  }, []);

  return <><div className={`particle-404-static${canvasReady ? " is-hidden" : ""}`} aria-hidden="true">404</div><canvas ref={canvasRef} className="particle-404-canvas" role="img" aria-label="404 formed from tiny animated particles. Move your pointer or touch the dots to create a wave." /></>;
}

export default function NotFound() {
  const oceanRef = useRef(null);

  useEffect(() => {
    const canvas = oceanRef.current;
    if (!canvas) return undefined;
    const ocean = new OceanEngine(
      canvas,
      [
        { kind: 'hammerhead', size: 1 },
        { kind: 'mako', size: 0.78 },
        { kind: 'nurse', size: 0.64 }
      ],
      {
        fish: 105,
        theme: 'dark',
        stage: 'full',
        pointer: true,
        clearCentre: true,
        contain: true
      }
    );
    return () => ocean.destroy();
  }, []);

  return (
    <main className="not-found-page">\n      <canvas ref={oceanRef} className="ascii-shark-ocean" aria-hidden="true" />
      <a className="not-found-brand" href="/">RAHUL<span>✳</span></a>
      <div className="not-found-content">
        <span className="not-found-kicker">OOPS! WRONG TURN</span>
        <div className="particle-404-wrap"><Particle404 /></div>
        <h1>THIS PAGE GOT LOST IN SPACE.</h1>
        <p>The page you're looking for isn't here. Let's get you back to something good.</p>
        <a className="not-found-home" href="/">↖ BACK TO HOME</a>
      </div>
      <div className="not-found-footer"><span>INDEPENDENT BY NATURE</span><span>✦ MADE WITH A LITTLE EXTRA LOVE</span></div>
    </main>
  );
}