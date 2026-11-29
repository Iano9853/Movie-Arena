import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { Flame, Sparkles, Volume2, VolumeX, RotateCcw, Wind } from 'lucide-react';

interface BirthdayCake3DProps {
  recipientName?: string;
}

interface ConfettiPiece {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  vrx: number;
  vry: number;
  vrz: number;
  scale: number;
  phase: number;
  life: number;
  maxLife: number;
}

interface SparkParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  originIndex: number;
}

interface SmokeParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  age: number;
  maxAge: number;
  candleIndex: number;
}

interface BalloonEntity {
  group: THREE.Group;
  baseX: number;
  baseZ: number;
  baseY: number;
  speed: number;
  phase: number;
  swayAmp: number;
}

// Pre-allocated math helpers outside render loop (Zero GC)
const _dummyObj = new THREE.Object3D();
const _vec3 = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createFrostingTexture(baseHex: string, accentHex: string, maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, baseHex);
  grad.addColorStop(0.55, baseHex);
  grad.addColorStop(1, accentHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Delicate buttercream spatula strokes
  for (let y = 0; y < 512; y += 6) {
    ctx.strokeStyle = y % 12 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(120,70,50,0.03)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) {
      ctx.lineTo(x, y + Math.sin(x * 0.04 + y * 0.1) * 1.6);
    }
    ctx.stroke();
  }

  // Fine vanilla-bean & sugar micro-speckles
  for (let i = 0; i < 1200; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = i % 5 === 0 ? 'rgba(85,55,40,0.16)' : 'rgba(255,255,255,0.14)';
    ctx.fillRect(x, y, 1.3, 1.3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = maxAniso;
  return tex;
}

function createTableMarbleTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const radial = ctx.createRadialGradient(256, 256, 30, 256, 256, 256);
  radial.addColorStop(0, '#1e1624');
  radial.addColorStop(0.6, '#130e19');
  radial.addColorStop(1, '#09070d');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle gold/marble veins
  for (let v = 0; v < 14; v++) {
    ctx.strokeStyle = v % 3 === 0 ? 'rgba(245, 196, 107, 0.08)' : 'rgba(255, 255, 255, 0.035)';
    ctx.lineWidth = v % 3 === 0 ? 1.4 : 0.8;
    ctx.beginPath();
    let x = Math.random() * 512;
    let y = Math.random() * 512;
    ctx.moveTo(x, y);
    for (let s = 0; s < 10; s++) {
      x += (Math.random() - 0.35) * 65;
      y += (Math.random() - 0.35) * 65;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function createGoldPlaqueTexture(name: string, maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, 512, 256);
  bg.addColorStop(0, '#1a121f');
  bg.addColorStop(0.5, '#24182b');
  bg.addColorStop(1, '#140e18');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);

  // Double gold inlay border
  ctx.strokeStyle = '#f3c669';
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, 488, 232);
  ctx.strokeStyle = 'rgba(243, 198, 105, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 464, 208);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#fde68a';
  ctx.font = '600 22px Georgia, serif';
  ctx.fillText('HAPPY BIRTHDAY', 256, 76);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 42px Georgia, serif';
  ctx.fillText(name.toUpperCase(), 256, 146);

  ctx.fillStyle = '#f5b8c8';
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('November 25 · Shine Always', 256, 198);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function createGlowSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.28, 'rgba(255, 225, 160, 0.85)');
  grad.addColorStop(0.65, 'rgba(255, 140, 60, 0.28)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.42)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

// Create wavy ganache drip skirt geometry around top of a cake tier
function createGanacheSkirtGeometry(radius: number, height: number, dripDepth: number, lobes: number): THREE.BufferGeometry {
  const radialSegs = 96;
  const heightSegs = 12;
  const geo = new THREE.CylinderGeometry(radius + 0.015, radius + 0.012, height, radialSegs, heightSegs, true);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const angle = Math.atan2(z, x);
    // Top stays flush, bottom edge undulates into realistic drips
    const normY = (height * 0.5 - y) / height; // 0 at top, 1 at bottom
    if (normY > 0.1) {
      const wave =
        Math.sin(angle * lobes) * 0.5 +
        Math.sin(angle * (lobes * 2 - 1) + 1.4) * 0.35 +
        Math.cos(angle * 3 + 0.7) * 0.15;
      const drop = Math.max(0, wave * 0.5 + 0.5) * dripDepth;
      pos.setY(i, y - normY * drop);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

// Procedural Web Audio Birthday Melody & Sparkle Synth (Zero external audio files)
function playBirthdayMelody(ctx: AudioContext): () => void {
  const now = ctx.currentTime + 0.05;
  // Classic "Happy Birthday" first & warm chorus notes (in Hz, key of F major)
  const notes: [number, number, number][] = [
    [261.63, 0.0, 0.28], [261.63, 0.32, 0.22], [293.66, 0.58, 0.48], [261.63, 1.12, 0.48], [349.23, 1.66, 0.48], [329.63, 2.22, 0.85],
    [261.63, 3.25, 0.28], [261.63, 3.57, 0.22], [293.66, 3.83, 0.48], [261.63, 4.37, 0.48], [392.0, 4.91, 0.48], [349.23, 5.47, 0.85],
    [261.63, 6.50, 0.28], [261.63, 6.82, 0.22], [523.25, 7.10, 0.48], [440.0, 7.64, 0.48], [349.23, 8.18, 0.44], [329.63, 8.68, 0.44], [293.66, 9.18, 0.78],
    [466.16, 10.12, 0.28], [466.16, 10.44, 0.22], [440.0, 10.72, 0.48], [349.23, 11.26, 0.48], [392.0, 11.80, 0.48], [349.23, 12.35, 1.15]
  ];

  const activeNodes: AudioNode[] = [];
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.16, now);
  master.connect(ctx.destination);
  activeNodes.push(master);

  notes.forEach(([freq, offset, dur]) => {
    const t = now + offset;
    const osc = ctx.createOscillator();
    const oscHarm = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);

    oscHarm.type = 'sine';
    oscHarm.frequency.setValueAtTime(freq * 2, t);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.22, t);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.exponentialRampToValueAtTime(0.85, t + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

    osc.connect(gain);
    oscHarm.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(master);

    osc.start(t);
    oscHarm.start(t);
    osc.stop(t + dur + 0.04);
    oscHarm.stop(t + dur + 0.04);
    activeNodes.push(osc, oscHarm, gain);
  });

  return () => {
    try {
      master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
    } catch {
      // Ignore already-stopped audio context
    }
  };
}

function playCelebrationChime(ctx: AudioContext) {
  const now = ctx.currentTime;
  const chord = [523.25, 659.25, 783.99, 1046.5, 1318.51];
  chord.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const t = now + idx * 0.055;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(0.08, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0008, t + 0.85);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.9);
  });
}

