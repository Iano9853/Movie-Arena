import React, { useEffect, useRef } from "react";

interface ChristmasSnowOverlayProps {
  paused?: boolean;
}

interface Snowflake3D {
  x: number;
  y: number;
  z: number;
  vy: number;
  vx: number;
  vz: number;
  baseSize: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  spin: number;
  spinSpeed: number;
  tiltPhase: number;
  tiltSpeed: number;
  spriteIdx: number;
  alpha: number;
}

const FOCAL_LENGTH = 340;
const MIN_Z = 75;
const MAX_Z = 720;

function createSnowSprites(): HTMLCanvasElement[] {
  // 0: soft foreground bokeh flake, 1: crisp 6-point snowflake crystal, 2: distant fine snow speck
  const bokeh = document.createElement("canvas");
  bokeh.width = 32;
  bokeh.height = 32;
  const bCtx = bokeh.getContext("2d");
  if (bCtx) {
    const grad = bCtx.createRadialGradient(16, 16, 1, 16, 16, 15);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
    grad.addColorStop(0.45, "rgba(224, 242, 254, 0.55)");
    grad.addColorStop(1, "rgba(224, 242, 254, 0)");
    bCtx.fillStyle = grad;
    bCtx.beginPath();
    bCtx.arc(16, 16, 15, 0, Math.PI * 2);
    bCtx.fill();
  }

  const crystal = document.createElement("canvas");
  crystal.width = 32;
  crystal.height = 32;
  const cCtx = crystal.getContext("2d");
  if (cCtx) {
    cCtx.translate(16, 16);
    cCtx.strokeStyle = "rgba(248, 250, 252, 0.95)";
    cCtx.lineWidth = 1.7;
    cCtx.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      cCtx.save();
      cCtx.rotate((i * Math.PI) / 3);
      cCtx.beginPath();
      cCtx.moveTo(0, 0);
      cCtx.lineTo(0, -12.5);
      cCtx.moveTo(0, -7);
      cCtx.lineTo(-3.4, -10);
      cCtx.moveTo(0, -7);
      cCtx.lineTo(3.4, -10);
      cCtx.stroke();
      cCtx.restore();
    }
    cCtx.fillStyle = "rgba(255, 255, 255, 0.95)";
    cCtx.beginPath();
    cCtx.arc(0, 0, 2, 0, Math.PI * 2);
    cCtx.fill();
  }

  const speck = document.createElement("canvas");
  speck.width = 16;
  speck.height = 16;
  const sCtx = speck.getContext("2d");
  if (sCtx) {
    const grad = sCtx.createRadialGradient(8, 8, 0.5, 8, 8, 7.5);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.9)");
    grad.addColorStop(0.6, "rgba(241, 245, 249, 0.45)");
    grad.addColorStop(1, "rgba(241, 245, 249, 0)");
    sCtx.fillStyle = grad;
    sCtx.beginPath();
    sCtx.arc(8, 8, 7.5, 0, Math.PI * 2);
    sCtx.fill();
  }

  return [bokeh, crystal, speck];
}

function makeFlake(width: number, height: number, spawnAtTop: boolean): Snowflake3D {
  const z = MIN_Z + Math.random() * (MAX_Z - MIN_Z);
  const spreadW = Math.max(width, 320) * 1.4;
  const x = (Math.random() - 0.5) * spreadW;
  const spreadH = Math.max(height, 480) * 1.35;
  const y = spawnAtTop ? -spreadH * 0.58 - Math.random() * 140 : (Math.random() - 0.5) * spreadH;

  const isNear = z < 210;
  const isFar = z > 480;
  const spriteIdx = isNear ? 0 : isFar ? 2 : Math.random() < 0.65 ? 1 : 0;

  return {
    x,
    y,
    z,
    vy: 52 + Math.random() * 68,
    vx: (Math.random() - 0.5) * 16,
    vz: (Math.random() - 0.5) * 14,
    baseSize: spriteIdx === 1 ? 10 + Math.random() * 7 : spriteIdx === 0 ? 11 + Math.random() * 8 : 7 + Math.random() * 5,
    swayAmp: 14 + Math.random() * 26,
    swayFreq: 0.55 + Math.random() * 1.15,
    swayPhase: Math.random() * Math.PI * 2,
    spin: Math.random() * Math.PI * 2,
    spinSpeed: (Math.random() - 0.5) * 1.8,
    tiltPhase: Math.random() * Math.PI * 2,
    tiltSpeed: 0.8 + Math.random() * 1.7,
    spriteIdx,
    alpha: isNear ? 0.72 + Math.random() * 0.22 : isFar ? 0.35 + Math.random() * 0.28 : 0.55 + Math.random() * 0.32
  };
}

