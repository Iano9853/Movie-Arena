import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Film, Trophy, Compass, Play, X, ArrowRight } from "lucide-react";
import { maximizeMovieVolume, setMasterAudioGain, setDialogueClarifier } from "../utils/audioBooster";

interface Cinematic3DStartupIntroProps {
  onComplete: () => void;
  onOpenFootball?: () => void;
  onOpenWildlife?: () => void;
}

// 🎵 Gentle, Refined Cinema Intro Chime (Soft, warm golden acoustic swell)
function playGentleCinemaChime() {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 0.3);
    masterGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.0);
    masterGain.connect(ctx.destination);

    // Warm sub-bass note (52Hz)
    const subOsc = ctx.createOscillator();
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(52, ctx.currentTime);
    subOsc.frequency.exponentialRampToValueAtTime(42, ctx.currentTime + 1.8);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.25, ctx.currentTime);
    subGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8);
    subOsc.connect(subGain);
    subGain.connect(masterGain);
    subOsc.start(ctx.currentTime);
    subOsc.stop(ctx.currentTime + 2.0);

    // Soft Harmonic Gold Chord (C4 - 261.6Hz, G4 - 392.0Hz)
    [261.63, 392.00].forEach((freq) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      const noteGain = ctx.createGain();
      noteGain.gain.setValueAtTime(0.01, ctx.currentTime);
      noteGain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.25);
      noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.9);

      osc.connect(noteGain);
      noteGain.connect(masterGain);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 2.0);
    });
  } catch (e) {
    // Graceful fallback
  }
}

// ⚽ Crisp Classic Soccer Ball Texture
function createClassicSoccerTexture(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.fillStyle = "#f1f5f9";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#1e293b";
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 2;

  const drawPentagon = (cx: number, cy: number, radius: number) => {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const x = cx + Math.cos(angle) * radius;
      const y = cy + Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };

  const positions = [
    [180, 130], [380, 130], [640, 130], [860, 130],
    [100, 370], [300, 370], [512, 370], [740, 370], [940, 370],
    [512, 230], [120, 230], [900, 230]
  ];

  positions.forEach(([x, y]) => {
    drawPentagon(x, y, 38);
  });

  return canvas;
}

// 🎬 Elegant Monochrome Filmstrip Texture
function createMinimalFilmTexture(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.fillStyle = "#0c0d12";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Sprocket holes along top and bottom
  ctx.fillStyle = "#e2e8f0";
  const holeWidth = 14;
  const holeHeight = 10;
  for (let x = 12; x < canvas.width; x += 32) {
    ctx.fillRect(x, 8, holeWidth, holeHeight);
    ctx.fillRect(x, canvas.height - 18, holeWidth, holeHeight);
  }

  // Refined Cinema frames in warm monochrome
  for (let i = 0; i < 7; i++) {
    const fx = 28 + i * 144;
    const fy = 26;
    ctx.fillStyle = "#18181b";
    ctx.fillRect(fx, fy, 124, 76);

    ctx.fillStyle = "#d4af37";
    ctx.font = "bold 9px monospace";
    ctx.fillText(`MOVIE ARENA 4K`, fx + 14, fy + 44);
  }

  return canvas;
}

// 🦁 Minimal Golden Savannah Globe Texture (Obsidian & Soft Gold landmasses)
function createGoldenSavannahTexture(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.fillStyle = "#0a0a0f";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Soft Golden Savannah Landmasses
  ctx.fillStyle = "#d97706";
  const drawLand = (cx: number, cy: number, rx: number, ry: number) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0.2, 0, Math.PI * 2);
    ctx.fill();
  };

  drawLand(500, 250, 160, 180); // Africa
  drawLand(260, 210, 110, 130); // Americas
  drawLand(760, 230, 150, 140); // Asia

  ctx.strokeStyle = "rgba(217, 119, 6, 0.25)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 256);
  ctx.lineTo(canvas.width, 256);
  ctx.stroke();

  return canvas;
}

