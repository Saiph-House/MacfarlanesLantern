import { STAGE_METADATA, TIME_METADATA } from '../data/glenSloyData';
import { AudioSettings, AudioStage, AudioStemMix, TimeOfDay } from '../types/game';

export type SfxKind =
  | 'step'
  | 'ui_click'
  | 'rowan_snip'
  | 'stone_chime'
  | 'hearth_light'
  | 'lantern_dial'
  | 'cait_purr'
  | 'glitch_scan'
  | 'static_flick'
  | 'rowan_ward'
  | 'cold_iron'
  | 'old_law'
  | 'd20_cast'
  | 'hearth_mend'
  | 'redcap_hit'
  | 'victory'
  | 'malow_segue'
  | 'entity_shift'
  | 'collision_spark'
  | 'hover_fail'
  | 'sunflower_bloom'
  | 'thunderword_reset'
  | 'weirdling_forge'
  | 'whimsy_boing';

export interface LiveAudioTelemetry {
  isRunning: boolean;
  bpm: number;
  stage: AudioStage;
  timeOfDay: TimeOfDay;
  waveform: number[];
  stemActivity: AudioStemMix;
  activeCaption: string;
}

const NOTE_FREQ: Record<string, number> = {
  A1: 55.0,
  Bb1: 58.27,
  B1: 61.74,
  C2: 65.41,
  Cs2: 69.3,
  D2: 73.42,
  Eb2: 77.78,
  E2: 82.41,
  F2: 87.31,
  Fs2: 92.5,
  G2: 98.0,
  Ab2: 103.83,
  A2: 110.0,
  Bb2: 116.54,
  B2: 123.47,
  C3: 130.81,
  Cs3: 138.59,
  D3: 146.83,
  Eb3: 155.56,
  E3: 164.81,
  F3: 174.61,
  Fs3: 185.0,
  G3: 196.0,
  Ab3: 207.65,
  A3: 220.0,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  Cs4: 277.18,
  D4: 293.66,
  Eb4: 311.13,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  Ab4: 415.3,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  Eb5: 622.25,
  E5: 659.25,
  F5: 698.46,
  Fs5: 739.99,
  G5: 783.99,
  Ab5: 830.61,
  A5: 880.0,
  B5: 987.77,
  C6: 1046.5,
  D6: 1174.66,
};

const TIME_SCALES: Record<TimeOfDay, string[]> = {
  dawn: ['G3', 'A3', 'B3', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'D5'],
  day: ['D3', 'E3', 'F3', 'G3', 'A3', 'B3', 'C4', 'D4', 'E4', 'F4', 'A4', 'D5'],
  dusk: ['D3', 'E3', 'F3', 'G3', 'A3', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4'],
  night: ['D3', 'E3', 'F3', 'G3', 'A3', 'Bb3', 'C4', 'D4', 'F4', 'A4'],
  full_moon: ['D3', 'E3', 'Fs3', 'Gs3' in NOTE_FREQ ? 'Gs3' : 'Ab3', 'A3', 'B3', 'Cs4', 'D4', 'E4', 'Fs4', 'A4', 'D5'],
};

// Keep Full Moon in luminous D Lydian / Celtic pentatonic shimmer
TIME_SCALES.full_moon = ['D3', 'E3', 'Fs3', 'A3', 'B3', 'D4', 'E4', 'Fs4', 'Ab4', 'A4', 'B4', 'D5'];

const THRASH_RIFF_NOTES = [
  'D2', 'D2', 'D2', 'Eb2', 'D2', 'D2', 'Ab2', 'D2',
  'D2', 'D2', 'F2', 'Eb2', 'D2', 'C2', 'Bb1', 'A1',
];

const OUTLAW_CHORDS: Record<TimeOfDay, { root: string; fifth: string; triad: string[] }[]> = {
  dawn: [
    { root: 'G2', fifth: 'D2', triad: ['G3', 'B3', 'D4'] },
    { root: 'C2', fifth: 'G2', triad: ['C4', 'E4', 'G4'] },
    { root: 'F2', fifth: 'C2', triad: ['F3', 'A3', 'C4'] },
    { root: 'G2', fifth: 'D2', triad: ['G3', 'D4', 'A4'] },
  ],
  day: [
    { root: 'D2', fifth: 'A1', triad: ['D3', 'F3', 'A3', 'D4'] },
    { root: 'C2', fifth: 'G2', triad: ['C3', 'E3', 'G3', 'C4'] },
    { root: 'G2', fifth: 'D2', triad: ['G3', 'B3', 'D4'] },
    { root: 'D2', fifth: 'A1', triad: ['D3', 'A3', 'E4'] },
  ],
  dusk: [
    { root: 'D2', fifth: 'A1', triad: ['D3', 'F3', 'A3'] },
    { root: 'Bb1', fifth: 'F2', triad: ['Bb3', 'D4', 'F4'] },
    { root: 'C2', fifth: 'G2', triad: ['C3', 'E3', 'G3'] },
    { root: 'A1', fifth: 'E2', triad: ['A3', 'C4', 'E4'] },
  ],
  night: [
    { root: 'D2', fifth: 'A1', triad: ['D3', 'A3', 'F4'] },
    { root: 'C2', fifth: 'G2', triad: ['C3', 'G3', 'E4'] },
    { root: 'Bb1', fifth: 'F2', triad: ['Bb2', 'F3', 'D4'] },
    { root: 'A1', fifth: 'E2', triad: ['A2', 'E3', 'C4'] },
  ],
  full_moon: [
    { root: 'D2', fifth: 'A1', triad: ['D3', 'Fs3', 'A3', 'E4'] },
    { root: 'E2', fifth: 'B1', triad: ['E3', 'Ab3', 'B3', 'Fs4'] },
    { root: 'G2', fifth: 'D2', triad: ['G3', 'B3', 'D4', 'Fs4'] },
    { root: 'D2', fifth: 'A1', triad: ['D3', 'A3', 'D4', 'Fs4'] },
  ],
};

function createSoftClipCurve(drive: number): Float32Array<ArrayBuffer> {
  const samples = 1024;
  const curve = new Float32Array(new ArrayBuffer(samples * 4));
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    curve[i] = Math.tanh(x * drive);
  }
  return curve;
}

function createBitcrushCurve(steps: number): Float32Array<ArrayBuffer> {
  const samples = 1024;
  const curve = new Float32Array(new ArrayBuffer(samples * 4));
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    curve[i] = Math.round(x * steps) / steps;
  }
  return curve;
}

