import { safeGetStorage } from "../lib/safeWeb";

type AudioContextConstructor = typeof AudioContext;

export interface SignatureAuraHandle {
  stop: () => void;
}

export interface PlaySignatureAuraOptions {
  muted?: boolean;
  volume?: number;
}

let sharedIntroCtx: AudioContext | null = null;
let cachedImpulseBuffer: AudioBuffer | null = null;
let cachedImpulseSampleRate = 0;
let activeStopHandle: (() => void) | null = null;

function getAudioContextConstructor(): AudioContextConstructor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    AudioContext?: AudioContextConstructor;
    webkitAudioContext?: AudioContextConstructor;
  };
  return win.AudioContext || win.webkitAudioContext || null;
}

function getSharedIntroContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (sharedIntroCtx && sharedIntroCtx.state !== "closed") {
    return sharedIntroCtx;
  }
  const Ctor = getAudioContextConstructor();
  if (!Ctor) return null;
  try {
    sharedIntroCtx = new Ctor();
    return sharedIntroCtx;
  } catch {
    return null;
  }
}

/**
 * Call synchronously inside click/tap handlers before rendering or starting
 * playback so mobile Safari and Chrome grant active Web Audio playback permission.
 */
export function unlockArenaSignatureAudio(): void {
  const ctx = getSharedIntroContext();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
}

/**
 * Dark, large-room IMAX theater impulse response — heavily damped highs so
 * reverb adds cavernous low-end weight with zero bright or shrill ringing.
 */
function buildDarkTheaterImpulse(ctx: AudioContext): AudioBuffer {
  if (cachedImpulseBuffer && cachedImpulseSampleRate === ctx.sampleRate) {
    return cachedImpulseBuffer;
  }

  const durationSeconds = 2.4;
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSeconds));
  const preDelaySamples = Math.floor(sampleRate * 0.02);
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let lp1 = 0;
    let lp2 = 0;
    let lp3 = 0;
    for (let i = 0; i < length; i++) {
      if (i < preDelaySamples) {
        data[i] = 0;
        continue;
      }
      const progress = (i - preDelaySamples) / (length - preDelaySamples);
      const decay = Math.pow(1 - progress, 2.5);
      const white = Math.random() * 2 - 1;
      // Triple-pole lowpass so hall tail stays dark, warm, and theater-sized
      lp1 = lp1 * 0.86 + white * 0.14;
      lp2 = lp2 * 0.82 + lp1 * 0.18;
      lp3 = lp3 * 0.78 + lp2 * 0.22;
      data[i] = lp3 * decay * (ch === 0 ? 1.0 : 0.97);
    }
  }

  cachedImpulseBuffer = buffer;
  cachedImpulseSampleRate = sampleRate;
  return buffer;
}

/**
 * Gentle warm analog tape/tube wave shaper that produces audible 2nd/3rd
 * low-mid harmonics so even small phone/laptop speakers project deep bass weight.
 */
function createWarmBassDriveCurve(): Float32Array<ArrayBuffer> {
  const samples = 1024;
  const buffer = new ArrayBuffer(samples * Float32Array.BYTES_PER_ELEMENT);
  const curve = new Float32Array(buffer);
  const drive = 2.6;
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    curve[i] = Math.tanh(x * drive) / Math.tanh(drive);
  }
  return curve;
}

function buildFilteredNoiseBuffer(ctx: AudioContext, durationSeconds: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSeconds));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  let brown = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    brown = (brown + 0.04 * white) / 1.04;
    data[i] = brown * 3.2;
  }
  return buffer;
}

/**
 * "Obsidian Monolith" Cinematic Signature (~2.85s)
 * Pure dark theater sub-impacts + cello/low-brass resonance (49Hz - 220Hz),
 * strictly low-passed with zero soprano chimes. Original 3-part rhythm:
 *   0.02s: Deep Frame Thump (tension hook)
 *   0.24s: Rising Dark Double-Bass / Horn Swell
 *   0.52s: Massive Theater Sub-Drop + Heroic Low-Brass Chord (C2 / G2 / C3 / D3)
 */
