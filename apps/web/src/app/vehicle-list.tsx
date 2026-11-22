import Link from "next/link";
import { Car, ChevronRight } from "lucide-react";
import { getDueServices } from "@/lib/alerts";
import { formatKm } from "@/lib/mileage";
import { createClient } from "@/lib/supabase/server";
import { normalizePlate } from "@/lib/vehicles";

function StatusPill({
  overdue,
  upcoming,
}: {
  overdue: number;
  upcoming: number;
}) {
  if (overdue > 0) {
    return (
      <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
        {overdue === 1 ? "1 vencido" : `${overdue} vencidos`}
      </span>
    );
  }
  if (upcoming > 0) {
    return (
      <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
        {upcoming === 1 ? "1 próximo" : `${upcoming} próximos`}
      </span>
    );
  }
  return null;
}

export async function VehicleList({ q }: { q: string }) {
  const supabase = await createClient();
  let query = supabase
    .from("vehicles")
    .select("id, plate, brand, model, year")
    .order("plate", { ascending: true });
  if (q) query = query.ilike("plate", `%${normalizePlate(q)}%`);
  const [{ data, error }, due, odometer] = await Promise.all([
    query,
    getDueServices(),
    supabase
      .from("vehicle_odometer")
      .select("vehicle_id, km, read_on, created_at")
      .order("read_on", { ascending: false })
      .order("created_at", { ascending: false }),
  ]);

  if (error) {
    return (
      <p role="alert" className="text-sm text-destructive">
        No se pudieron cargar los autos.
      </p>
    );
  }

  if (!data.length) {
    if (q) {
      return (
        <p className="text-muted-foreground">No hay autos con esa placa.</p>
      );
    }
    return (
      <div className="flex flex-col items-center gap-2 py-8 text-center text-muted-foreground">
        <Car className="size-10" />
        <p>Todavía no hay autos registrados.</p>
      </div>
    );
  }

  const kmByVehicle = new Map<string, number>();
  for (const r of odometer.data ?? []) {
    if (!kmByVehicle.has(r.vehicle_id)) kmByVehicle.set(r.vehicle_id, r.km);
  }
  const count = (id: string, status: "overdue" | "upcoming") =>
    (due ?? []).filter(
      (d) => d.service.vehicle_id === id && d.status === status,
    ).length;

  return (
    <ul className="flex flex-col gap-2">
      {data.map((v) => {
        const km = kmByVehicle.get(v.id);
        return (
          <li key={v.id} className="rounded-lg border bg-card">
            <Link
              href={`/autos/${v.id}`}
              className="flex items-center justify-between p-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{v.plate}</p>
                  <StatusPill
                    overdue={count(v.id, "overdue")}
                    upcoming={count(v.id, "upcoming")}
                  />
                </div>
                <p className="text-muted-foreground">
                  {v.brand} {v.model}
                  {v.year ? ` ${v.year}` : ""}
                  {km !== undefined ? ` · ${formatKm(km)}` : ""}
                </p>
              </div>
              <ChevronRight className="text-muted-foreground" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
