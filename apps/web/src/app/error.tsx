"use client";

import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-4 px-4 py-8 text-center">
      <TriangleAlert className="size-12 text-destructive" />
      <h1 className="text-2xl font-semibold">Algo salió mal</h1>
      <p className="text-muted-foreground">
        No se pudo cargar esta pantalla. Revisa tu conexión e intenta de nuevo.
      </p>
      <Button className="w-full" onClick={() => retry()}>
        Reintentar
      </Button>
      <Button asChild variant="outline" className="w-full">
        <Link href="/">Volver a los autos</Link>
      </Button>
    </main>
  );
}