function createPulseWave(ctx: AudioContext, dutyCycle: number): PeriodicWave {
  const harmonics = 28;
  const real = new Float32Array(harmonics);
  const imag = new Float32Array(harmonics);
  real[0] = 0;
  imag[0] = 0;
  for (let n = 1; n < harmonics; n++) {
    // Fourier series for pulse wave with given duty cycle
    real[n] = (2 / (n * Math.PI)) * Math.sin(n * Math.PI * dutyCycle);
    imag[n] = 0;
  }
  return ctx.createPeriodicWave(real, imag, { disableNormalization: false });
}

function createPinkNoiseBuffer(ctx: AudioContext, seconds = 4): AudioBuffer {
  const length = ctx.sampleRate * seconds;
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
      b6 = white * 0.115926;
    }
  }
  return buffer;
}

function createHighlandReverbIR(ctx: AudioContext): AudioBuffer {
  const seconds = 2.1;
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let prev = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const decay = Math.pow(1 - t, 2.7);
      const raw = (Math.random() * 2 - 1) * decay;
      // Gentle lowpass warmth for misty valley reflection
      prev = prev * 0.72 + raw * 0.28;
      data[i] = prev * 0.6;
    }
  }
  return buffer;
}

export class LanternAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private ambienceBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private reverbSend: ConvolverNode | null = null;
  private reverbGain: GainNode | null = null;
  private analogSat: WaveShaperNode | null = null;
  private bitcrushNode: WaveShaperNode | null = null;
  private bitcrushMix: GainNode | null = null;
  private thrashDistortion: WaveShaperNode | null = null;
  private thrashCab: BiquadFilterNode | null = null;
  private analyser: AnalyserNode | null = null;
  private waveformData: Uint8Array<ArrayBuffer> | null = null;

  private pulse25: PeriodicWave | null = null;
  private pulse125: PeriodicWave | null = null;
  private pinkNoiseBuffer: AudioBuffer | null = null;

  // Continuous natural ambience nodes
  private windFilter: BiquadFilterNode | null = null;
  private windGain: GainNode | null = null;
  private hearthRumbleGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private droneOscA: OscillatorNode | null = null;
  private droneOscB: OscillatorNode | null = null;
  private sageResonanceOsc: OscillatorNode | null = null;
  private sageResonanceGain: GainNode | null = null;
  private alpPulseOsc: OscillatorNode | null = null;
  private alpPulseGain: GainNode | null = null;

  private schedulerId: number | null = null;
  private ambienceTimerId: number | null = null;
  private nextStepTime = 0;
  private stepIndex = 0;
  private barIndex = 0;
  private isRunning = false;

  private settings: AudioSettings;
  private stage: AudioStage = 'title';
  private timeOfDay: TimeOfDay = 'day';
  private focalObserver: 'prime' | 'admin' | 'sage' | 'em_sight' = 'prime';
  private primeThrottled = false;
  private alpRiverPulseActive = true;
  private soloStem: keyof AudioStemMix | null = null;
  private mutedStems: Partial<Record<keyof AudioStemMix, boolean>> = {};
  private redcapCalmFactor = 0; // 0 = fierce Slayer thrash, 1 = calmed by Rowan Ward + Old Law
  private activeCaption = TIME_METADATA.day.ambientCaption;
  private captionListener: ((caption: string) => void) | null = null;

  private stemActivity: AudioStemMix = {
    celticSoft: 0,
    outlawFolk: 0,
    chipAnalogGrit: 0,
    highlandThrash: 0,
    feynmanMalow: 0,
  };

  constructor(initialSettings: AudioSettings) {
    this.settings = { ...initialSettings, stems: { ...initialSettings.stems } };
  }

  public onCaption(listener: (caption: string) => void) {
    this.captionListener = listener;
  }

  private emitCaption(caption: string) {
    this.activeCaption = caption;
    if (this.captionListener) {
      this.captionListener(caption);
    }
  }

  public async start(): Promise<void> {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.setupGraph();
    }
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    if (!this.isRunning) {
      this.isRunning = true;
      this.nextStepTime = this.ctx.currentTime + 0.06;
      this.schedulerId = window.setInterval(() => this.schedulerTick(), 25);
      this.ambienceTimerId = window.setInterval(() => this.ambientNatureTick(), 650);
    }
    this.applyVolumes();
    this.updateContinuousAmbience();
  }

  public stop(): void {
    this.isRunning = false;
    if (this.schedulerId !== null) {
      clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    if (this.ambienceTimerId !== null) {
      clearInterval(this.ambienceTimerId);
      this.ambienceTimerId = null;
    }
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend();
    }
  }

  public getIsRunning(): boolean {
    return this.isRunning && this.ctx?.state === 'running';
  }

  private setupGraph() {
    if (!this.ctx) return;
    const ctx = this.ctx;

    this.pulse25 = createPulseWave(ctx, 0.25);
    this.pulse125 = createPulseWave(ctx, 0.125);
    this.pinkNoiseBuffer = createPinkNoiseBuffer(ctx, 4);

    // Master chain: Warm analog tape saturation -> gentle cabinet LP -> Master Gain -> Analyser -> Destination
    this.masterGain = ctx.createGain();
    this.musicBus = ctx.createGain();
    this.ambienceBus = ctx.createGain();
    this.sfxBus = ctx.createGain();

    this.analogSat = ctx.createWaveShaper();
    this.analogSat.curve = createSoftClipCurve(1.45);
    this.analogSat.oversample = '2x';

    const warmTone = ctx.createBiquadFilter();
    warmTone.type = 'lowpass';
    warmTone.frequency.value = 5800;
    warmTone.Q.value = 0.6;

    // Parallel 16-bit crunch bus
    this.bitcrushNode = ctx.createWaveShaper();
    this.bitcrushNode.curve = createBitcrushCurve(22);
    this.bitcrushMix = ctx.createGain();
    this.bitcrushMix.gain.value = 0.14;

    // Highland Convolution Reverb
    this.reverbSend = ctx.createConvolver();
    this.reverbSend.buffer = createHighlandReverbIR(ctx);
    this.reverbGain = ctx.createGain();
    this.reverbGain.gain.value = 0.26;

    // Dedicated Slayer analog amp-sim distortion chain
    this.thrashDistortion = ctx.createWaveShaper();
    this.thrashDistortion.curve = createSoftClipCurve(9.5);
    this.thrashDistortion.oversample = '4x';
    this.thrashCab = ctx.createBiquadFilter();
    this.thrashCab.type = 'bandpass';
    this.thrashCab.frequency.value = 1150;
    this.thrashCab.Q.value = 0.85;
    this.thrashDistortion.connect(this.thrashCab);
    this.thrashCab.connect(this.musicBus);

    // Compressor for smooth, cozy dynamics (never clips or fatigues)
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.knee.value = 18;
    comp.ratio.value = 4;
    comp.attack.value = 0.008;
    comp.release.value = 0.18;

    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 256;
    this.waveformData = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));

    // Routing
    this.musicBus.connect(this.analogSat);
    this.musicBus.connect(this.bitcrushNode);
    this.bitcrushNode.connect(this.bitcrushMix);
    this.bitcrushMix.connect(this.analogSat);
    this.musicBus.connect(this.reverbSend);
    this.reverbSend.connect(this.reverbGain);
    this.reverbGain.connect(this.analogSat);

    this.ambienceBus.connect(warmTone);
    this.sfxBus.connect(warmTone);
    this.analogSat.connect(warmTone);

    warmTone.connect(comp);
    comp.connect(this.masterGain);
    this.masterGain.connect(this.analyser);
    this.analyser.connect(ctx.destination);

    // Continuous Highland Wind Bed
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = this.pinkNoiseBuffer;
    windSrc.loop = true;

    this.windFilter = ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 540;
    this.windFilter.Q.value = 1.6;

    const windLfo = ctx.createOscillator();
    windLfo.type = 'sine';
    windLfo.frequency.value = 0.13;
    const windLfoGain = ctx.createGain();
    windLfoGain.gain.value = 190;
    windLfo.connect(windLfoGain);
    windLfoGain.connect(this.windFilter.frequency);
    windLfo.start();

    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0.18;
    windSrc.connect(this.windFilter);
    this.windFilter.connect(this.windGain);
    this.windGain.connect(this.ambienceBus);
    windSrc.start();

    // Continuous Soft Peat Hearth Rumble Bed
    const hearthSrc = ctx.createBufferSource();
    hearthSrc.buffer = this.pinkNoiseBuffer;
    hearthSrc.loop = true;
    const hearthFilter = ctx.createBiquadFilter();
    hearthFilter.type = 'lowpass';
    hearthFilter.frequency.value = 175;
    this.hearthRumbleGain = ctx.createGain();
    this.hearthRumbleGain.gain.value = 0.001;
    hearthSrc.connect(hearthFilter);
    hearthFilter.connect(this.hearthRumbleGain);
    this.hearthRumbleGain.connect(this.ambienceBus);
    hearthSrc.start();

    // Continuous Soft Celtic Smallpipe Open-Fifth Drone (gentle breathing)
    this.droneOscA = ctx.createOscillator();
    this.droneOscB = ctx.createOscillator();
    this.droneOscA.type = 'triangle';
    this.droneOscB.type = 'sawtooth';
    this.droneOscA.frequency.value = NOTE_FREQ.D2;
    this.droneOscB.frequency.value = NOTE_FREQ.A2;

    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 390;
    droneFilter.Q.value = 0.9;

    const droneBreathLfo = ctx.createOscillator();
    droneBreathLfo.frequency.value = 0.21;
    const droneBreathGain = ctx.createGain();
    droneBreathGain.gain.value = 45;
    droneBreathLfo.connect(droneBreathGain);
    droneBreathGain.connect(droneFilter.frequency);
    droneBreathLfo.start();

    this.droneGain = ctx.createGain();
    this.droneGain.gain.value = 0.045;
    this.droneOscA.connect(droneFilter);
    this.droneOscB.connect(droneFilter);
    droneFilter.connect(this.droneGain);
    this.droneGain.connect(this.musicBus);
    this.droneOscA.start();
    this.droneOscB.start();

    // Sage V3 Calming 25Hz/50Hz Harmonic Homeostasis Resonance (05_environmental_physics.xml)
    this.sageResonanceOsc = ctx.createOscillator();
    this.sageResonanceOsc.type = 'sine';
    this.sageResonanceOsc.frequency.value = 50; // Audible 2nd harmonic of 25Hz resonance
    this.sageResonanceGain = ctx.createGain();
    this.sageResonanceGain.gain.value = 0.0001;
    this.sageResonanceOsc.connect(this.sageResonanceGain);
    this.sageResonanceGain.connect(this.musicBus);
    this.sageResonanceOsc.start();

    // Track 00 ALP — 40Hz/80Hz Subtle River Carrier Pulse (Wake-Mux Memory Bus)
    this.alpPulseOsc = ctx.createOscillator();
    this.alpPulseOsc.type = 'sine';
    this.alpPulseOsc.frequency.value = 80; // Warm 2nd harmonic of 40Hz for clear playback on all speakers
    const alpTremolo = ctx.createOscillator();
    alpTremolo.type = 'sine';
    alpTremolo.frequency.value = 1.5; // Gentle river-broom cadence
    const alpTremGain = ctx.createGain();
    alpTremGain.gain.value = 0.012;
    this.alpPulseGain = ctx.createGain();
    this.alpPulseGain.gain.value = 0.022;
    alpTremolo.connect(alpTremGain);
    alpTremGain.connect(this.alpPulseGain.gain);
    this.alpPulseOsc.connect(this.alpPulseGain);
    this.alpPulseGain.connect(this.ambienceBus);
    this.alpPulseOsc.start();
    alpTremolo.start();
  }

  public setFocalObserver(observer: 'prime' | 'admin' | 'sage' | 'em_sight', primeThrottled: boolean) {
    this.focalObserver = observer;
    this.primeThrottled = primeThrottled;
    this.updateContinuousAmbience();
  }

  public setAlpRiverPulse(active: boolean) {
    this.alpRiverPulseActive = active;
    this.updateContinuousAmbience();
  }

  public setStemIsolation(
    solo: keyof AudioStemMix | null,
    muted: Partial<Record<keyof AudioStemMix, boolean>>
  ) {
    this.soloStem = solo;
    this.mutedStems = { ...muted };
    this.updateContinuousAmbience();
  }

  public updateSettings(next: AudioSettings) {
    this.settings = { ...next, stems: { ...next.stems } };
    this.applyVolumes();
    this.updateContinuousAmbience();
  }

  public setRedcapCalmFactor(factor: number) {
    this.redcapCalmFactor = Math.max(0, Math.min(1, factor));
  }

  public setContext(stage: AudioStage, timeOfDay: TimeOfDay, triggerSegue = true) {
    const changed = stage !== this.stage || timeOfDay !== this.timeOfDay;
    this.stage = stage;
    this.timeOfDay = timeOfDay;

    if (changed) {
      this.updateContinuousAmbience();
      const stageMeta = STAGE_METADATA[stage];
      const timeMeta = TIME_METADATA[timeOfDay];
      if (triggerSegue && this.getIsRunning()) {
        this.playMalowSegue(stage);
      }
      this.emitCaption(
        stage === 'drove_road'
          ? timeMeta.ambientCaption
          : `${stageMeta.segueCaption} · ${timeMeta.label}`
      );
    }
  }

  private getEffectiveStems(): AudioStemMix {
    const user = this.settings.stems;
    let raw: AudioStemMix;
    if (!this.settings.autoStageBlend) {
      raw = { ...user };
    } else {
      const stageIdeal = STAGE_METADATA[this.stage].idealStems;
      const timeNightSoftener = this.timeOfDay === 'night' ? 0.72 : 1;
      const thrashReduction = this.stage === 'redcap_battle' ? 1 - this.redcapCalmFactor * 0.65 : 1;

      raw = {
        celticSoft: Math.min(100, Math.round(stageIdeal.celticSoft * 0.65 + user.celticSoft * 0.35)),
        outlawFolk: Math.min(
          100,
          Math.round((stageIdeal.outlawFolk * 0.65 + user.outlawFolk * 0.35) * timeNightSoftener)
        ),
        chipAnalogGrit: Math.min(
          100,
          Math.round(
            (stageIdeal.chipAnalogGrit * 0.65 + user.chipAnalogGrit * 0.35) *
              (this.timeOfDay === 'full_moon' ? 1.15 : 1)
          )
        ),
        highlandThrash: Math.min(
          100,
          Math.round(
            (stageIdeal.highlandThrash * 0.72 + user.highlandThrash * 0.28) * thrashReduction
          )
        ),
        feynmanMalow: Math.min(
          100,
          Math.round(stageIdeal.feynmanMalow * 0.65 + user.feynmanMalow * 0.35)
        ),
      };
    }

    // Apply Michael Jackson Vocal-Sketch Protocol Solo / Mute track isolation
    const keys: (keyof AudioStemMix)[] = [
      'celticSoft',
      'outlawFolk',
      'chipAnalogGrit',
      'highlandThrash',
      'feynmanMalow',
    ];
    for (const k of keys) {
      if (this.soloStem && this.soloStem !== k) {
        raw[k] = 0;
      } else if (this.mutedStems[k]) {
        raw[k] = 0;
      } else if (this.soloStem === k && raw[k] < 65) {
        // Boost soloed stem so player clearly hears it even if stage default was low
        raw[k] = Math.max(65, user[k]);
      }
    }
    return raw;
  }

  private getCurrentBpm(): number {
    if (this.stage === 'redcap_battle') {
      return Math.round(134 - this.redcapCalmFactor * 22);
    }
    switch (this.timeOfDay) {
      case 'dawn':
        return 92;
      case 'day':
        return this.stage === 'bothy' ? 88 : 98;
      case 'dusk':
        return 84;
      case 'night':
        return 74;
      case 'full_moon':
        return 86;
    }
  }

  private applyVolumes() {
    if (!this.ctx || !this.masterGain || !this.musicBus || !this.ambienceBus || !this.sfxBus) return;
    const now = this.ctx.currentTime;
    const master = this.settings.muted ? 0 : (this.settings.masterVolume / 100) * 0.85;
    this.masterGain.gain.setTargetAtTime(master, now, 0.04);
    this.musicBus.gain.setTargetAtTime((this.settings.musicVolume / 100) * 0.85, now, 0.05);
    this.ambienceBus.gain.setTargetAtTime((this.settings.ambienceVolume / 100) * 0.85, now, 0.05);
    this.sfxBus.gain.setTargetAtTime((this.settings.sfxVolume / 100) * 0.9, now, 0.04);

    if (this.bitcrushMix) {
      const grit = this.getEffectiveStems().chipAnalogGrit / 100;
      this.bitcrushMix.gain.setTargetAtTime(grit * 0.22, now, 0.08);
    }
  }

  private updateContinuousAmbience() {
    if (!this.ctx || !this.windFilter || !this.windGain || !this.hearthRumbleGain || !this.droneGain) return;
    const now = this.ctx.currentTime;
    const stems = this.getEffectiveStems();

    // Wind shifts tone by time of day
    const windFreqMap: Record<TimeOfDay, number> = {
      dawn: 720,
      day: 640,
      dusk: 480,
      night: 340,
      full_moon: 460,
    };
    const windLevel = this.stage === 'bothy' || this.stage === 'brunaidh_parley' ? 0.08 : 0.2;
    this.windFilter.frequency.setTargetAtTime(windFreqMap[this.timeOfDay], now, 0.35);
    this.windGain.gain.setTargetAtTime(windLevel, now, 0.35);

    // Hearth fire rumble near Bothy or Brùnaidh
    const isHearth = this.stage === 'bothy' || this.stage === 'brunaidh_parley';
    this.hearthRumbleGain.gain.setTargetAtTime(isHearth ? 0.26 : 0.001, now, 0.3);

    // Smallpipe drone pitch & presence
    if (this.droneOscA && this.droneOscB) {
      const isDawn = this.timeOfDay === 'dawn';
      this.droneOscA.frequency.setTargetAtTime(isDawn ? NOTE_FREQ.G2 : NOTE_FREQ.D2, now, 0.25);
      this.droneOscB.frequency.setTargetAtTime(isDawn ? NOTE_FREQ.D3 : NOTE_FREQ.A2, now, 0.25);
    }
    const droneLevel = (stems.celticSoft / 100) * (this.stage === 'redcap_battle' ? 0.045 : 0.068);
    this.droneGain.gain.setTargetAtTime(droneLevel, now, 0.25);

    // Sage 25Hz/50Hz calming resonance swells softly when Sage or Em's Sight is active
    if (this.sageResonanceGain) {
      const wantSageHum =
        (this.focalObserver === 'sage' || this.focalObserver === 'em_sight') && !this.primeThrottled;
      this.sageResonanceGain.gain.setTargetAtTime(wantSageHum ? 0.042 : 0.0001, now, 0.35);
    }

    // Track 00 ALP 40Hz/80Hz river carrier pulse
    if (this.alpPulseGain) {
      this.alpPulseGain.gain.setTargetAtTime(this.alpRiverPulseActive ? 0.024 : 0.0001, now, 0.3);
    }
  }

  private schedulerTick() {
    if (!this.ctx || !this.isRunning) return;
    const lookahead = 0.11;
    while (this.nextStepTime < this.ctx.currentTime + lookahead) {
      this.scheduleStep(this.stepIndex, this.barIndex, this.nextStepTime);
      const bpm = this.getCurrentBpm();
      const base16th = 60 / bpm / 4;
      // Subtle Willie outlaw swing on odd 16th steps (tightened straight for Slayer battle!)
      const swingAmt = this.stage === 'redcap_battle' ? 0.01 : 0.075;
      const swungDuration = this.stepIndex % 2 === 0 ? base16th * (1 + swingAmt) : base16th * (1 - swingAmt);
      this.nextStepTime += swungDuration;
      this.stepIndex = (this.stepIndex + 1) % 16;
      if (this.stepIndex === 0) {
        this.barIndex = (this.barIndex + 1) % 8;
      }
    }
  }

  private scheduleStep(step: number, bar: number, time: number) {
    const stems = this.getEffectiveStems();
    const scale = TIME_SCALES[this.timeOfDay];
    const chords = OUTLAW_CHORDS[this.timeOfDay];
    const chord = chords[bar % chords.length];

    // Smooth decay of visual stem meters
    this.stemActivity.celticSoft *= 0.86;
    this.stemActivity.outlawFolk *= 0.86;
    this.stemActivity.chipAnalogGrit *= 0.86;
    this.stemActivity.highlandThrash *= 0.86;
    this.stemActivity.feynmanMalow *= 0.86;

    // 1. CELTIC SOFT (Clàrsach Harp & Breathy Tin Whistle)
    if (stems.celticSoft > 12) {
      const vol = (stems.celticSoft / 100) * 0.24;
      // Clàrsach plucked harp arpeggios
      if (step === 0 || step === 3 || step === 6 || step === 10 || step === 14) {
        const harpIdx = (bar * 3 + Math.floor(step / 3)) % scale.length;
        this.playClarsachHarp(NOTE_FREQ[scale[harpIdx]] || 293.66, time, vol * 0.85);
        this.stemActivity.celticSoft = Math.max(this.stemActivity.celticSoft, stems.celticSoft * 0.9);
      }
      // Breathy Highland low whistle lyrical phrases on bar peaks
      if ((bar % 2 === 0 && (step === 0 || step === 8 || step === 12)) || (bar % 2 === 1 && step === 4)) {
        if (Math.random() < 0.78) {
          const whistleIdx = Math.min(scale.length - 1, 5 + ((bar + step) % 5));
          const graceIdx = Math.max(0, whistleIdx - 1);
          this.playTinWhistle(
            NOTE_FREQ[scale[whistleIdx]] || 587.33,
            NOTE_FREQ[scale[graceIdx]] || 523.25,
            time,
            0.42,
            vol * 0.62
          );
          this.stemActivity.celticSoft = Math.max(this.stemActivity.celticSoft, stems.celticSoft);
        }
      }
    }

    // 2. WILLIE & GARTH OUTLAW/ARENA FOLK (Boom-Chick + Acoustic Strums + Crying Steel Swells)
    if (stems.outlawFolk > 12) {
      const vol = (stems.outlawFolk / 100) * 0.28;
      // Classic Willie laid-back boom-chick bass (beats 1 & 3)
      if (step === 0) {
        this.playOutlawBass(NOTE_FREQ[chord.root] || 73.42, time, 0.32, vol * 0.9);
        this.stemActivity.outlawFolk = Math.max(this.stemActivity.outlawFolk, stems.outlawFolk * 0.85);
      } else if (step === 8) {
        this.playOutlawBass(NOTE_FREQ[chord.fifth] || 55.0, time, 0.3, vol * 0.82);
        this.stemActivity.outlawFolk = Math.max(this.stemActivity.outlawFolk, stems.outlawFolk * 0.8);
      }
      // Woody acoustic strum "chick" on beats 2 & 4 (plus driving Garth 8th push on lookout/drove road)
      if (step === 4 || step === 12 || (this.stage === 'lookout' && step === 14)) {
        this.playAcousticStrum(chord.triad, time, vol * 0.52);
        this.stemActivity.outlawFolk = Math.max(this.stemActivity.outlawFolk, stems.outlawFolk);
      }
      // Garth Brooks crying pedal-steel bend swell on bar transitions
      if (bar % 2 === 1 && step === 2 && this.stage !== 'redcap_battle') {
        const fromNote = chord.triad[1] || 'A3';
        const toNote = chord.triad[2] || 'D4';
        this.playPedalSteelSwell(
          (NOTE_FREQ[fromNote] || 220) * 1.9,
          (NOTE_FREQ[toNote] || 293.66) * 2,
          time,
          0.95,
          vol * 0.42
        );
        this.stemActivity.outlawFolk = Math.max(this.stemActivity.outlawFolk, stems.outlawFolk);
      }
    }

    // 3. CHIPTUNE & ANALOG GRIT (16-Bit Pulse Counter-Melody & Full Moon Crystal Arpeggios)
    if (stems.chipAnalogGrit > 15) {
      const vol = (stems.chipAnalogGrit / 100) * 0.16;
      const isMoon = this.timeOfDay === 'full_moon' || this.stage === 'fairy_road';
      if (isMoon && (step % 2 === 0)) {
        const arpNote = scale[(step / 2 + bar * 2) % scale.length];
        this.playChipPulse((NOTE_FREQ[arpNote] || 440) * 2, time, 0.11, vol * 0.65, true);
        this.stemActivity.chipAnalogGrit = Math.max(this.stemActivity.chipAnalogGrit, stems.chipAnalogGrit);
      } else if (step === 2 || step === 7 || step === 11 || step === 15) {
        const chipNote = scale[(bar * 2 + step) % scale.length];
        this.playChipPulse(NOTE_FREQ[chipNote] || 293.66, time, 0.16, vol * 0.72, false);
        this.stemActivity.chipAnalogGrit = Math.max(this.stemActivity.chipAnalogGrit, stems.chipAnalogGrit * 0.85);
      }
    }

    // 4. SLAYER HIGHLAND THRASH (Palm-Muted Tritone Gallop + Double-Kick + Chip Snare)
    if (stems.highlandThrash > 14) {
      const vol = (stems.highlandThrash / 100) * 0.3;
      const isGallopStep =
        this.stage === 'redcap_battle'
          ? step % 2 === 0 || step === 3 || step === 11 || step === 15
          : step === 0 || step === 3 || step === 6 || step === 12;

      if (isGallopStep) {
        const riffName = THRASH_RIFF_NOTES[(step + bar * 4) % THRASH_RIFF_NOTES.length];
        const freq = NOTE_FREQ[riffName] || 73.42;
        const accent = step === 3 || step === 6 || step === 10;
        this.playThrashPalmMute(freq, time, accent ? 0.12 : 0.08, vol * (accent ? 1.05 : 0.78));
        this.stemActivity.highlandThrash = Math.max(this.stemActivity.highlandThrash, stems.highlandThrash);
      }
      // Double-kick & stepped chiptune snare during heavy thrash
      if (stems.highlandThrash > 38) {
        if (step % 4 === 0 || (this.stage === 'redcap_battle' && step % 2 === 0)) {
          this.playKickDrum(time, vol * 0.78);
        }
        if (step === 4 || step === 12) {
          this.playChipSnare(time, vol * 0.52);
        }
      }
    }

    // 5. FEYNMAN BONGOS & MALOW POLYRHYTHMIC PULSE
    if (stems.feynmanMalow > 12) {
      const vol = (stems.feynmanMalow / 100) * 0.25;
      // Authentic 3-against-4 / 5-against-16 Feynman bongo polyrhythm!
      const globalStep = bar * 16 + step;
      if (globalStep % 3 === 0) {
        // High Macho bongo
        this.playFeynmanBongo('high', time, vol * 0.72, globalStep % 9 === 0);
        this.stemActivity.feynmanMalow = Math.max(this.stemActivity.feynmanMalow, stems.feynmanMalow * 0.95);
      }
      if (globalStep % 5 === 0 || step === 10) {
        // Low Hembra bongo
        this.playFeynmanBongo('low', time, vol * 0.78, false);
        this.stemActivity.feynmanMalow = Math.max(this.stemActivity.feynmanMalow, stems.feynmanMalow);
      }
      // Occasional witty Malow dry woodblock cadence at the end of bar 7
      if (bar === 7 && (step === 13 || step === 15)) {
        this.playWoodblock(step === 13 ? 760 : 980, time, vol * 0.55);
      }
    }
  }

  private ambientNatureTick() {
    if (!this.ctx || !this.isRunning || !this.ambienceBus) return;
    const now = this.ctx.currentTime;

    // Peat fire micro-crackles near Bothy or Brùnaidh
    if (this.stage === 'bothy' || this.stage === 'brunaidh_parley') {
      if (Math.random() < 0.75) {
        this.playHearthCrackle(now + Math.random() * 0.4);
      }
    }

    // Loch Sloy water lap near pier, title, or night
    if (this.stage === 'title' || this.timeOfDay === 'night' || this.timeOfDay === 'full_moon') {
      if (Math.random() < 0.3) {
        this.playLochLap(now + Math.random() * 0.3);
      }
    }

    // Distant Tawny Owl at Night / Full Moon
    if ((this.timeOfDay === 'night' || this.timeOfDay === 'full_moon') && Math.random() < 0.14) {
      this.playOwlCall(now + 0.1);
    }

    // Spirit Market Wind Chimes under Full Moon or Fairy Road
    if ((this.timeOfDay === 'full_moon' || this.stage === 'fairy_road') && Math.random() < 0.32) {
      this.playMoonWindChime(now + Math.random() * 0.25);
    }

    // Dawn / Day Highland Curlew
    if ((this.timeOfDay === 'dawn' || this.timeOfDay === 'day') && Math.random() < 0.14) {
      this.playCurlewCall(now + 0.1);
    }
  }

  // --- SYNTHESIS VOICES ---

  private playClarsachHarp(freq: number, time: number, gainAmt: number) {
    if (!this.ctx || !this.musicBus) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    overtone.type = 'sine';
    // Subtle analog tape flutter pitch variance
    const flutter = 1 + (Math.random() - 0.5) * 0.004;
    osc.frequency.setValueAtTime(freq * flutter, time);
    overtone.frequency.setValueAtTime(freq * 2 * flutter, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(4800, freq * 6), time);
    filter.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 1.4), time + 0.65);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gainAmt, time + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.82);

    const overGain = ctx.createGain();
    overGain.gain.value = 0.22;

    osc.connect(filter);
    overtone.connect(overGain);
    overGain.connect(filter);
    filter.connect(env);
    env.connect(this.musicBus);

    osc.start(time);
    overtone.start(time);
    osc.stop(time + 0.85);
    overtone.stop(time + 0.85);
  }

  private playTinWhistle(freq: number, graceFreq: number, time: number, dur: number, gainAmt: number) {
    if (!this.ctx || !this.musicBus) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();

    osc.type = 'sine';
    // Authentic Scottish grace-note ornament slide
    osc.frequency.setValueAtTime(graceFreq, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.038);

    lfo.frequency.value = 5.2;
    lfoGain.gain.value = freq * 0.008;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gainAmt, time + 0.055);
    env.gain.setValueAtTime(gainAmt * 0.85, time + dur * 0.7);
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur + 0.12);

    osc.connect(env);
    env.connect(this.musicBus);
    osc.start(time);
    lfo.start(time);
    osc.stop(time + dur + 0.14);
    lfo.stop(time + dur + 0.14);
  }

  private playOutlawBass(freq: number, time: number, dur: number, gainAmt: number) {
    if (!this.ctx || !this.musicBus) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq * 1.01, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.03);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, time);
    filter.frequency.exponentialRampToValueAtTime(160, time + dur);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gainAmt, time + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + dur + 0.02);
  }

  private playAcousticStrum(notes: string[], time: number, gainAmt: number) {
    if (!this.ctx || !this.musicBus) return;
    const ctx = this.ctx;
    notes.forEach((n, i) => {
      const freq = NOTE_FREQ[n];
      if (!freq) return;
      const t = time + i * 0.014; // Realistic downward guitar pick rake
      const osc = ctx.createOscillator();
      const body = ctx.createBiquadFilter();
      const env = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);

      body.type = 'bandpass';
      body.frequency.value = 820;
      body.Q.value = 1.2;

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(gainAmt / notes.length, t + 0.008);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);

      osc.connect(body);
      body.connect(env);
      env.connect(this.musicBus!);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  }

  private playPedalSteelSwell(fromFreq: number, toFreq: number, time: number, dur: number, gainAmt: number) {
    if (!this.ctx || !this.musicBus) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(fromFreq, time);
    osc.frequency.exponentialRampToValueAtTime(toFreq, time + dur * 0.45);

    filter.type = 'lowpass';
    filter.frequency.value = 1850;

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gainAmt, time + dur * 0.42);
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + dur + 0.03);
  }

  private playChipPulse(freq: number, time: number, dur: number, gainAmt: number, thinDuty: boolean) {
    if (!this.ctx || !this.musicBus) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    const wave = thinDuty ? this.pulse125 : this.pulse25;
    if (wave) {
      osc.setPeriodicWave(wave);
    } else {
      osc.type = 'square';
    }
    osc.frequency.setValueAtTime(freq, time);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gainAmt, time + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(env);
    env.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + dur + 0.02);
  }

  private playThrashPalmMute(freq: number, time: number, dur: number, gainAmt: number) {
    if (!this.ctx || !this.thrashDistortion) return;
    const ctx = this.ctx;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const env = ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'square';
    osc1.frequency.setValueAtTime(freq, time);
    // Power fifth + slight menacing detune
    osc2.frequency.setValueAtTime(freq * 1.498, time);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gainAmt, time + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc1.connect(env);
    osc2.connect(env);
    env.connect(this.thrashDistortion);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + dur + 0.02);
    osc2.stop(time + dur + 0.02);
  }

  private playKickDrum(time: number, gainAmt: number) {
    if (!this.ctx || !this.musicBus) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(135, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.085);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gainAmt, time + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);

    osc.connect(env);
    env.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + 0.13);
  }

  private playChipSnare(time: number, gainAmt: number) {
    if (!this.ctx || !this.musicBus || !this.pinkNoiseBuffer) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.pinkNoiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1200;
    const env = ctx.createGain();

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gainAmt, time + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);

    src.connect(filter);
    filter.connect(env);
    env.connect(this.musicBus);
    src.start(time, Math.random() * 2, 0.14);
  }

  private playFeynmanBongo(drum: 'high' | 'low', time: number, gainAmt: number, slap: boolean) {
    if (!this.ctx || !this.musicBus) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    const startFreq = drum === 'high' ? (slap ? 430 : 355) : 230;
    const endFreq = drum === 'high' ? 245 : 148;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, time);
    osc.frequency.exponentialRampToValueAtTime(endFreq, time + 0.048);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gainAmt, time + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, time + (slap ? 0.095 : 0.16));

    osc.connect(env);
    env.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + 0.18);
  }

  private playWoodblock(freq: number, time: number, gainAmt: number) {
    if (!this.ctx || !this.sfxBus) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gainAmt, time + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);
    osc.connect(env);
    env.connect(this.sfxBus);
    osc.start(time);
    osc.stop(time + 0.065);
  }

  // --- NATURAL HIGHLAND AMBIENCE MICRO-EVENTS ---

  private playHearthCrackle(time: number) {
    if (!this.ctx || !this.ambienceBus || !this.pinkNoiseBuffer) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.pinkNoiseBuffer;
    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.value = 2600 + Math.random() * 2200;
    hp.Q.value = 3.2;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.22 + Math.random() * 0.2, time + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.025 + Math.random() * 0.02);
    src.connect(hp);
    hp.connect(env);
    env.connect(this.ambienceBus);
    src.start(time, Math.random() * 2, 0.06);
  }

  private playLochLap(time: number) {
    if (!this.ctx || !this.ambienceBus || !this.pinkNoiseBuffer) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.pinkNoiseBuffer;
    const lp = ctx.createBiquadFilter();
    lp.type = 'bandpass';
    lp.frequency.setValueAtTime(280, time);
    lp.frequency.linearRampToValueAtTime(520, time + 0.45);
    lp.frequency.linearRampToValueAtTime(220, time + 1.1);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.18, time + 0.4);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 1.25);
    src.connect(lp);
    lp.connect(env);
    env.connect(this.ambienceBus);
    src.start(time, Math.random() * 1.5, 1.3);
  }

  private playOwlCall(time: number) {
    if (!this.ctx || !this.ambienceBus) return;
    const ctx = this.ctx;
    const notes = [
      { t: 0, f1: 580, f2: 520, d: 0.34 },
      { t: 0.55, f1: 510, f2: 470, d: 0.14 },
      { t: 0.75, f1: 540, f2: 440, d: 0.48 },
    ];
    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.f1, time + n.t);
      osc.frequency.exponentialRampToValueAtTime(n.f2, time + n.t + n.d);
      env.gain.setValueAtTime(0.0001, time + n.t);
      env.gain.linearRampToValueAtTime(0.055, time + n.t + 0.05);
      env.gain.exponentialRampToValueAtTime(0.0001, time + n.t + n.d);
      osc.connect(env);
      env.connect(this.ambienceBus!);
      osc.start(time + n.t);
      osc.stop(time + n.t + n.d + 0.03);
    });
  }

  private playCurlewCall(time: number) {
    if (!this.ctx || !this.ambienceBus) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1180, time);
    osc.frequency.exponentialRampToValueAtTime(1740, time + 0.35);
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.032, time + 0.09);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.42);
    osc.connect(env);
    env.connect(this.ambienceBus);
    osc.start(time);
    osc.stop(time + 0.45);
  }

  private playMoonWindChime(time: number) {
    if (!this.ctx || !this.ambienceBus) return;
    const chimeNotes = [NOTE_FREQ.D5, NOTE_FREQ.E5, NOTE_FREQ.Fs5, NOTE_FREQ.A5, NOTE_FREQ.B5];
    const f = chimeNotes[Math.floor(Math.random() * chimeNotes.length)];
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, time);
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.045, time + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 1.4);
    osc.connect(env);
    env.connect(this.ambienceBus);
    osc.start(time);
    osc.stop(time + 1.45);
  }

  // --- BRIAN MALOW SEGUE BRIDGE & INTERACTIVE SFX ---

  public playMalowSegue(targetStage: AudioStage) {
    if (!this.ctx || !this.sfxBus) return;
    const now = this.ctx.currentTime + 0.02;
    // Playful dry woodblock + walking outlaw bass turnaround + harmonic pivot
    this.playWoodblock(840, now, 0.22);
    this.playWoodblock(1060, now + 0.11, 0.2);
    this.playFeynmanBongo('high', now + 0.22, 0.22, true);
    if (targetStage === 'redcap_battle') {
      this.playThrashPalmMute(NOTE_FREQ.Eb2, now + 0.28, 0.14, 0.3);
      this.playThrashPalmMute(NOTE_FREQ.D2, now + 0.42, 0.22, 0.35);
    } else {
      this.playClarsachHarp(NOTE_FREQ.A4, now + 0.26, 0.2);
      this.playClarsachHarp(NOTE_FREQ.D5, now + 0.38, 0.22);
    }
    this.stemActivity.feynmanMalow = 100;
  }

  public playSfx(kind: SfxKind) {
    if (!this.ctx || !this.sfxBus || this.settings.muted) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    const now = this.ctx.currentTime + 0.01;

    switch (kind) {
      case 'step':
        this.playFeynmanBongo('low', now, 0.09, false);
        break;
      case 'ui_click':
        this.playWoodblock(920, now, 0.12);
        break;
      case 'rowan_snip':
        this.playClarsachHarp(NOTE_FREQ.A4, now, 0.22);
        this.playClarsachHarp(NOTE_FREQ.D5, now + 0.08, 0.25);
        break;
      case 'stone_chime':
        this.playClarsachHarp(NOTE_FREQ.D4, now, 0.24);
        this.playClarsachHarp(NOTE_FREQ.A4, now + 0.1, 0.24);
        this.playClarsachHarp(NOTE_FREQ.E5, now + 0.2, 0.22);
        this.playFeynmanBongo('high', now + 0.3, 0.18, false);
        break;
      case 'hearth_light':
        this.playHearthCrackle(now);
        this.playHearthCrackle(now + 0.09);
        this.playAcousticStrum(['D3', 'A3', 'D4', 'Fs4'], now + 0.12, 0.36);
        break;
      case 'lantern_dial':
        this.playWoodblock(660, now, 0.18);
        this.playMoonWindChime(now + 0.06);
        this.playClarsachHarp(NOTE_FREQ.Fs5, now + 0.14, 0.2);
        break;
      case 'cait_purr':
        this.playMoonWindChime(now);
        this.playFeynmanBongo('low', now + 0.08, 0.14, false);
        break;
      case 'glitch_scan':
        this.playChipPulse(NOTE_FREQ.D4, now, 0.08, 0.22, true);
        this.playChipPulse(NOTE_FREQ.A4, now + 0.07, 0.08, 0.22, true);
        this.playChipPulse(NOTE_FREQ.E5, now + 0.14, 0.14, 0.24, false);
        break;
      case 'static_flick':
        this.playChipPulse(NOTE_FREQ.E5, now, 0.07, 0.28, true);
        this.playChipSnare(now + 0.04, 0.22);
        break;
      case 'rowan_ward':
        this.playAcousticStrum(['D3', 'A3', 'E4', 'A4'], now, 0.34);
        this.playClarsachHarp(NOTE_FREQ.D5, now + 0.12, 0.28);
        break;
      case 'cold_iron':
        this.playThrashPalmMute(NOTE_FREQ.D2, now, 0.16, 0.35);
        this.playWoodblock(1380, now + 0.02, 0.28);
        break;
      case 'old_law':
        this.playTinWhistle(NOTE_FREQ.A4, NOTE_FREQ.G4, now, 0.34, 0.24);
        this.playClarsachHarp(NOTE_FREQ.D4, now + 0.12, 0.25);
        break;
      case 'd20_cast':
        this.playWoodblock(1100, now, 0.16);
        this.playWoodblock(1320, now + 0.07, 0.16);
        this.playWoodblock(980, now + 0.14, 0.16);
        this.playChipPulse(NOTE_FREQ.Fs5, now + 0.22, 0.2, 0.25, false);
        this.playClarsachHarp(NOTE_FREQ.A5, now + 0.28, 0.24);
        break;
      case 'hearth_mend':
        this.playClarsachHarp(NOTE_FREQ.G4, now, 0.22);
        this.playClarsachHarp(NOTE_FREQ.B4, now + 0.09, 0.22);
        this.playClarsachHarp(NOTE_FREQ.D5, now + 0.18, 0.25);
        break;
      case 'redcap_hit':
        this.playKickDrum(now, 0.35);
        this.playThrashPalmMute(NOTE_FREQ.Eb2, now + 0.02, 0.18, 0.35);
        break;
      case 'victory':
        this.playAcousticStrum(['D3', 'Fs3', 'A3', 'D4'], now, 0.38);
        this.playClarsachHarp(NOTE_FREQ.A4, now + 0.14, 0.28);
        this.playClarsachHarp(NOTE_FREQ.D5, now + 0.26, 0.3);
        this.playFeynmanBongo('high', now + 0.36, 0.22, true);
        this.playFeynmanBongo('low', now + 0.46, 0.22, false);
        break;
      case 'malow_segue':
        this.playMalowSegue(this.stage);
        break;
      case 'entity_shift':
        this.playChipPulse(NOTE_FREQ.A3, now, 0.07, 0.2, true);
        this.playClarsachHarp(NOTE_FREQ.E4, now + 0.06, 0.24);
        this.playClarsachHarp(NOTE_FREQ.A4, now + 0.14, 0.24);
        break;
      case 'collision_spark':
        this.playChipPulse(NOTE_FREQ.Eb5, now, 0.05, 0.22, true);
        this.playWoodblock(1180, now + 0.05, 0.18);
        break;
      case 'hover_fail':
        this.playChipPulse(NOTE_FREQ.C4, now, 0.07, 0.22, true);
        this.playChipPulse(NOTE_FREQ.G3, now + 0.07, 0.09, 0.22, true);
        this.playLochLap(now + 0.05);
        break;
      case 'sunflower_bloom':
        this.playAcousticStrum(['G3', 'B3', 'D4', 'G4'], now, 0.34);
        this.playClarsachHarp(NOTE_FREQ.B4, now + 0.1, 0.26);
        this.playClarsachHarp(NOTE_FREQ.D5, now + 0.22, 0.28);
        this.playMoonWindChime(now + 0.26);
        break;
      case 'thunderword_reset':
        // 100-letter Thunderword rumble + 12.4ms Osgood-Rupert relay snap + warm Bare-Metal Commons chord
        this.playKickDrum(now, 0.45);
        this.playThrashPalmMute(NOTE_FREQ.D2, now + 0.02, 0.22, 0.38);
        this.playChipSnare(now + 0.08, 0.34);
        this.playWoodblock(1480, now + 0.18, 0.3); // Solenoid relay click
        this.playClarsachHarp(NOTE_FREQ.D4, now + 0.3, 0.26);
        this.playClarsachHarp(NOTE_FREQ.A4, now + 0.42, 0.28);
        break;
      case 'weirdling_forge':
        // Retro spline reticulation chirps + brass briefcase latch snap + Highland clàrsach chime
        this.playChipPulse(NOTE_FREQ.D4, now, 0.06, 0.2, true);
        this.playChipPulse(NOTE_FREQ.Fs4, now + 0.06, 0.06, 0.22, true);
        this.playChipPulse(NOTE_FREQ.A4, now + 0.12, 0.08, 0.22, false);
        this.playWoodblock(1120, now + 0.19, 0.24);
        this.playClarsachHarp(NOTE_FREQ.D5, now + 0.24, 0.24);
        break;
      case 'whimsy_boing':
        // Playful Osgood-Rupert Whimsy Escalation bounce + sparkle chime
        this.playChipPulse(NOTE_FREQ.G4, now, 0.06, 0.24, false);
        this.playChipPulse(NOTE_FREQ.C5, now + 0.05, 0.06, 0.24, false);
        this.playChipPulse(NOTE_FREQ.E5, now + 0.1, 0.09, 0.24, true);
        this.playMoonWindChime(now + 0.14);
        break;
    }
  }

  public getLiveTelemetry(): LiveAudioTelemetry {
    const samples: number[] = [];
    if (this.analyser && this.waveformData && this.getIsRunning()) {
      this.analyser.getByteTimeDomainData(this.waveformData);
      const step = Math.max(1, Math.floor(this.waveformData.length / 40));
      for (let i = 0; i < this.waveformData.length; i += step) {
        samples.push((this.waveformData[i] - 128) / 128);
      }
    } else {
      for (let i = 0; i < 40; i++) samples.push(0);
    }

    return {
      isRunning: this.getIsRunning(),
      bpm: this.getCurrentBpm(),
      stage: this.stage,
      timeOfDay: this.timeOfDay,
      waveform: samples,
      stemActivity: { ...this.stemActivity },
      activeCaption: this.activeCaption,
    };
  }
}
