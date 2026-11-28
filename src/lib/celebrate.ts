/**
 * Ráfaga de confeti con los tokens del design system.
 * La librería se carga solo cuando hace falta, para no pesar en la home.
 * No hace nada si el usuario pide movimiento reducido.
 */
export async function celebrate() {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const { default: confetti } = await import("canvas-confetti");

  const styles = window.getComputedStyle(document.documentElement);
  const colors = ["--ds-yellow", "--canvas", "--ink"]
    .map((token) => styles.getPropertyValue(token).trim())
    .filter(Boolean);

  const options = {
    spread: 70,
    ticks: 160,
    gravity: 0.9,
    decay: 0.92,
    startVelocity: 38,
    zIndex: 200,
    ...(colors.length ? { colors } : {}),
    disableForReducedMotion: true,
  } as const;

  void confetti({ ...options, particleCount: 90, origin: { x: 0.5, y: 0.6 } });
  window.setTimeout(() => {
    void confetti({ ...options, particleCount: 45, origin: { x: 0.2, y: 0.65 } });
    void confetti({ ...options, particleCount: 45, origin: { x: 0.8, y: 0.65 } });
  }, 150);
}