export const BirthdayCake3D: React.FC<BirthdayCake3DProps> = ({ recipientName = 'Alphonsa Nthenya' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [candlesLit, setCandlesLit] = useState<boolean>(true);
  const [melodyPlaying, setMelodyPlaying] = useState<boolean>(false);
  const [webglLost, setWebglLost] = useState<boolean>(false);
  const [wishRevealed, setWishRevealed] = useState<boolean>(false);

  const candlesLitRef = useRef<boolean>(true);
  const burstTriggerRef = useRef<(() => void) | null>(null);
  const resetViewRef = useRef<(() => void) | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const stopMelodyRef = useRef<(() => void) | null>(null);
  const melodyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    candlesLitRef.current = candlesLit;
  }, [candlesLit]);

  const handleToggleCandles = useCallback(() => {
    setCandlesLit((prev) => {
      const next = !prev;
      candlesLitRef.current = next;
      if (!next) {
        setWishRevealed(true);
        burstTriggerRef.current?.();
      }
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
          if (audioCtxRef.current.state === 'suspended') audioCtxRef.current.resume().catch(() => {});
          playCelebrationChime(audioCtxRef.current);
        }
      } catch {
        // Audio optional
      }
      return next;
    });
  }, []);

  const handleLaunchBurst = useCallback(() => {
    burstTriggerRef.current?.();
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
        if (audioCtxRef.current.state === 'suspended') audioCtxRef.current.resume().catch(() => {});
        playCelebrationChime(audioCtxRef.current);
      }
    } catch {
      // Audio optional
    }
  }, []);

  const handleToggleMelody = useCallback(() => {
    if (melodyPlaying) {
      stopMelodyRef.current?.();
      stopMelodyRef.current = null;
      if (melodyTimerRef.current) {
        window.clearTimeout(melodyTimerRef.current);
        melodyTimerRef.current = null;
      }
      setMelodyPlaying(false);
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      stopMelodyRef.current = playBirthdayMelody(audioCtxRef.current);
      setMelodyPlaying(true);
      melodyTimerRef.current = window.setTimeout(() => {
        setMelodyPlaying(false);
        stopMelodyRef.current = null;
      }, 13600);
    } catch {
      setMelodyPlaying(false);
    }
  }, [melodyPlaying]);

  useEffect(() => {
    const mountEl = containerRef.current;
    if (!mountEl) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = Math.max(mountEl.clientWidth, 320);
    const height = Math.max(mountEl.clientHeight, 320);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglLost(true);
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    mountEl.innerHTML = '';
    mountEl.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglLost(true);
    };
    const onContextRestored = () => {
      setWebglLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0712);
    scene.fog = new THREE.FogExp2(0x0b0712, 0.042);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    const defaultCamPos = new THREE.Vector3(0, 3.35, 7.15);
    const defaultTarget = new THREE.Vector3(0, 1.55, 0);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(defaultTarget);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 10.5;
    controls.minPolarAngle = Math.PI * 0.16;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.autoRotate = !isSoftwareGl;
    controls.autoRotateSpeed = 0.55;

    let cameraResetActive = false;
    const onControlStart = () => {
      cameraResetActive = false;
    };
    controls.addEventListener('start', onControlStart);

    resetViewRef.current = () => {
      cameraResetActive = true;
    };

    // 3-Point Warm/Cool Studio Rig + Softboxes + Candle Flicker Light
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x3b1d2e, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe7c2, 1.9);
    keyLight.position.set(4.5, 7.2, 5.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4.5;
      keyLight.shadow.camera.bottom = -2;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 18;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf9a8d4, 1.15);
    rimLight.position.set(-4.5, 4.5, -4.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxL = new THREE.RectAreaLight(0xfff1d6, 2.2, 3.2, 2.4);
      softboxL.position.set(-4.2, 3.6, 3.4);
      softboxL.lookAt(0, 1.6, 0);
      scene.add(softboxL);

      const softboxR = new THREE.RectAreaLight(0xfbcfe8, 1.6, 2.8, 2.2);
      softboxR.position.set(4.4, 3.2, -1.8);
      softboxR.lookAt(0, 1.6, 0);
      scene.add(softboxR);
    }

    const candleGlowLight = new THREE.PointLight(0xffa94d, 3.4, 9, 1.6);
    candleGlowLight.position.set(0, 3.55, 0);
    scene.add(candleGlowLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Procedural Textures
    const texTable = createTableMarbleTexture(maxAniso);
    const texTier1 = createFrostingTexture('#fdf2e9', '#f3d8c7', maxAniso);
    const texTier2 = createFrostingTexture('#fce7f3', '#f5c7dc', maxAniso);
    const texTier3 = createFrostingTexture('#fffaf5', '#f7e6d4', maxAniso);
    const texPlaque = createGoldPlaqueTexture(recipientName, maxAniso);
    const texGlow = createGlowSpriteTexture();
    const texContact = createContactShadowTexture();

    // Grounded Gala Tabletop + Contact Shadow
    const tableMat = new THREE.MeshStandardMaterial({
      map: texTable,
      roughness: 0.28,
      metalness: 0.12,
    });
    const tableMesh = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.4, 0.24, 64), tableMat);
    tableMesh.position.y = -0.12;
    tableMesh.receiveShadow = !isSoftwareGl;
    scene.add(tableMesh);

    const contactMat = new THREE.MeshBasicMaterial({
      map: texContact,
      transparent: true,
      depthWrite: false,
      opacity: 0.6,
    });
    const contactPlane = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), contactMat);
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = 0.005;
    scene.add(contactPlane);

    // Master Cake Assembly Group (bottom-center grounded at y = 0)
    const cakeRoot = new THREE.Group();
    scene.add(cakeRoot);

    // Materials
    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xfbf7f2,
      roughness: 0.16,
      metalness: 0.04,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
    });

    const goldLeafMat = new THREE.MeshPhysicalMaterial({
      color: 0xf3c25b,
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 0.4,
      anisotropy: 0.75,
    });

    const frostingMat1 = new THREE.MeshStandardMaterial({ map: texTier1, roughness: 0.72, metalness: 0.02 });
    const frostingMat2 = new THREE.MeshStandardMaterial({ map: texTier2, roughness: 0.68, metalness: 0.02 });
    const frostingMat3 = new THREE.MeshStandardMaterial({ map: texTier3, roughness: 0.64, metalness: 0.02 });

    const ganacheMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b1822,
      roughness: 0.13,
      metalness: 0.04,
      clearcoat: 0.95,
      clearcoatRoughness: 0.07,
    });

    const ribbonMat = new THREE.MeshPhysicalMaterial({
      color: 0xbe185d,
      roughness: 0.34,
      metalness: 0.08,
      sheen: 0.9,
      sheenRoughness: 0.35,
      sheenColor: new THREE.Color(0xfbcfe8),
    });

    const berryMat = new THREE.MeshPhysicalMaterial({
      color: 0x9f1239,
      roughness: 0.22,
      metalness: 0.02,
      clearcoat: 0.75,
      clearcoatRoughness: 0.12,
    });

    const leafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.52, metalness: 0.02 });

    // 1. Turned Porcelain & Gold Pedestal Cake Stand (y: 0 -> 0.52)
    const standProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.95, 0.0),
      new THREE.Vector2(0.92, 0.06),
      new THREE.Vector2(0.45, 0.12),
      new THREE.Vector2(0.28, 0.24),
      new THREE.Vector2(0.32, 0.36),
      new THREE.Vector2(1.56, 0.45),
      new THREE.Vector2(1.64, 0.50),
      new THREE.Vector2(1.60, 0.53),
      new THREE.Vector2(0.0, 0.53),
    ];
    const standGeo = new THREE.LatheGeometry(standProfile, 64);
    const standMesh = new THREE.Mesh(standGeo, porcelainMat);
    standMesh.castShadow = !isSoftwareGl;
    standMesh.receiveShadow = !isSoftwareGl;
    cakeRoot.add(standMesh);

    const standGoldRim = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.024, 16, 72), goldLeafMat);
    standGoldRim.rotation.x = Math.PI / 2;
    standGoldRim.position.y = 0.505;
    cakeRoot.add(standGoldRim);

    const standFootRim = new THREE.Mesh(new THREE.TorusGeometry(0.94, 0.018, 12, 64), goldLeafMat);
    standFootRim.rotation.x = Math.PI / 2;
    standFootRim.position.y = 0.02;
    cakeRoot.add(standFootRim);

    // Helper for smooth beveled buttercream cake tier via LatheGeometry
    const createTierMesh = (radius: number, h: number, baseY: number, mat: THREE.Material) => {
      const bevel = 0.055;
      const pts = [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(radius - 0.02, 0.0),
        new THREE.Vector2(radius, bevel),
        new THREE.Vector2(radius, h - bevel),
        new THREE.Vector2(radius - bevel, h),
        new THREE.Vector2(0.0, h),
      ];
      const geo = new THREE.LatheGeometry(pts, 64);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = baseY;
      mesh.castShadow = !isSoftwareGl;
      mesh.receiveShadow = !isSoftwareGl;
      return mesh;
    };

    // 2. Three Artisanal Tiers
    const tier1 = createTierMesh(1.36, 0.88, 0.53, frostingMat1);
    const tier2 = createTierMesh(1.02, 0.74, 1.41, frostingMat2);
    const tier3 = createTierMesh(0.70, 0.62, 2.15, frostingMat3);
    cakeRoot.add(tier1, tier2, tier3);

    // 3. Satin Ribbon Band + Bow on Tier 1
    const ribbonBand = new THREE.Mesh(new THREE.CylinderGeometry(1.372, 1.372, 0.13, 64, 1, true), ribbonMat);
    ribbonBand.position.y = 0.65;
    cakeRoot.add(ribbonBand);

    const bowGroup = new THREE.Group();
    bowGroup.position.set(0, 0.66, 1.37);
    const bowLoopL = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.032, 14, 28), ribbonMat);
    bowLoopL.position.set(-0.11, 0.02, 0.02);
    bowLoopL.rotation.set(0.15, -0.3, 0.45);
    bowLoopL.scale.set(1.25, 0.72, 0.5);
    const bowLoopR = bowLoopL.clone();
    bowLoopR.position.set(0.11, 0.02, 0.02);
    bowLoopR.rotation.set(0.15, 0.3, -0.45);
    const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.048, 16, 16), ribbonMat);
    bowKnot.scale.set(1, 0.9, 0.75);
    bowGroup.add(bowLoopL, bowLoopR, bowKnot);
    cakeRoot.add(bowGroup);

    // 4. Sculpted Berry-Chocolate Ganache Drip on Tier 2 & Tier 3
    const dripSkirt2 = new THREE.Mesh(createGanacheSkirtGeometry(1.02, 0.24, 0.22, 11), ganacheMat);
    dripSkirt2.position.y = 2.02;
    cakeRoot.add(dripSkirt2);

    const dripCap2 = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.02, 0.03, 64), ganacheMat);
    dripCap2.position.y = 2.145;
    cakeRoot.add(dripCap2);

    const dripSkirt3 = new THREE.Mesh(createGanacheSkirtGeometry(0.70, 0.20, 0.19, 9), ganacheMat);
    dripSkirt3.position.y = 2.66;
    cakeRoot.add(dripSkirt3);

    const dripCap3 = new THREE.Mesh(new THREE.CylinderGeometry(0.70, 0.70, 0.03, 64), ganacheMat);
    dripCap3.position.y = 2.765;
    cakeRoot.add(dripCap3);

    // Hanging glossy ganache droplets
    const dropletGeo = new THREE.SphereGeometry(0.028, 12, 12);
    const dropletPositions: [number, number, number][] = [];
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * Math.PI * 2 + 0.15;
      dropletPositions.push([Math.cos(a) * 1.032, 1.82 + (i % 3) * 0.05, Math.sin(a) * 1.032]);
    }
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + 0.2;
      dropletPositions.push([Math.cos(a) * 0.712, 2.48 + (i % 2) * 0.06, Math.sin(a) * 0.712]);
    }
    const dropletMesh = new THREE.InstancedMesh(dropletGeo, ganacheMat, dropletPositions.length);
    dropletPositions.forEach(([x, y, z], idx) => {
      _dummyObj.position.set(x, y, z);
      _dummyObj.scale.set(0.85, 1.45, 0.85);
      _dummyObj.rotation.set(0, 0, 0);
      _dummyObj.updateMatrix();
      dropletMesh.setMatrixAt(idx, _dummyObj.matrix);
    });
    dropletMesh.computeBoundingSphere();
    cakeRoot.add(dropletMesh);

    // 5. Piped Buttercream Pearls & Metallic 24k Gold Dragees (InstancedMesh)
    const pearlGeo = new THREE.SphereGeometry(0.036, 12, 12);
    const pearlMat = new THREE.MeshStandardMaterial({ color: 0xfff5ec, roughness: 0.45, metalness: 0.05 });
    const pearlRingSpecs = [
      { r: 1.37, y: 0.545, count: 44 },
      { r: 1.04, y: 1.425, count: 34 },
      { r: 0.72, y: 2.165, count: 24 },
    ];
    const totalPearls = pearlRingSpecs.reduce((acc, s) => acc + s.count, 0);
    const pearlInstances = new THREE.InstancedMesh(pearlGeo, pearlMat, totalPearls);
    let pIdx = 0;
    pearlRingSpecs.forEach(({ r, y, count }) => {
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        _dummyObj.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
        const s = 0.92 + (i % 2) * 0.14;
        _dummyObj.scale.set(s, s * 0.85, s);
        _dummyObj.updateMatrix();
        pearlInstances.setMatrixAt(pIdx++, _dummyObj.matrix);
      }
    });
    pearlInstances.computeBoundingSphere();
    cakeRoot.add(pearlInstances);

    const goldBeadGeo = new THREE.SphereGeometry(0.024, 10, 10);
    const goldBeadCount = 36;
    const goldBeads = new THREE.InstancedMesh(goldBeadGeo, goldLeafMat, goldBeadCount);
    for (let i = 0; i < goldBeadCount; i++) {
      const tier = i < 20 ? 1 : 2;
      const r = tier === 1 ? 1.36 : 1.02;
      const y = tier === 1 ? 0.92 + ((i * 7) % 5) * 0.08 : 1.56 + ((i * 5) % 4) * 0.09;
      const a = (i / (tier === 1 ? 20 : 16)) * Math.PI * 2 + 0.3;
      _dummyObj.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      _dummyObj.scale.setScalar(0.85 + (i % 3) * 0.22);
      _dummyObj.updateMatrix();
      goldBeads.setMatrixAt(i, _dummyObj.matrix);
    }
    goldBeads.computeBoundingSphere();
    cakeRoot.add(goldBeads);

    // 6. Artisanal Macarons & Glossy Berries on Tier Shoulders
    const addMacaron = (x: number, y: number, z: number, rotY: number, shellColor: number) => {
      const macGroup = new THREE.Group();
      const shellMat = new THREE.MeshStandardMaterial({ color: shellColor, roughness: 0.42, metalness: 0.02 });
      const topShell = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), shellMat);
      topShell.scale.set(1, 0.42, 1);
      topShell.position.y = 0.052;
      const filling = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.036, 20), pearlMat);
      filling.position.y = 0.025;
      const botShell = topShell.clone();
      botShell.position.y = 0;
      macGroup.add(botShell, filling, topShell);
      macGroup.position.set(x, y, z);
      macGroup.rotation.set(0.28, rotY, 0.12);
      cakeRoot.add(macGroup);
    };
    addMacaron(1.12, 1.46, 0.35, 0.5, 0xf472b6);
    addMacaron(-1.05, 1.46, 0.55, -0.4, 0xfbbf24);
    addMacaron(0.15, 1.46, -1.16, 0.2, 0xfb7185);
    addMacaron(-0.78, 2.20, -0.32, 0.8, 0xf472b6);
    addMacaron(0.78, 2.20, 0.30, -0.6, 0xfde68a);

    const addBerry = (x: number, y: number, z: number, scale = 1) => {
      const bGroup = new THREE.Group();
      const berry = new THREE.Mesh(new THREE.SphereGeometry(0.068 * scale, 16, 16), berryMat);
      berry.scale.set(0.95, 1.2, 0.95);
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.045 * scale, 0.03 * scale, 5), leafMat);
      leaf.position.y = 0.075 * scale;
      bGroup.add(berry, leaf);
      bGroup.position.set(x, y, z);
      bGroup.rotation.set((Math.random() - 0.5) * 0.4, Math.random() * Math.PI, (Math.random() - 0.5) * 0.4);
      cakeRoot.add(bGroup);
    };
    addBerry(0.55, 2.82, 0.25, 1.0);
    addBerry(-0.52, 2.82, 0.32, 0.95);
    addBerry(0.05, 2.82, -0.56, 1.05);
    addBerry(1.18, 1.46, -0.25, 1.1);
    addBerry(-0.92, 1.46, -0.74, 1.05);

    // 7. 24k Gold & Obsidian Plaque on Front of Tier 1
    const plaqueGroup = new THREE.Group();
    const plaqueFrame = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.44, 0.03), goldLeafMat);
    const plaqueFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.80, 0.38),
      new THREE.MeshStandardMaterial({ map: texPlaque, roughness: 0.25, metalness: 0.35 })
    );
    plaqueFace.position.z = 0.017;
    plaqueGroup.add(plaqueFrame, plaqueFace);
    plaqueGroup.position.set(0, 1.06, 1.375);
    plaqueGroup.rotation.x = -0.05;
    cakeRoot.add(plaqueGroup);

    // 8. Five Tapered Beeswax Candles + Custom Volumetric Flickering GLSL Flames + Glow Halos
    const candleFlameMaterials: THREE.ShaderMaterial[] = [];
    const candleHaloSprites: THREE.Sprite[] = [];
    const candleEmbers: THREE.Mesh[] = [];
    const candlePositions: THREE.Vector3[] = [];

    const candleProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.042, 0.0),
      new THREE.Vector2(0.038, 0.05),
      new THREE.Vector2(0.032, 0.48),
      new THREE.Vector2(0.038, 0.52),
      new THREE.Vector2(0.025, 0.535),
      new THREE.Vector2(0.0, 0.535),
    ];
    const candleGeo = new THREE.LatheGeometry(candleProfile, 24);
    const candleColors = [0xfef3c7, 0xfbcfe8, 0xfde68a, 0xfbcfe8, 0xfef3c7];

    const flameVertexShader = `
      uniform float uTime;
      uniform float uPhase;
      uniform float uLit;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float sway = sin(uTime * 6.5 + uPhase) * 0.032 + cos(uTime * 11.2 + uPhase * 2.0) * 0.014;
        float heightFactor = clamp(pos.y / 0.22, 0.0, 1.0);
        pos.x += sway * heightFactor * heightFactor;
        pos.z += cos(uTime * 5.1 + uPhase) * 0.018 * heightFactor * heightFactor;
        pos *= mix(0.001, 1.0, uLit);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `;

    const flameFragmentShader = `
      uniform float uTime;
      uniform float uPhase;
      uniform float uLit;
      varying vec2 vUv;
      void main() {
        vec2 centered = vUv - vec2(0.5, 0.25);
        float teardrop = length(vec2(centered.x * (1.7 + vUv.y * 1.4), centered.y * 0.92));
        float alpha = smoothstep(0.46, 0.08, teardrop) * uLit;
        if (alpha < 0.02) discard;

        float shimmer = 0.88 + 0.12 * sin(uTime * 14.0 + uPhase);
        vec3 blueBase = vec3(0.25, 0.55, 1.0);
        vec3 orangeMid = vec3(1.0, 0.52, 0.08);
        vec3 whiteCore = vec3(1.0, 0.98, 0.85);

        vec3 col = mix(orangeMid, whiteCore, smoothstep(0.32, 0.05, teardrop));
        col = mix(blueBase, col, smoothstep(0.06, 0.26, vUv.y));
        gl_FragColor = vec4(col * shimmer * 1.45, alpha);
      }
    `;

    const candleCount = 5;
    for (let i = 0; i < candleCount; i++) {
      const a = (i / candleCount) * Math.PI * 2 - Math.PI / 2;
      const radius = i === 0 ? 0.0 : 0.34;
      const cx = i === 0 ? 0 : Math.cos(a) * radius;
      const cz = i === 0 ? 0 : Math.sin(a) * radius;
      const cy = 2.78;

      const candleGroup = new THREE.Group();
      candleGroup.position.set(cx, cy, cz);

      const waxMat = new THREE.MeshPhysicalMaterial({
        color: candleColors[i],
        roughness: 0.38,
        metalness: 0.02,
        clearcoat: 0.25,
      });
      const waxMesh = new THREE.Mesh(candleGeo, waxMat);
      waxMesh.castShadow = !isSoftwareGl;
      candleGroup.add(waxMesh);

      const wick = new THREE.Mesh(
        new THREE.CylinderGeometry(0.005, 0.006, 0.055, 8),
        new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.9 })
      );
      wick.position.y = 0.555;
      candleGroup.add(wick);

      const ember = new THREE.Mesh(
        new THREE.SphereGeometry(0.009, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xff7b00 })
      );
      ember.position.y = 0.58;
      candleGroup.add(ember);
      candleEmbers.push(ember);

      // Crossed double-quad flame for 360-degree volumetric visibility from all Orbit angles
      const flameMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPhase: { value: i * 1.37 },
          uLit: { value: 1.0 },
        },
        vertexShader: flameVertexShader,
        fragmentShader: flameFragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      });
      candleFlameMaterials.push(flameMat);

      const flameGeo = new THREE.PlaneGeometry(0.16, 0.25, 4, 8);
      flameGeo.translate(0, 0.11, 0);
      const f1 = new THREE.Mesh(flameGeo, flameMat);
      f1.position.y = 0.565;
      const f2 = new THREE.Mesh(flameGeo, flameMat);
      f2.position.y = 0.565;
      f2.rotation.y = Math.PI / 2;
      candleGroup.add(f1, f2);

      const haloMat = new THREE.SpriteMaterial({
        map: texGlow,
        color: 0xffb347,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.position.y = 0.67;
      halo.scale.set(0.46, 0.52, 1);
      candleGroup.add(halo);
      candleHaloSprites.push(halo);

      cakeRoot.add(candleGroup);
      candlePositions.push(new THREE.Vector3(cx, cy + 0.58, cz));
    }

    // 9. Floating Silk Balloons in Warm Depth
    const balloonGroup = new THREE.Group();
    scene.add(balloonGroup);
    const balloonProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.03, 0.02),
      new THREE.Vector2(0.015, 0.05),
      new THREE.Vector2(0.18, 0.22),
      new THREE.Vector2(0.28, 0.44),
      new THREE.Vector2(0.26, 0.66),
      new THREE.Vector2(0.15, 0.81),
      new THREE.Vector2(0.0, 0.85),
    ];
    const balloonGeo = new THREE.LatheGeometry(balloonProfile, 28);
    const stringGeo = new THREE.CylinderGeometry(0.004, 0.004, 1.35, 6);
    stringGeo.translate(0, -0.68, 0);
    const stringMat = new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.45 });

    const balloonPalette = [0xf472b6, 0xfbbf24, 0xfda4af, 0xfef3c7, 0xe879f9, 0xf59e0b];
    const balloons: BalloonEntity[] = [];
    for (let i = 0; i < 10; i++) {
      const bMat = new THREE.MeshPhysicalMaterial({
        color: balloonPalette[i % balloonPalette.length],
        roughness: 0.18,
        metalness: 0.22,
        clearcoat: 0.85,
        clearcoatRoughness: 0.1,
      });
      const bRoot = new THREE.Group();
      const bShell = new THREE.Mesh(balloonGeo, bMat);
      const bString = new THREE.Mesh(stringGeo, stringMat);
      bRoot.add(bShell, bString);

      const angle = (i / 10) * Math.PI * 2 + 0.35;
      const dist = 3.1 + (i % 3) * 0.95;
      const bx = Math.cos(angle) * dist;
      const bz = Math.sin(angle) * dist - 1.2;
      const by = 1.1 + (i % 4) * 0.72;
      bRoot.position.set(bx, by, bz);
      bRoot.scale.setScalar(0.75 + (i % 3) * 0.14);
      balloonGroup.add(bRoot);

      balloons.push({
        group: bRoot,
        baseX: bx,
        baseZ: bz,
        baseY: by,
        speed: 0.45 + (i % 4) * 0.14,
        phase: i * 1.1,
        swayAmp: 0.14 + (i % 3) * 0.05,
      });
    }

    // 10. Realistic 3D Aerodynamic Metallic Foil Confetti (InstancedMesh)
    const confettiCount = 240;
    const confettiGeo = new THREE.BoxGeometry(0.085, 0.008, 0.045);
    const confettiMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.24,
      metalness: 0.82,
    });
    const confettiMesh = new THREE.InstancedMesh(confettiGeo, confettiMat, confettiCount);
    confettiMesh.frustumCulled = false;

    const confettiColors = [
      new THREE.Color(0xfbbf24),
      new THREE.Color(0xf472b6),
      new THREE.Color(0xfef3c7),
      new THREE.Color(0xfb7185),
      new THREE.Color(0xe879f9),
    ];
    const confettiPieces: ConfettiPiece[] = [];

    const respawnConfettiPiece = (p: ConfettiPiece, burstMode: boolean) => {
      if (burstMode) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.6 + Math.random() * 3.4;
        p.x = (Math.random() - 0.5) * 0.6;
        p.y = 2.6 + Math.random() * 0.6;
        p.z = (Math.random() - 0.5) * 0.6;
        p.vx = Math.cos(angle) * speed;
        p.vy = 2.8 + Math.random() * 3.2;
        p.vz = Math.sin(angle) * speed;
      } else {
        p.x = (Math.random() - 0.5) * 7.2;
        p.y = 4.6 + Math.random() * 3.8;
        p.z = (Math.random() - 0.5) * 6.0;
        p.vx = (Math.random() - 0.5) * 0.55;
        p.vy = -0.35 - Math.random() * 0.65;
        p.vz = (Math.random() - 0.5) * 0.55;
      }
      p.rx = Math.random() * Math.PI * 2;
      p.ry = Math.random() * Math.PI * 2;
      p.rz = Math.random() * Math.PI * 2;
      p.vrx = (Math.random() - 0.5) * 7;
      p.vry = (Math.random() - 0.5) * 7;
      p.vrz = (Math.random() - 0.5) * 5;
      p.scale = 0.75 + Math.random() * 0.65;
      p.phase = Math.random() * Math.PI * 2;
      p.life = 0;
      p.maxLife = 5.5 + Math.random() * 3.5;
    };

    for (let i = 0; i < confettiCount; i++) {
      const p: ConfettiPiece = {
        x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0,
        rx: 0, ry: 0, rz: 0, vrx: 0, vry: 0, vrz: 0,
        scale: 1, phase: 0, life: 0, maxLife: 6,
      };
      respawnConfettiPiece(p, i < 140);
      p.life = Math.random() * 2.5;
      confettiPieces.push(p);
      confettiMesh.setColorAt(i, confettiColors[i % confettiColors.length]);
    }
    if (confettiMesh.instanceColor) confettiMesh.instanceColor.needsUpdate = true;
    scene.add(confettiMesh);

    // 11. Twin Incandescent Golden Cold-Spark Plumes (Points)
    const sparkCount = 180;
    const sparkPosArr = new Float32Array(sparkCount * 3);
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPosArr, 3));
    const sparkMat = new THREE.PointsMaterial({
      size: 0.13,
      map: texGlow,
      color: 0xffd27d,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
    sparkPoints.frustumCulled = false;
    scene.add(sparkPoints);

    const sparks: SparkParticle[] = [];
    let sparkBurstEnergy = 1.0;
    const resetSpark = (sp: SparkParticle, idx: number) => {
      const side = idx % 2 === 0 ? -1 : 1;
      sp.originIndex = side;
      sp.x = side * 1.48;
      sp.y = 0.55;
      sp.z = -0.35;
      const spread = 0.95;
      sp.vx = side * (0.45 + Math.random() * 0.9) + (Math.random() - 0.5) * spread;
      sp.vy = 2.6 + Math.random() * 2.4;
      sp.vz = (Math.random() - 0.5) * spread;
      sp.life = 0;
      sp.maxLife = 0.8 + Math.random() * 0.7;
    };
    for (let i = 0; i < sparkCount; i++) {
      const sp: SparkParticle = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, maxLife: 1, originIndex: 1 };
      resetSpark(sp, i);
      sp.life = Math.random() * sp.maxLife;
      sparks.push(sp);
    }

    // 12. Curling Candle Blow-Out Smoke Plumes
    const smokeCount = 50;
    const smokePosArr = new Float32Array(smokeCount * 3);
    const smokeGeo = new THREE.BufferGeometry();
    smokeGeo.setAttribute('position', new THREE.BufferAttribute(smokePosArr, 3));
    const smokeMat = new THREE.PointsMaterial({
      size: 0.18,
      map: texGlow,
      color: 0xd4d4d8,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });
    const smokePoints = new THREE.Points(smokeGeo, smokeMat);
    smokePoints.frustumCulled = false;
    scene.add(smokePoints);

    const smokeParticles: SmokeParticle[] = [];
    for (let i = 0; i < smokeCount; i++) {
      const ci = i % candleCount;
      const cp = candlePositions[ci];
      smokeParticles.push({
        x: cp.x,
        y: cp.y,
        z: cp.z,
        vx: (Math.random() - 0.5) * 0.08,
        vy: 0.35 + Math.random() * 0.35,
        vz: (Math.random() - 0.5) * 0.08,
        age: Math.random() * 2.0,
        maxAge: 2.0,
        candleIndex: ci,
      });
    }

    burstTriggerRef.current = () => {
      sparkBurstEnergy = 1.65;
      confettiPieces.forEach((p, idx) => {
        if (idx < 170) respawnConfettiPiece(p, true);
      });
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Animation Loop (afterDraw-paced on software WebGL, rAF on GPU)
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let litStrength = 1.0;
    let smokeOpacity = 0.0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const rawDelta = clock.getDelta();
      const dt = Math.min(rawDelta, 0.05);
      const elapsed = clock.getElapsedTime();

      // Smooth damped camera reset
      if (cameraResetActive) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, defaultCamPos.x, 5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, defaultCamPos.y, 5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, defaultCamPos.z, 5, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, defaultTarget.x, 5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, defaultTarget.y, 5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, defaultTarget.z, 5, dt);
        if (camera.position.distanceTo(defaultCamPos) < 0.03) {
          cameraResetActive = false;
        }
      }

      controls.update();

      // Animate candle flames & dynamic warm light flicker
      const targetLit = candlesLitRef.current ? 1.0 : 0.0;
      litStrength = THREE.MathUtils.damp(litStrength, targetLit, 7, dt);
      const flicker = 0.92 + 0.08 * Math.sin(elapsed * 13.7) + 0.05 * Math.cos(elapsed * 23.1);
      candleGlowLight.intensity = 3.5 * litStrength * flicker;

      for (let i = 0; i < candleFlameMaterials.length; i++) {
        candleFlameMaterials[i].uniforms.uTime.value = elapsed;
        candleFlameMaterials[i].uniforms.uLit.value = litStrength;
        candleHaloSprites[i].material.opacity = 0.55 * litStrength * flicker;
        candleEmbers[i].visible = litStrength > 0.05 || smokeOpacity > 0.08;
      }

      // Blow-out smoke plumes
      const targetSmoke = candlesLitRef.current ? 0.0 : 0.34;
      smokeOpacity = THREE.MathUtils.damp(smokeOpacity, targetSmoke, 3.2, dt);
      smokeMat.opacity = smokeOpacity;
      if (smokeOpacity > 0.01) {
        const sAttr = smokeGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < smokeCount; i++) {
          const sp = smokeParticles[i];
          sp.age += dt;
          if (sp.age >= sp.maxAge) {
            const cp = candlePositions[sp.candleIndex];
            sp.x = cp.x;
            sp.y = cp.y;
            sp.z = cp.z;
            sp.vx = (Math.random() - 0.5) * 0.08;
            sp.vy = 0.38 + Math.random() * 0.25;
            sp.vz = (Math.random() - 0.5) * 0.08;
            sp.age = 0;
          }
          sp.x += (sp.vx + Math.sin(elapsed * 2.5 + i) * 0.09) * dt;
          sp.y += sp.vy * dt;
          sp.z += (sp.vz + Math.cos(elapsed * 2.1 + i) * 0.08) * dt;
          sAttr.setXYZ(i, sp.x, sp.y, sp.z);
        }
        sAttr.needsUpdate = true;
      }

      // Floating silky balloons
      for (let i = 0; i < balloons.length; i++) {
        const b = balloons[i];
        b.group.position.y = b.baseY + Math.sin(elapsed * b.speed + b.phase) * 0.18;
        b.group.position.x = b.baseX + Math.sin(elapsed * 0.65 + b.phase) * b.swayAmp;
        b.group.rotation.z = Math.sin(elapsed * 0.8 + b.phase) * 0.06;
      }

      // Aerodynamic 3D foil confetti physics
      for (let i = 0; i < confettiCount; i++) {
        const p = confettiPieces[i];
        p.life += dt;
        // Air drag & gravity
        p.vx *= Math.exp(-1.4 * dt);
        p.vz *= Math.exp(-1.4 * dt);
        p.vy -= 1.85 * dt;
        // Terminal flutter lift
        if (p.vy < -0.95) p.vy = -0.95;

        const flutterX = Math.sin(elapsed * 3.8 + p.phase) * 0.45;
        const flutterZ = Math.cos(elapsed * 3.2 + p.phase) * 0.45;
        p.x += (p.vx + flutterX) * dt;
        p.y += p.vy * dt;
        p.z += (p.vz + flutterZ) * dt;

        p.rx += p.vrx * dt;
        p.ry += p.vry * dt;
        p.rz += p.vrz * dt;

        if (p.y < 0.04 || p.life > p.maxLife) {
          respawnConfettiPiece(p, false);
        }

        _dummyObj.position.set(p.x, p.y, p.z);
        _dummyObj.rotation.set(p.rx, p.ry, p.rz);
        _dummyObj.scale.setScalar(p.scale);
        _dummyObj.updateMatrix();
        confettiMesh.setMatrixAt(i, _dummyObj.matrix);
      }
      confettiMesh.instanceMatrix.needsUpdate = true;

      // Incandescent cold-spark fountain particles
      sparkBurstEnergy = THREE.MathUtils.damp(sparkBurstEnergy, 0.55, 0.9, dt);
      sparkMat.opacity = Math.min(1, 0.42 + sparkBurstEnergy * 0.45);
      const spAttr = sparkGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < sparkCount; i++) {
        const sp = sparks[i];
        sp.life += dt;
        sp.vy -= 4.2 * dt;
        sp.vx *= Math.exp(-0.5 * dt);
        sp.vz *= Math.exp(-0.5 * dt);
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.z += sp.vz * dt;
        if (sp.life >= sp.maxLife || sp.y < 0.02) {
          resetSpark(sp, i);
          sp.vy *= sparkBurstEnergy;
        }
        spAttr.setXYZ(i, sp.x, sp.y, sp.z);
      }
      spAttr.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    const handleResize = () => {
      if (!mountEl || disposed) return;
      const w = Math.max(mountEl.clientWidth, 300);
      const h = Math.max(mountEl.clientHeight, 300);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mountEl);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) {
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material.dispose();
          }
        }
      });

      [texTable, texTier1, texTier2, texTier3, texPlaque, texGlow, texContact, envTarget.texture].forEach((t) =>
        t.dispose()
      );
      envTarget.dispose();
      renderer.dispose();
    };
  }, [recipientName]);

  useEffect(() => {
    return () => {
      stopMelodyRef.current?.();
      if (melodyTimerRef.current) window.clearTimeout(melodyTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-[540px] bg-[#0b0712] overflow-hidden select-none">
      {/* Dedicated Empty WebGL Mount Container */}
      <div ref={containerRef} className="w-full h-full" />

      {/* WebGL Recovery Overlay */}
      {webglLost && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0b0712] text-center p-6 z-20">
          <Sparkles className="w-10 h-10 text-amber-400 mb-3" />
          <p className="text-sm font-semibold text-amber-200">Celebration stage paused</p>
          <p className="text-xs text-zinc-400 mt-1">Your browser paused 3D graphics. Reload or click below to resume.</p>
        </div>
      )}

      {/* Subtle Top-Left Stage Caption (Non-obstructive, zero pill clutter) */}
      <div className="absolute top-4 left-5 z-10 pointer-events-none">
        <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-amber-300/90">
          Interactive 3D Celebration · Drag to Rotate
        </p>
      </div>

      {/* Wish Granted Banner on Candle Blow-Out */}
      {wishRevealed && !candlesLit && (
        <div className="absolute top-12 left-1/2 -translate-x-1/2 z-10 pointer-events-none px-5 py-2 rounded-xl bg-[#161020]/90 border border-amber-400/35 text-center shadow-lg">
          <p className="text-xs sm:text-sm font-medium text-amber-200 whitespace-nowrap">
            ✨ Make a wish, Alphonsa Nthenya — may every dream unfold in peace ✨
          </p>
        </div>
      )}

      {/* Unified Compact Bottom Control Dock (Zero backdrop-filter over WebGL) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 w-[94%] max-w-[540px]">
        <div className="flex flex-wrap items-center justify-center gap-2 px-3 py-2 rounded-2xl bg-[#120d1d]/92 border border-amber-500/25 shadow-2xl">
          <button
            type="button"
            onClick={handleToggleCandles}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold transition-transform duration-150 active:scale-95 cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-gradient-to-r from-amber-500 to-rose-400 text-black hover:brightness-110"
          >
            {candlesLit ? (
              <>
                <Wind className="w-3.5 h-3.5" />
                <span>Blow Out Candles</span>
              </>
            ) : (
              <>
                <Flame className="w-3.5 h-3.5" />
                <span>Relight Candles</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleLaunchBurst}
            className="px-3 py-2 rounded-xl text-xs font-medium transition-colors duration-150 cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-[#1f172e] hover:bg-[#2a203e] text-amber-200 border border-amber-400/25"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Launch Burst</span>
          </button>

          <button
            type="button"
            onClick={handleToggleMelody}
            className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors duration-150 cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 border ${
              melodyPlaying
                ? 'bg-rose-500/20 text-rose-200 border-rose-400/40'
                : 'bg-[#1f172e] hover:bg-[#2a203e] text-zinc-200 border-white/10'
            }`}
          >
            {melodyPlaying ? <Volume2 className="w-3.5 h-3.5 text-rose-300" /> : <VolumeX className="w-3.5 h-3.5 text-zinc-400" />}
            <span>{melodyPlaying ? 'Stop Melody' : 'Play Melody'}</span>
          </button>

          <button
            type="button"
            onClick={() => resetViewRef.current?.()}
            className="p-2 rounded-xl text-xs font-medium transition-colors duration-150 cursor-pointer bg-[#1f172e] hover:bg-[#2a203e] text-zinc-300 border border-white/10"
            title="Reset 3D camera view"
            aria-label="Reset 3D camera view"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