function scheduleMovieArenaAura(ctx: AudioContext, targetVolume: number): SignatureAuraHandle {
  const now = ctx.currentTime;
  const totalDuration = 2.85;
  const cleanupTimers: number[] = [];
  const stoppableSources: Array<{ stop: (when?: number) => void }> = [];

  // Master Low-Shelf + Warm Limiter Chain so bass hits hard without clipping
  const bassShelf = ctx.createBiquadFilter();
  bassShelf.type = "lowshelf";
  bassShelf.frequency.setValueAtTime(165, now);
  bassShelf.gain.setValueAtTime(6.5, now);

  const chestPunch = ctx.createBiquadFilter();
  chestPunch.type = "peaking";
  chestPunch.frequency.setValueAtTime(92, now);
  chestPunch.Q.setValueAtTime(1.1, now);
  chestPunch.gain.setValueAtTime(4.0, now);

  const masterToneCap = ctx.createBiquadFilter();
  masterToneCap.type = "lowpass";
  masterToneCap.frequency.setValueAtTime(980, now);

  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.setValueAtTime(-12, now);
  compressor.knee.setValueAtTime(14, now);
  compressor.ratio.setValueAtTime(5, now);
  compressor.attack.setValueAtTime(0.004, now);
  compressor.release.setValueAtTime(0.22, now);

  const masterGain = ctx.createGain();
  const safeVol = Math.max(0.1, Math.min(1.0, targetVolume));
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.linearRampToValueAtTime(safeVol, now + 0.025);
  masterGain.gain.setValueAtTime(safeVol, now + 1.65);
  masterGain.gain.exponentialRampToValueAtTime(0.0001, now + totalDuration);

  bassShelf.connect(chestPunch);
  chestPunch.connect(masterToneCap);
  masterToneCap.connect(compressor);
  compressor.connect(masterGain);
  masterGain.connect(ctx.destination);

  // Dark Theater Reverb Bus (strictly dark & wide)
  const convolver = ctx.createConvolver();
  convolver.buffer = buildDarkTheaterImpulse(ctx);
  const reverbDarkener = ctx.createBiquadFilter();
  reverbDarkener.type = "lowpass";
  reverbDarkener.frequency.setValueAtTime(720, now);
  const reverbGain = ctx.createGain();
  reverbGain.gain.setValueAtTime(0.45, now);

  convolver.connect(reverbDarkener);
  reverbDarkener.connect(reverbGain);
  reverbGain.connect(bassShelf);

  const dryBus = ctx.createGain();
  dryBus.gain.setValueAtTime(0.92, now);
  dryBus.connect(bassShelf);

  // Warm analog overdrive bus for thick bass presence on all speakers
  const bassDrive = ctx.createWaveShaper();
  bassDrive.curve = createWarmBassDriveCurve();
  bassDrive.oversample = "2x";
  const bassDriveFilter = ctx.createBiquadFilter();
  bassDriveFilter.type = "lowpass";
  bassDriveFilter.frequency.setValueAtTime(340, now);
  bassDrive.connect(bassDriveFilter);
  bassDriveFilter.connect(dryBus);

  const routeLow = (node: AudioNode, wetAmount: number, pan = 0, useDrive = false) => {
    let routed: AudioNode = node;
    if (typeof ctx.createStereoPanner === "function" && pan !== 0) {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), now);
      node.connect(panner);
      routed = panner;
    }
    routed.connect(useDrive ? bassDrive : dryBus);
    if (wetAmount > 0) {
      const send = ctx.createGain();
      send.gain.setValueAtTime(wetAmount, now);
      routed.connect(send);
      send.connect(convolver);
    }
  };

  // Helper: Cinema Boom / Taiko Impact
  const triggerCinemaBoom = (startOffset: number, startHz: number, settleHz: number, lengthSec: number, gainLevel: number) => {
    const t0 = now + startOffset;

    // Punchy pitch-drop membrane (delivers tactile chest thud)
    const bodyOsc = ctx.createOscillator();
    bodyOsc.type = "triangle";
    bodyOsc.frequency.setValueAtTime(startHz, t0);
    bodyOsc.frequency.exponentialRampToValueAtTime(settleHz, t0 + 0.085);
    bodyOsc.frequency.exponentialRampToValueAtTime(Math.max(38, settleHz * 0.78), t0 + lengthSec);

    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(0.0001, t0);
    bodyGain.gain.linearRampToValueAtTime(gainLevel, t0 + 0.012);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, t0 + lengthSec);

    bodyOsc.connect(bodyGain);
    routeLow(bodyGain, 0.35, 0, true);
    bodyOsc.start(t0);
    bodyOsc.stop(t0 + lengthSec + 0.05);
    stoppableSources.push(bodyOsc);

    // Pure sub-bass tail
    const subOsc = ctx.createOscillator();
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(settleHz, t0);
    subOsc.frequency.exponentialRampToValueAtTime(Math.max(36, settleHz * 0.75), t0 + lengthSec);
    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.0001, t0);
    subGain.gain.linearRampToValueAtTime(gainLevel * 0.85, t0 + 0.018);
    subGain.gain.exponentialRampToValueAtTime(0.0001, t0 + lengthSec);
    subOsc.connect(subGain);
    subGain.connect(dryBus);
    subOsc.start(t0);
    subOsc.stop(t0 + lengthSec + 0.05);
    stoppableSources.push(subOsc);

    // Deep brown-noise air slam (< 220Hz only)
    const thudSrc = ctx.createBufferSource();
    thudSrc.buffer = buildFilteredNoiseBuffer(ctx, 0.38);
    const thudFilter = ctx.createBiquadFilter();
    thudFilter.type = "lowpass";
    thudFilter.frequency.setValueAtTime(240, t0);
    thudFilter.frequency.exponentialRampToValueAtTime(75, t0 + 0.25);
    const thudGain = ctx.createGain();
    thudGain.gain.setValueAtTime(0.0001, t0);
    thudGain.gain.linearRampToValueAtTime(gainLevel * 0.55, t0 + 0.01);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.32);
    thudSrc.connect(thudFilter);
    thudFilter.connect(thudGain);
    routeLow(thudGain, 0.42);
    thudSrc.start(t0);
    thudSrc.stop(t0 + 0.36);
    stoppableSources.push(thudSrc);
  };

  // =========================================================================
  // BEAT 1 (0.02s): Opening Dark Theater Frame Thump (G1 49Hz)
  // =========================================================================
  triggerCinemaBoom(0.02, 138, 49.0, 0.55, 0.46);

  // =========================================================================
  // BEAT 2 (0.16s -> 0.54s): Tension Low-Brass Swell (G1/G2 -> C2/C3)
  // =========================================================================
  const riserFilter = ctx.createBiquadFilter();
  riserFilter.type = "lowpass";
  riserFilter.Q.setValueAtTime(2.0, now + 0.16);
  riserFilter.frequency.setValueAtTime(110, now + 0.16);
  riserFilter.frequency.exponentialRampToValueAtTime(420, now + 0.54);
  routeLow(riserFilter, 0.45);

  [
    { startHz: 98.0, endHz: 130.81, detune: -7, pan: -0.28 },  // G2 -> C3
    { startHz: 98.0, endHz: 130.81, detune: 7, pan: 0.28 },    // G2 -> C3
    { startHz: 49.0, endHz: 65.41, detune: 0, pan: 0 }         // G1 -> C2
  ].forEach((voice) => {
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(voice.startHz, now + 0.16);
    osc.frequency.exponentialRampToValueAtTime(voice.endHz, now + 0.54);
    osc.detune.setValueAtTime(voice.detune, now + 0.16);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now + 0.16);
    g.gain.linearRampToValueAtTime(0.16, now + 0.51);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);

    if (typeof ctx.createStereoPanner === "function" && voice.pan !== 0) {
      const p = ctx.createStereoPanner();
      p.pan.setValueAtTime(voice.pan, now + 0.16);
      osc.connect(g);
      g.connect(p);
      p.connect(riserFilter);
    } else {
      osc.connect(g);
      g.connect(riserFilter);
    }

    osc.start(now + 0.16);
    osc.stop(now + 0.76);
    stoppableSources.push(osc);
  });

  // =========================================================================
  // BEAT 3 (0.52s): MONUMENTAL CINEMA DROP + BARITONE/CELLO MONOLITH CHORD
  // =========================================================================
  triggerCinemaBoom(0.52, 165, 65.41, 1.55, 0.62); // Massive C2 chest drop!

  // Dark Cinema Brass & Contrabass Ensemble (Strictly C2 - G3, lowpass <= 720Hz!)
  const brassFilter = ctx.createBiquadFilter();
  brassFilter.type = "lowpass";
  brassFilter.Q.setValueAtTime(1.8, now + 0.52);
  brassFilter.frequency.setValueAtTime(680, now + 0.52);
  brassFilter.frequency.exponentialRampToValueAtTime(290, now + 1.45);
  brassFilter.frequency.exponentialRampToValueAtTime(150, now + 2.65);
  routeLow(brassFilter, 0.56);

  const monolithVoices: Array<{ freq: number; detune: number; gain: number; pan: number; isSubDrive?: boolean }> = [
    // Deep Contrabass Foundation (C2 = 65.41Hz)
    { freq: 65.41, detune: -6, gain: 0.24, pan: -0.2, isSubDrive: true },
    { freq: 65.41, detune: 6, gain: 0.24, pan: 0.2, isSubDrive: true },
    // Power Fifth (G2 = 98.00Hz)
    { freq: 98.0, detune: -8, gain: 0.19, pan: -0.38 },
    { freq: 98.0, detune: 8, gain: 0.19, pan: 0.38 },
    // Baritone Cello Anchor (C3 = 130.81Hz)
    { freq: 130.81, detune: -7, gain: 0.15, pan: -0.45 },
    { freq: 130.81, detune: 7, gain: 0.15, pan: 0.45 },
    // Dark Cinematic Suspension (D3 = 146.83Hz gliding gently into Eb3 = 155.56Hz -> G3 196Hz)
    { freq: 146.83, detune: -5, gain: 0.09, pan: -0.25 },
    { freq: 196.0, detune: 5, gain: 0.075, pan: 0.25 }
  ];

  monolithVoices.forEach((v) => {
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(v.freq, now + 0.52);
    osc.detune.setValueAtTime(v.detune, now + 0.52);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now + 0.52);
    // Bold brass punch at 0.56s followed by deep, brooding cinema sustain
    g.gain.linearRampToValueAtTime(v.gain, now + 0.58);
    g.gain.linearRampToValueAtTime(v.gain * 0.72, now + 1.15);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.68);

    if (v.isSubDrive) {
      osc.connect(g);
      routeLow(g, 0.3, v.pan, true);
    } else if (typeof ctx.createStereoPanner === "function") {
      const p = ctx.createStereoPanner();
      p.pan.setValueAtTime(v.pan, now + 0.52);
      osc.connect(g);
      g.connect(p);
      p.connect(brassFilter);
    } else {
      osc.connect(g);
      g.connect(brassFilter);
    }

    osc.start(now + 0.52);
    osc.stop(now + 2.75);
    stoppableSources.push(osc);
  });

  // Warm French-Horn Octave Body (130.81Hz & 196.0Hz) adding smooth cinema richness
  [130.81, 196.0].forEach((freq, idx) => {
    const horn = ctx.createOscillator();
    horn.type = "triangle";
    horn.frequency.setValueAtTime(freq, now + 0.52);
    const hornGain = ctx.createGain();
    hornGain.gain.setValueAtTime(0.0001, now + 0.52);
    hornGain.gain.linearRampToValueAtTime(0.15, now + 0.6);
    hornGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.55);
    horn.connect(hornGain);
    routeLow(hornGain, 0.58, idx === 0 ? -0.18 : 0.18);
    horn.start(now + 0.52);
    horn.stop(now + 2.65);
    stoppableSources.push(horn);
  });

  let stopped = false;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    cleanupTimers.forEach((id) => window.clearTimeout(id));
    try {
      const t = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(t);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), t);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      const stopTimer = window.setTimeout(() => {
        stoppableSources.forEach((src) => {
          try {
            src.stop();
          } catch {}
        });
        try {
          masterGain.disconnect();
          compressor.disconnect();
          convolver.disconnect();
        } catch {}
      }, 170);
      cleanupTimers.push(stopTimer);
    } catch {}
  };

  const naturalCleanup = window.setTimeout(() => {
    try {
      masterGain.disconnect();
      compressor.disconnect();
      convolver.disconnect();
    } catch {}
  }, (totalDuration + 0.25) * 1000);
  cleanupTimers.push(naturalCleanup);

  return { stop };
}

