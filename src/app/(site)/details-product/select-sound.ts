/**
 * Sonido "select" del sistema de audio de recent.design.
 * Es el que suena al pulsar las pastillas de categorías (All / AI / Agency /
 * Portfolio / SaaS…). Reproduce fielmente el preset:
 *
 *   select: { source: { type: "sine", frequency: { start: 860, end: 1040 } },
 *             envelope: { attack: 0.001, decay: 0.05, sustain: 0, release: 0.02 },
 *             gain: 0.5 }
 *
 * Se sintetiza con Web Audio, igual que en el original.
 */

let context: AudioContext | null = null;

const EPS = 1e-4;
const PEAK = 0.5;
const ATTACK = 0.001;
const DECAY = 0.05;
const RELEASE = 0.02;
const DURATION = ATTACK + DECAY + RELEASE;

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

export function playSelectSound() {
  const ctx = getContext();
  if (!ctx) return;

  const t = ctx.currentTime;

  const out = ctx.createGain();
  out.gain.value = 1;
  out.connect(ctx.destination);

  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(860, t);
  osc.frequency.exponentialRampToValueAtTime(1040, t + DURATION);

  const env = ctx.createGain();
  env.gain.setValueAtTime(EPS, t);
  env.gain.linearRampToValueAtTime(PEAK, t + ATTACK);
  env.gain.setTargetAtTime(EPS, t + ATTACK, DECAY / 3);

  osc.connect(env).connect(out);
  osc.start(t);
  osc.stop(t + DURATION + 0.1);

  window.setTimeout(() => {
    out.disconnect();
  }, 300);
}