const ChristmasSnowOverlay: React.FC<ChristmasSnowOverlayProps> = React.memo(({ paused = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reducedMotionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (reducedMotionQuery?.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const sprites = createSnowSprites();
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);

    const getTargetCount = (w: number) => (w < 640 ? 34 : w < 1024 ? 54 : 82);

    const flakes: Snowflake3D[] = [];
    const syncDimensions = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getTargetCount(width);
      while (flakes.length < targetCount) {
        flakes.push(makeFlake(width, height, false));
      }
      if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    syncDimensions();

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const step = (now: number) => {
      if (document.hidden || pausedRef.current || reducedMotionQuery?.matches) {
        rafId = 0;
        return;
      }

      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      const halfW = width * 0.5;
      const halfH = height * 0.5;
      const windDrift = Math.sin(elapsed * 0.28) * 10;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * dt;
        f.x += (f.vx + windDrift + Math.cos(elapsed * f.swayFreq + f.swayPhase) * f.swayAmp) * dt;
        f.z += f.vz * dt;
        f.spin += f.spinSpeed * dt;
        f.tiltPhase += f.tiltSpeed * dt;

        if (f.z < MIN_Z) {
          f.z = MIN_Z;
          f.vz = Math.abs(f.vz);
        } else if (f.z > MAX_Z) {
          f.z = MAX_Z;
          f.vz = -Math.abs(f.vz);
        }

        const scale = FOCAL_LENGTH / (FOCAL_LENGTH + f.z);
        const sx = halfW + f.x * scale;
        const sy = halfH + f.y * scale;
        const drawSize = f.baseSize * scale * 1.65;

        if (sy - drawSize > height + 24) {
          const respawned = makeFlake(width, height, true);
          flakes[i] = respawned;
          continue;
        }

        const wrapMargin = drawSize + 40;
        if (sx < -wrapMargin) {
          f.x = (halfW + wrapMargin) / scale;
        } else if (sx > width + wrapMargin) {
          f.x = (-halfW - wrapMargin) / scale;
        }

        if (sy + drawSize < -24) continue;

        const depthFade = 1 - ((f.z - MIN_Z) / (MAX_Z - MIN_Z)) * 0.48;
        ctx.globalAlpha = Math.max(0.15, Math.min(0.95, f.alpha * depthFade));

        const sprite = sprites[f.spriteIdx];
        if (f.spriteIdx === 1) {
          // 3D tumble foreshortening for crystal snowflakes
          const tiltScaleY = 0.55 + 0.45 * Math.abs(Math.cos(f.tiltPhase));
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(f.spin);
          ctx.scale(1, tiltScaleY);
          ctx.drawImage(sprite, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
          ctx.restore();
        } else {
          ctx.drawImage(sprite, sx - drawSize * 0.5, sy - drawSize * 0.5, drawSize, drawSize);
        }
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (rafId || document.hidden || pausedRef.current || reducedMotionQuery?.matches) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(step);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleVisibility = () => {
      if (document.hidden || pausedRef.current) {
        stopLoop();
        if (pausedRef.current) ctx.clearRect(0, 0, width, height);
      } else {
        startLoop();
      }
    };

    let resizeTimer: number | null = null;
    const handleResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(syncDimensions, 150);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    if (!pausedRef.current) {
      startLoop();
    }

    return () => {
      stopLoop();
      if (resizeTimer) window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  if (paused) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[42]"
    />
  );
});

ChristmasSnowOverlay.displayName = "ChristmasSnowOverlay";

export default ChristmasSnowOverlay;