/**
 * Plays the custom Movie Arena Signature Cinema Sound (heavy theater bass
 * booms + low brass/cello monolith chord — deep, commanding, cinematic).
 */
export function playArenaSignatureAura(options: PlaySignatureAuraOptions = {}): SignatureAuraHandle {
  const isMuted =
    options.muted !== undefined
      ? options.muted
      : safeGetStorage("arena_intro_muted") === "true";

  if (isMuted) {
    return { stop: () => {} };
  }

  if (activeStopHandle) {
    activeStopHandle();
    activeStopHandle = null;
  }

  const ctx = getSharedIntroContext();
  if (!ctx) {
    return { stop: () => {} };
  }

  let cancelled = false;
  let innerHandle: SignatureAuraHandle | null = null;
  let gestureHandler: (() => void) | null = null;

  const detachGestureListener = () => {
    if (!gestureHandler || typeof window === "undefined") return;
    window.removeEventListener("pointerdown", gestureHandler);
    window.removeEventListener("keydown", gestureHandler);
    gestureHandler = null;
  };

  const triggerPlay = () => {
    if (cancelled || innerHandle) return;
    detachGestureListener();
    try {
      innerHandle = scheduleMovieArenaAura(ctx, options.volume ?? 0.88);
      activeStopHandle = innerHandle.stop;
    } catch {}
  };

  if (ctx.state === "running") {
    triggerPlay();
  } else {
    ctx
      .resume()
      .then(() => {
        if (!cancelled && ctx.state === "running") {
          triggerPlay();
        }
      })
      .catch(() => {});

    if (typeof window !== "undefined") {
      gestureHandler = () => {
        ctx
          .resume()
          .then(() => {
            if (!cancelled) triggerPlay();
          })
          .catch(() => {});
      };
      window.addEventListener("pointerdown", gestureHandler, { once: true, passive: true });
      window.addEventListener("keydown", gestureHandler, { once: true, passive: true });
    }
  }

  return {
    stop: () => {
      cancelled = true;
      detachGestureListener();
      if (innerHandle) {
        innerHandle.stop();
        if (activeStopHandle === innerHandle.stop) {
          activeStopHandle = null;
        }
        innerHandle = null;
      }
    }
  };
}