export default function Cinematic3DStartupIntro({
  onComplete,
  onOpenFootball,
  onOpenWildlife
}: Cinematic3DStartupIntroProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePillar, setActivePillar] = useState<"all" | "movie" | "football" | "wildlife">("all");
  const [progress, setProgress] = useState<number>(0);
  const [isDismissing, setIsDismissing] = useState<boolean>(false);
  const activePillarRef = useRef<"all" | "movie" | "football" | "wildlife">("all");
  activePillarRef.current = activePillar;

  useEffect(() => {
    maximizeMovieVolume();
    setMasterAudioGain(3.0);
    setDialogueClarifier(true);
    playGentleCinemaChime();
  }, []);

  useEffect(() => {
    // Fast, crisp progress ticker decoupled from WebGL so startup UI always responds
    const interval = setInterval(() => {
      setProgress((prev) => Math.min(100, prev + 25));
    }, 260);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let isDisposed = false;
    let animationFrameId = 0;
    let cleanupHandlers: (() => void) | null = null;

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      // 1. Scene, Camera, Renderer
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x050508, 0.038);

      const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
      camera.position.set(0, 1.2, 11.5);

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      container.appendChild(renderer.domElement);

    // 🌟 2. Unified, Calm Champagne Stardust (Pure soft white & subtle gold embers only)
    const starCount = 650;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    const starColorA = new THREE.Color("#fbbf24"); // Soft Gold
    const starColorB = new THREE.Color("#ffffff"); // Starlight White

    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 60;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 36;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 45;

      const col = Math.random() > 0.4 ? starColorB : starColorA;
      starColors[i * 3] = col.r;
      starColors[i * 3 + 1] = col.g;
      starColors[i * 3 + 2] = col.b;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // 💡 3. Elegant Unified Studio Lighting (Warm Gold Key + Platinum Rim)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xf59e0b, 2.8);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf8fafc, 1.8);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    // =========================================================================
    // 👑 4. UNIFIED CENTERPIECE: 3 ICONIC BRAND PILLARS
    // =========================================================================
    const masterStage = new THREE.Group();
    scene.add(masterStage);

    // Shared Elegant Materials
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.9,
      roughness: 0.25,
      emissive: 0x78350f,
      emissiveIntensity: 0.15
    });

    const platinumMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.95,
      roughness: 0.2
    });

    const darkPedestalMat = new THREE.MeshStandardMaterial({
      color: 0x12131a,
      metalness: 0.8,
      roughness: 0.35
    });

    // --- PILLAR 1: 🎬 3D GOLDEN FILM REEL (Movies & Series - Left) ---
    const movieGroup = new THREE.Group();
    movieGroup.position.set(-3.8, 0.1, 0.4);

    const filmTexture = new THREE.CanvasTexture(createMinimalFilmTexture());
    filmTexture.wrapS = THREE.RepeatWrapping;
    filmTexture.wrapT = THREE.ClampToEdgeWrapping;
    filmTexture.repeat.set(3, 1);

    const filmMat = new THREE.MeshStandardMaterial({
      map: filmTexture,
      roughness: 0.35,
      metalness: 0.25,
      side: THREE.DoubleSide
    });

    // 3D Film Reel Rim & Hub
    const reelRimGeo = new THREE.TorusGeometry(1.35, 0.06, 16, 48);
    const reelRim = new THREE.Mesh(reelRimGeo, goldMat);
    movieGroup.add(reelRim);

    const hubGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.18, 24);
    const hub = new THREE.Mesh(hubGeo, platinumMat);
    hub.rotation.x = Math.PI / 2;
    movieGroup.add(hub);

    for (let s = 0; s < 5; s++) {
      const angle = (s * Math.PI * 2) / 5;
      const spokeGeo = new THREE.BoxGeometry(0.08, 1.25, 0.08);
      const spoke = new THREE.Mesh(spokeGeo, goldMat);
      spoke.position.set(Math.cos(angle) * 0.65, Math.sin(angle) * 0.65, 0);
      spoke.rotation.z = angle + Math.PI / 2;
      movieGroup.add(spoke);
    }

    // Gentle film ribbon curve
    const filmPoints: THREE.Vector3[] = [];
    for (let p = 0; p < 24; p++) {
      const theta = p * 0.24;
      const r = 1.45 + p * 0.03;
      filmPoints.push(new THREE.Vector3(
        Math.cos(theta) * r,
        Math.sin(theta) * r,
        (p - 12) * 0.06
      ));
    }
    const filmCurve = new THREE.CatmullRomCurve3(filmPoints);
    const filmTubeGeo = new THREE.TubeGeometry(filmCurve, 32, 0.07, 8, false);
    const filmTube = new THREE.Mesh(filmTubeGeo, filmMat);
    movieGroup.add(filmTube);

    // Dark sleek pedestal
    const movieBaseGeo = new THREE.CylinderGeometry(1.6, 1.75, 0.14, 28);
    const movieBase = new THREE.Mesh(movieBaseGeo, darkPedestalMat);
    movieBase.position.y = -1.6;
    movieGroup.add(movieBase);

    masterStage.add(movieGroup);

    // --- PILLAR 2: ⚽ 3D CLASSIC FOOTBALL (Stadium Sports - Center) ---
    const sportsGroup = new THREE.Group();
    sportsGroup.position.set(0, 0.3, 1.0);

    const soccerTexture = new THREE.CanvasTexture(createClassicSoccerTexture());
    const soccerMat = new THREE.MeshStandardMaterial({
      map: soccerTexture,
      roughness: 0.32,
      metalness: 0.1
    });

    const soccerBallGeo = new THREE.SphereGeometry(1.2, 32, 32);
    const soccerBall = new THREE.Mesh(soccerBallGeo, soccerMat);
    sportsGroup.add(soccerBall);

    // Sleek Golden Halo Ring around the ball
    const soccerRingGeo = new THREE.TorusGeometry(1.6, 0.03, 16, 64);
    const soccerRingMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, wireframe: true });
    const soccerRing = new THREE.Mesh(soccerRingGeo, soccerRingMat);
    soccerRing.rotation.x = Math.PI / 3;
    sportsGroup.add(soccerRing);

    // Center Pedestal
    const sportsBaseGeo = new THREE.CylinderGeometry(1.6, 1.8, 0.16, 32);
    const sportsBase = new THREE.Mesh(sportsBaseGeo, darkPedestalMat);
    sportsBase.position.y = -1.55;
    sportsGroup.add(sportsBase);

    masterStage.add(sportsGroup);

    // --- PILLAR 3: 🦁 3D SAVANNAH GLOBE (Wildlife & Nature - Right) ---
    const wildlifeGroup = new THREE.Group();
    wildlifeGroup.position.set(3.8, 0.1, 0.4);

    const savannahTexture = new THREE.CanvasTexture(createGoldenSavannahTexture());
    const savannahMat = new THREE.MeshStandardMaterial({
      map: savannahTexture,
      roughness: 0.4,
      metalness: 0.2
    });

    const wildlifeGlobeGeo = new THREE.SphereGeometry(1.25, 32, 32);
    const wildlifeGlobe = new THREE.Mesh(wildlifeGlobeGeo, savannahMat);
    wildlifeGroup.add(wildlifeGlobe);

    // Elegant golden meridian
    const globeRingGeo = new THREE.TorusGeometry(1.6, 0.03, 16, 64);
    const globeRingMat = new THREE.MeshBasicMaterial({ color: 0xd97706, wireframe: true });
    const globeRing = new THREE.Mesh(globeRingGeo, globeRingMat);
    globeRing.rotation.y = Math.PI / 4;
    wildlifeGroup.add(globeRing);

    // Wildlife Pedestal
    const wildlifeBaseGeo = new THREE.CylinderGeometry(1.6, 1.75, 0.14, 28);
    const wildlifeBase = new THREE.Mesh(wildlifeBaseGeo, darkPedestalMat);
    wildlifeBase.position.y = -1.6;
    wildlifeGroup.add(wildlifeBase);

    masterStage.add(wildlifeGroup);

    // 4. Subtle Interactivity & Camera Orbit
    let mouseX = 0;
    let mouseY = 0;
    let targetLookAt = new THREE.Vector3(0, 0, 0);

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
      mouseX = (clientX / window.innerWidth - 0.5) * 1.5;
      mouseY = (clientY / window.innerHeight - 0.5) * 1.0;
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    window.addEventListener("touchmove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // 5. Animation Loop
    let animationFrameId: number;
    const startTime = performance.now();

      const animate = () => {
        if (isDisposed) return;
        animationFrameId = requestAnimationFrame(animate);
        const elapsed = (performance.now() - startTime) / 1000;

        // Gentle, calm rotations
        hub.rotation.z = elapsed * 0.6;
        reelRim.rotation.z = elapsed * 0.6;

        soccerBall.rotation.y = elapsed * 0.7;
        soccerBall.rotation.x = Math.sin(elapsed * 0.4) * 0.2;
        soccerRing.rotation.z = elapsed * 0.4;

        wildlifeGlobe.rotation.y = elapsed * 0.35;
        globeRing.rotation.x = elapsed * 0.3;

        // Subtle float
        movieGroup.position.y = 0.1 + Math.sin(elapsed * 1.2) * 0.08;
        sportsGroup.position.y = 0.3 + Math.cos(elapsed * 1.1) * 0.08;
        wildlifeGroup.position.y = 0.1 + Math.sin(elapsed * 1.3 + 1) * 0.08;

        // Camera drift
        const curPillar = activePillarRef.current;
        let desiredCamX = mouseX * 1.2;
        let desiredCamY = 1.2 - mouseY * 0.6;
        let desiredCamZ = 11.5;
        let targetX = 0;

        if (curPillar === "movie") {
          desiredCamX = -3.8;
          desiredCamZ = 6.2;
          targetX = -3.8;
        } else if (curPillar === "football") {
          desiredCamX = 0;
          desiredCamZ = 6.0;
          targetX = 0;
        } else if (curPillar === "wildlife") {
          desiredCamX = 3.8;
          desiredCamZ = 6.2;
          targetX = 3.8;
        }

        camera.position.x += (desiredCamX - camera.position.x) * 0.05;
        camera.position.y += (desiredCamY - camera.position.y) * 0.05;
        camera.position.z += (desiredCamZ - camera.position.z) * 0.05;

        targetLookAt.x += (targetX - targetLookAt.x) * 0.05;
        camera.lookAt(targetLookAt);

        renderer.render(scene, camera);
      };

      animate();

      cleanupHandlers = () => {
        window.removeEventListener("mousemove", handlePointerMove);
        window.removeEventListener("touchmove", handlePointerMove);
        window.removeEventListener("resize", handleResize);
        cancelAnimationFrame(animationFrameId);

        starGeo.dispose();
        starMat.dispose();
        soccerBallGeo.dispose();
        soccerMat.dispose();
        soccerTexture.dispose();
        filmMat.dispose();
        filmTexture.dispose();
        savannahTexture.dispose();
        savannahMat.dispose();
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      };
    } catch (webglErr) {
      console.warn("[StartupIntro] WebGL unavailable, using CSS backdrop fallback:", webglErr);
    }

    return () => {
      isDisposed = true;
      if (cleanupHandlers) cleanupHandlers();
    };
  }, []);

  const handleEnterCinema = () => {
    if (isDismissing) return;
    setIsDismissing(true);
    maximizeMovieVolume();
    setTimeout(() => {
      onComplete();
    }, 240);
  };

  const handleLaunchFootball = () => {
    if (isDismissing) return;
    setIsDismissing(true);
    maximizeMovieVolume();
    setTimeout(() => {
      onComplete();
      if (onOpenFootball) onOpenFootball();
    }, 240);
  };

  const handleLaunchWildlife = () => {
    if (isDismissing) return;
    setIsDismissing(true);
    maximizeMovieVolume();
    setTimeout(() => {
      onComplete();
      if (onOpenWildlife) onOpenWildlife();
    }, 240);
  };

  return (
    <div className={`fixed inset-0 z-[99999] bg-[#050508] bg-[radial-gradient(ellipse_at_top,_rgba(245,158,11,0.16),_rgba(5,5,8,0.98)_65%)] flex flex-col justify-between p-4 sm:p-6 md:p-8 select-none transition-opacity duration-300 ${isDismissing ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
      {/* 3D WebGL Canvas Layer */}
      <div 
        ref={mountRef} 
        className="absolute inset-0 z-0 pointer-events-auto cursor-default" 
      />

      {/* Top Header: Clean Branding & Skip */}
      <div className="relative z-10 w-full flex items-center justify-between pointer-events-none">
        <div className="flex items-center space-x-3 pointer-events-auto">
          <div className="w-10 h-10 rounded-xl bg-black/80 border border-amber-500/30 p-1 flex items-center justify-center shadow-lg backdrop-blur-md">
            <img src="/movie_arena_icon.webp" alt="Movie Arena Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
          </div>
          <div>
            <span className="text-[12px] font-mono tracking-widest text-amber-400 font-bold uppercase block">Movie Arena</span>
            <span className="text-[10px] text-zinc-400 tracking-wide font-sans">Cinema • Football • Wildlife</span>
          </div>
        </div>

        <button
          onClick={handleEnterCinema}
          className="pointer-events-auto px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white backdrop-blur-md border border-white/10 transition-all cursor-pointer active:scale-95 flex items-center space-x-1.5 text-xs font-medium"
          title="Skip Intro"
        >
          <span>Skip</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Center Cinematic Title: Restrained, Sophisticated Gold */}
      <div className="relative z-10 my-auto text-center space-y-2 max-w-xl mx-auto pointer-events-none">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
          MOVIE <span className="text-amber-400">ARENA</span>
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-md mx-auto leading-relaxed font-sans">
          Blockbuster Cinema, Live Football Stadium Scores & Acclaimed Wildlife Sanctuary.
        </p>
      </div>

      {/* Bottom Console: 3 Clean Gateway Cards & Enter Button */}
      <div className="relative z-10 max-w-2xl w-full mx-auto space-y-3">
        {/* 3 Calm Obsidian & Gold Gateway Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {/* Card 1: Movies */}
          <button
            onClick={handleEnterCinema}
            onMouseEnter={() => setActivePillar("movie")}
            onMouseLeave={() => setActivePillar("all")}
            className={`p-3 rounded-xl border transition-all cursor-pointer text-left backdrop-blur-md active:scale-95 ${
              activePillar === "movie"
                ? "bg-amber-500/10 border-amber-400/80 shadow-md shadow-amber-500/5"
                : "bg-black/60 hover:bg-white/5 border-white/10 hover:border-amber-400/40"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-white flex items-center gap-1.5 font-sans">
                <Film className="w-3.5 h-3.5 text-amber-400" />
                <span>Movies &amp; Series</span>
              </span>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-white/5 text-amber-300 font-semibold">4K</span>
            </div>
            <p className="text-[11px] text-zinc-400">Full Blockbuster Cinema</p>
          </button>

          {/* Card 2: Football */}
          <button
            onClick={handleLaunchFootball}
            onMouseEnter={() => setActivePillar("football")}
            onMouseLeave={() => setActivePillar("all")}
            className={`p-3 rounded-xl border transition-all cursor-pointer text-left backdrop-blur-md active:scale-95 ${
              activePillar === "football"
                ? "bg-amber-500/10 border-amber-400/80 shadow-md shadow-amber-500/5"
                : "bg-black/60 hover:bg-white/5 border-white/10 hover:border-amber-400/40"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-white flex items-center gap-1.5 font-sans">
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
                <span>Football Center</span>
              </span>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-white/5 text-amber-300 font-semibold">LIVE</span>
            </div>
            <p className="text-[11px] text-zinc-400">Real-Time Match Scores</p>
          </button>

          {/* Card 3: Wildlife */}
          <button
            onClick={handleLaunchWildlife}
            onMouseEnter={() => setActivePillar("wildlife")}
            onMouseLeave={() => setActivePillar("all")}
            className={`p-3 rounded-xl border transition-all cursor-pointer text-left backdrop-blur-md active:scale-95 ${
              activePillar === "wildlife"
                ? "bg-amber-500/10 border-amber-400/80 shadow-md shadow-amber-500/5"
                : "bg-black/60 hover:bg-white/5 border-white/10 hover:border-amber-400/40"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-white flex items-center gap-1.5 font-sans">
                <Compass className="w-3.5 h-3.5 text-amber-400" />
                <span>Wildlife Sanctuary</span>
              </span>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-white/5 text-amber-300 font-semibold">DOCS</span>
            </div>
            <p className="text-[11px] text-zinc-400">Nature &amp; Safari Feeds</p>
          </button>
        </div>

        {/* Minimal Progress Bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-zinc-500">Movie Arena Streaming Engine</span>
            <span className="text-amber-400 font-semibold">{progress}%</span>
          </div>
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-400 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Enter Button */}
        <button
          onClick={handleEnterCinema}
          className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold font-sans text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition-all cursor-pointer flex items-center justify-center space-x-2 active:scale-95"
        >
          <Play className="w-3.5 h-3.5 fill-black" />
          <span>ENTER STREAMING 🍿</span>
        </button>
      </div>
    </div>
  );
}
