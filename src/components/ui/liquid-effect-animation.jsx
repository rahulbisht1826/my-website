import React, { useEffect, useRef } from 'react';

const LIQUID_IMAGE =
  'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1920&q=90';

/**
 * Full-viewport liquid texture that lives behind the portfolio.
 * It does not intercept pointer input, so existing navigation and controls
 * remain completely unchanged.
 */
export function LiquidEffectAnimation() {
  const canvasRef = useRef(null);
  const appRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    if (!canvasRef.current) return undefined;

    // Respect the visitor's reduced-motion preference.
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const startLiquid = async () => {
      try {
        const { default: LiquidBackground } = await import(
          'threejs-components/build/backgrounds/liquid1.min.js'
        );

        if (cancelled || !canvasRef.current) return;

        const app = LiquidBackground(canvasRef.current);
        appRef.current = app;

        app.liquidPlane.material.metalness = 0.75;
        app.liquidPlane.material.roughness = 0.25;
        app.liquidPlane.uniforms.displacementScale.value = 5;
        app.setRain(false);
        await app.loadImage(LIQUID_IMAGE);

        if (cancelled) {
          app.dispose?.();
          appRef.current = null;
        }
      } catch (error) {
        // The portfolio remains fully usable if WebGL or the effect fails.
        console.warn('Liquid background could not be initialized:', error);
      }
    };

    startLiquid();

    return () => {
      cancelled = true;
      if (appRef.current?.dispose) appRef.current.dispose();
      appRef.current = null;
    };
  }, []);

  return (
    <div className="liquid-effect-layer" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="liquid-effect-canvas"
        id="liquid-canvas"
      />
    </div>
  );
}