import Link from "next/link";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-4 px-4 py-8 text-center">
      <SearchX className="size-12 text-muted-foreground" />
      <h1 className="text-2xl font-semibold">No encontramos esta página</h1>
      <p className="text-muted-foreground">
        Puede que el auto no exista o que el enlace esté mal.
      </p>
      <Button asChild className="w-full">
        <Link href="/">Volver a los autos</Link>
      </Button>
    </main>
  );
}
