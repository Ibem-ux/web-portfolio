type AudioContextConstructor = typeof AudioContext;

function getAudioContextConstructor(): AudioContextConstructor | null {
  if (typeof AudioContext === "function") {
    return AudioContext;
  }
  if (typeof window === "undefined") {
    return null;
  }
  const legacyScope = window as unknown as {
    webkitAudioContext?: AudioContextConstructor;
  };
  return legacyScope.webkitAudioContext ?? null;
}

class AmbientAudioEngine {
  private context: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sources: AudioScheduledSourceNode[] = [];
  private noiseBuffer: AudioBuffer | null = null;
  private crackleTimer: number | null = null;
  private teardownTimer: number | null = null;
  private started = false;

  async start(): Promise<void> {
    if (this.started) {
      return;
    }
    const ContextConstructor = getAudioContextConstructor();
    if (!ContextConstructor) {
      return;
    }

    try {
      const context = new ContextConstructor();
      await context.resume();

      this.context = context;
      this.started = true;

      const master = context.createGain();
      master.gain.setValueAtTime(0.0001, context.currentTime);
      master.gain.exponentialRampToValueAtTime(0.14, context.currentTime + 1.5);
      master.connect(context.destination);
      this.masterGain = master;

      this.noiseBuffer = this.createNoiseBuffer(context);

      this.startEmberBed(context, master);
      this.startWarmth(context, master);
      this.scheduleCrackle(context, master);

      document.addEventListener("visibilitychange", this.handleVisibilityChange);
    } catch {
      this.teardown();
    }
  }

  stop(): void {
    if (!this.started || !this.context || !this.masterGain) {
      return;
    }
    const context = this.context;
    const master = this.masterGain;
    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setValueAtTime(master.gain.value, context.currentTime);
    master.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.6);

    if (this.teardownTimer !== null) {
      window.clearTimeout(this.teardownTimer);
    }
    this.teardownTimer = window.setTimeout(() => this.teardown(), 750);
  }

  private handleVisibilityChange = (): void => {
    if (!this.context || !this.started) {
      return;
    }
    if (document.hidden) {
      void this.context.suspend();
    } else {
      void this.context.resume();
    }
  };

  private createNoiseBuffer(context: AudioContext): AudioBuffer {
    const sampleRate = context.sampleRate;
    const buffer = context.createBuffer(1, sampleRate * 2, sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    return buffer;
  }

  private startEmberBed(context: AudioContext, destination: AudioNode): void {
    if (!this.noiseBuffer) {
      return;
    }
    const source = context.createBufferSource();
    source.buffer = this.noiseBuffer;
    source.loop = true;

    const bandpass = context.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.value = 320;
    bandpass.Q.value = 0.7;

    const bedGain = context.createGain();
    bedGain.gain.value = 0.4;

    source.connect(bandpass).connect(bedGain).connect(destination);
    source.start();
    this.sources.push(source);
  }

  private startWarmth(context: AudioContext, destination: AudioNode): void {
    const lowpass = context.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 180;
    lowpass.connect(destination);

    const first = context.createOscillator();
    first.type = "triangle";
    first.frequency.value = 52;
    const firstGain = context.createGain();
    firstGain.gain.value = 0.05;
    first.connect(firstGain).connect(lowpass);
    first.start();
    this.sources.push(first);

    const second = context.createOscillator();
    second.type = "sine";
    second.frequency.value = 104;
    const secondGain = context.createGain();
    secondGain.gain.value = 0.03;
    second.connect(secondGain).connect(lowpass);
    second.start();
    this.sources.push(second);
  }

  private scheduleCrackle(context: AudioContext, destination: AudioNode): void {
    const tick = () => {
      if (!this.started) {
        return;
      }
      this.playCrackle(context, destination);
      this.crackleTimer = window.setTimeout(tick, 90 + Math.random() * 380);
    };
    this.crackleTimer = window.setTimeout(tick, 250);
  }

  private playCrackle(context: AudioContext, destination: AudioNode): void {
    if (!this.noiseBuffer) {
      return;
    }
    const now = context.currentTime;
    const duration = 0.02 + Math.random() * 0.09;

    const source = context.createBufferSource();
    source.buffer = this.noiseBuffer;
    source.playbackRate.value = 0.7 + Math.random() * 1.6;

    const bandpass = context.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.value = 700 + Math.random() * 2200;
    bandpass.Q.value = 1 + Math.random() * 8;

    const envelope = context.createGain();
    const peak = 0.02 + Math.random() * 0.1;
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.linearRampToValueAtTime(peak, now + 0.005);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.04);

    source.connect(bandpass).connect(envelope).connect(destination);
    source.start(now, Math.random());
    source.stop(now + duration + 0.06);
  }

  private teardown(): void {
    if (this.crackleTimer !== null) {
      window.clearTimeout(this.crackleTimer);
      this.crackleTimer = null;
    }
    if (this.teardownTimer !== null) {
      window.clearTimeout(this.teardownTimer);
      this.teardownTimer = null;
    }
    document.removeEventListener("visibilitychange", this.handleVisibilityChange);
    for (const source of this.sources) {
      try {
        source.stop();
      } catch {
        continue;
      }
    }
    this.sources = [];
    if (this.context) {
      void this.context.close().catch(() => undefined);
    }
    this.context = null;
    this.masterGain = null;
    this.noiseBuffer = null;
    this.started = false;
  }
}

export const ambientAudio = new AmbientAudioEngine();
