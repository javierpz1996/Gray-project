export default function Loading() {
  return (
    <div
      className="flex min-h-[60dvh] w-full items-center justify-center"
      role="status"
      aria-label="Cargando"
    >
      <span className="size-8 animate-spin rounded-full border-2 border-fg-muted border-t-fg" />
    </div>
  );
}
