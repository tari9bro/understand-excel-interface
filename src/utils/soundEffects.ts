export type ClickVariant = 'button' | 'tab' | 'cell' | 'menu';

export interface ClickPreset {
  startFreq: number;
  endFreq: number;
  durationSec: number;
  noiseFreq: number;
  gain: number;
}

export interface ClapEvent {
  offsetSec: number;
  freqHz: number;
  q: number;
  gain: number;
  pan: number;
  decaySec: number;
}

const CLICK_PRESETS: Record<ClickVariant, ClickPreset> = {
  button: {
    startFreq: 720,
    endFreq: 340,
    durationSec: 0.036,
    noiseFreq: 2100,
    gain: 0.11,
  },
  tab: {
    startFreq: 860,
    endFreq: 520,
    durationSec: 0.04,
    noiseFreq: 2500,
    gain: 0.12,
  },
  cell: {
    startFreq: 580,
    endFreq: 310,
    durationSec: 0.028,
    noiseFreq: 1750,
    gain: 0.085,
  },
  menu: {
    startFreq: 790,
    endFreq: 430,
    durationSec: 0.034,
    noiseFreq: 2300,
    gain: 0.1,
  },
};

export function getClickPreset(variant: ClickVariant = 'button'): ClickPreset {
  return CLICK_PRESETS[variant] ?? CLICK_PRESETS.button;
}

export function buildClapSchedule(
  count = 28,
  durationSec = 1.65,
): ClapEvent[] {
  const safeCount = Math.max(1, Math.min(60, Math.floor(count)));
  const safeDuration = Math.max(0.4, durationSec);
  const events: ClapEvent[] = [];

  for (let i = 0; i < safeCount; i += 1) {
    const progress = safeCount === 1 ? 0 : i / (safeCount - 1);
    const jitter = ((Math.sin(i * 12.9898) + 1) * 0.5 - 0.5) * 0.07;
    const offsetSec = Math.max(0, Number((progress * safeDuration + jitter).toFixed(4)));
    const envelope = progress < 0.72 ? 1 : Math.max(0.32, 1 - (progress - 0.72) * 2.2);
    const freqHz = Math.round(920 + ((i * 197) % 1050));
    const q = Number((1.15 + ((i * 13) % 7) * 0.12).toFixed(2));
    const gain = Number((0.18 * envelope * (0.85 + ((i * 7) % 4) * 0.08)).toFixed(3));
    const pan = Number((((i % 7) - 3) * 0.22).toFixed(2));
    const decaySec = Number((0.048 + (i % 4) * 0.011).toFixed(3));

    events.push({
      offsetSec,
      freqHz,
      q,
      gain,
      pan,
      decaySec,
    });
  }

  events.sort((a, b) => a.offsetSec - b.offsetSec);
  return events;
}

let audioCtxInstance: AudioContext | null = null;
let noiseBufferCache: AudioBuffer | null = null;
let soundMuted = false;

export function isSoundMuted(): boolean {
  return soundMuted;
}

export function setSoundMuted(muted: boolean): void {
  soundMuted = Boolean(muted);
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const win = window as typeof window & {
    webkitAudioContext?: typeof AudioContext;
  };
  const AudioCtx = win.AudioContext ?? win.webkitAudioContext;
  if (!AudioCtx) {
    return null;
  }
  if (!audioCtxInstance) {
    audioCtxInstance = new AudioCtx();
  }
  if (audioCtxInstance.state === 'suspended') {
    void audioCtxInstance.resume().catch(() => {
      // Ignore autoplay resume rejection before gesture completes
    });
  }
  return audioCtxInstance;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBufferCache && noiseBufferCache.sampleRate === ctx.sampleRate) {
    return noiseBufferCache;
  }
  const length = Math.floor(ctx.sampleRate * 0.2);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBufferCache = buffer;
  return buffer;
}

export function playClickSound(variant: ClickVariant = 'button'): boolean {
  if (soundMuted) {
    return false;
  }
  try {
    const ctx = getAudioContext();
    if (!ctx) {
      return false;
    }

    const preset = getClickPreset(variant);
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(preset.startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(
      preset.endFreq,
      now + preset.durationSec,
    );

    oscGain.gain.setValueAtTime(0.001, now);
    oscGain.gain.linearRampToValueAtTime(preset.gain, now + 0.003);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + preset.durationSec);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + preset.durationSec + 0.005);

    const noise = ctx.createBufferSource();
    noise.buffer = getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(preset.noiseFreq, now);
    filter.Q.setValueAtTime(1.8, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(preset.gain * 0.65, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.022);

    return true;
  } catch {
    return false;
  }
}

export function playApplauseSound(): boolean {
  if (soundMuted) {
    return false;
  }
  try {
    const ctx = getAudioContext();
    if (!ctx) {
      return false;
    }

    const now = ctx.currentTime;
    const buffer = getNoiseBuffer(ctx);
    const schedule = buildClapSchedule(28, 1.65);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.85, now);
    masterGain.connect(ctx.destination);

    for (const evt of schedule) {
      const startTime = now + evt.offsetSec;
      const src = ctx.createBufferSource();
      src.buffer = buffer;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(evt.freqHz, startTime);
      bandpass.Q.setValueAtTime(evt.q, startTime);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, startTime);
      env.gain.linearRampToValueAtTime(evt.gain, startTime + 0.003);
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + evt.decaySec);

      src.connect(bandpass);
      bandpass.connect(env);

      if (typeof ctx.createStereoPanner === 'function') {
        const panner = ctx.createStereoPanner();
        panner.pan.setValueAtTime(evt.pan, startTime);
        env.connect(panner);
        panner.connect(masterGain);
      } else {
        env.connect(masterGain);
      }

      src.start(startTime);
      src.stop(startTime + evt.decaySec + 0.01);
    }

    const washBufferLength = Math.floor(ctx.sampleRate * 1.9);
    const washBuffer = ctx.createBuffer(1, washBufferLength, ctx.sampleRate);
    const washData = washBuffer.getChannelData(0);
    for (let i = 0; i < washBufferLength; i += 1) {
      washData[i] = Math.random() * 2 - 1;
    }
    const washSrc = ctx.createBufferSource();
    washSrc.buffer = washBuffer;

    const washFilter = ctx.createBiquadFilter();
    washFilter.type = 'bandpass';
    washFilter.frequency.setValueAtTime(1250, now);
    washFilter.Q.setValueAtTime(0.8, now);

    const washEnv = ctx.createGain();
    washEnv.gain.setValueAtTime(0.0001, now);
    washEnv.gain.linearRampToValueAtTime(0.09, now + 0.22);
    washEnv.gain.setValueAtTime(0.08, now + 0.9);
    washEnv.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

    washSrc.connect(washFilter);
    washFilter.connect(washEnv);
    washEnv.connect(masterGain);
    washSrc.start(now);
    washSrc.stop(now + 1.88);

    return true;
  } catch {
    return false;
  }
}
