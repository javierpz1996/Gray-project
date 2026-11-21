import Link from "next/link";
import { DemoBotonesMas } from "@/components/home/design-2/demo-botones-mas";

export const metadata = {
  title: "Opciones de botón MÁS",
  robots: { index: false, follow: false },
};

export default function DemoBotonesMasPage() {
  return (
    <main className="mx-auto w-full max-w-[80rem] px-6 py-16">
      <h1 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-bold leading-none text-fg">
        Opciones de botón MÁS
      </h1>
      <p className="mt-4 max-w-[46rem] text-fg-muted">
        Seis tratamientos animados para el botón “Más” de Videos exclusivos.
        Pasá el mouse (o tocá en móvil) para ver el efecto.
      </p>
      <DemoBotonesMas />
      <Link
        href="/diseno-2"
        className="mt-12 inline-block text-sm font-semibold underline-offset-4 hover:underline"
      >
        Volver a Diseño 2
      </Link>
    </main>
  );
}
