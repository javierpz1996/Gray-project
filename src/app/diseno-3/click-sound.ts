/**
 * Sonido "press" del sistema de audio de recent.design:
 * ruido blanco con bandpass + triángulo descendente + seno con FM.
 * Se sintetiza con Web Audio para no depender de un archivo.
 */

let context: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!context || context.state === "closed") {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor({ latencyHint: "interactive" });
  }
  if (context.state === "suspended") {
    void context.resume();
  }
  return context;
}

function noiseBuffer(ctx: AudioContext, seconds: number) {
  const buffer = ctx.createBuffer(
    1,
    Math.max(1, Math.ceil(ctx.sampleRate * seconds)),
    ctx.sampleRate,
  );
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/** Envelope  attack → decay a 0 → release. */
function envelope(
  ctx: AudioContext,
  gain: GainNode,
  start: number,
  attack: number,
  decay: number,
  release: number,
  peak: number,
) {
  gain.gain.setValueAtTime(0.0001, start);
  if (attack > 0) {
    gain.gain.exponentialRampToValueAtTime(peak, start + attack);
  } else {
    gain.gain.setValueAtTime(peak, start);
  }
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    start + attack + decay,
  );
  gain.gain.setValueAtTime(0.0001, start + attack + decay + release);
}

export function playPressSound() {
  const ctx = getContext();
  if (!ctx) return;

  const t = ctx.currentTime;
  const out = ctx.createGain();
  out.gain.value = 1;
  out.connect(ctx.destination);

  /* Capa 1: ruido blanco bandpass 2100 Hz. */
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer(ctx, 0.04);
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 2100;
  band.Q.value = 0.9;
  const noiseGain = ctx.createGain();
  envelope(ctx, noiseGain, t, 0, 0.006, 0.003, 0.124);
  noise.connect(band).connect(noiseGain).connect(out);
  noise.start(t);
  noise.stop(t + 0.03);

  /* Capa 2: triángulo 520 → 430 Hz. */
  const tri = ctx.createOscillator();
  tri.type = "triangle";
  tri.frequency.setValueAtTime(520, t);
  tri.frequency.exponentialRampToValueAtTime(430, t + 0.039);
  const triGain = ctx.createGain();
  envelope(ctx, triGain, t, 0.001, 0.038, 0.014, 0.698);
  tri.connect(triGain).connect(out);
  tri.start(t);
  tri.stop(t + 0.06);

  /* Capa 3: seno 1220 → 880 Hz con FM (ratio .5, depth 35). */
  const sine = ctx.createOscillator();
  sine.type = "sine";
  sine.frequency.setValueAtTime(1220, t);
  sine.frequency.exponentialRampToValueAtTime(880, t + 0.019);

  const mod = ctx.createOscillator();
  mod.type = "sine";
  mod.frequency.value = 610;
  const modGain = ctx.createGain();
  modGain.gain.value = 35;
  mod.connect(modGain).connect(sine.frequency);
  mod.start(t);
  mod.stop(t + 0.06);

  const sineGain = ctx.createGain();
  envelope(ctx, sineGain, t, 0.001, 0.018, 0.007, 0.203);
  sine.connect(sineGain).connect(out);
  sine.start(t);
  sine.stop(t + 0.06);

  window.setTimeout(() => {
    out.disconnect();
  }, 250);
}
