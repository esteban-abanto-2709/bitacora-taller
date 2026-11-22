"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

const MESSAGES: Record<string, string> = {
  "auto-creado": "Auto registrado",
  "auto-actualizado": "Auto actualizado",
  "mantenimiento-creado": "Mantenimiento guardado",
  "mantenimiento-actualizado": "Mantenimiento actualizado",
  "mantenimiento-borrado": "Mantenimiento borrado",
  "intervalos-guardados": "Intervalos guardados",
};

export function Flash() {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const key = params.get("aviso");

  useEffect(() => {
    if (!key || !(key in MESSAGES)) return;
    toast.success(MESSAGES[key], { id: key });
    const next = new URLSearchParams(params.toString());
    next.delete("aviso");
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }, [key, params, pathname, router]);

  return null;
}
