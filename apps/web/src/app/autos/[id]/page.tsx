import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowLeft,
  CalendarClock,
  Gauge,
  MessageCircle,
  Pencil,
  Phone,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getDueServices } from "@/lib/alerts";
import { formatCost, getMaintenanceRecords } from "@/lib/maintenance";
import {
  formatDate,
  formatKm,
  getCurrentKm,
  getReadings,
  today,
} from "@/lib/mileage";
import { getVehicle } from "@/lib/vehicles";
import { detail, STATUS_CARD } from "../../due-services";
import { addReading, deleteReading } from "./actions";
import { DeleteReadingButton } from "./delete-reading-button";
import { MileageForm } from "./mileage-form";

function whatsappUrl(phone: string) {
  let digits = phone.replace(/\D/g, "");
  if (digits.length === 9 && digits.startsWith("9")) digits = `51${digits}`;
  return `https://wa.me/${digits}`;
}

async function Body({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [vehicle, readings, current, records, due] = await Promise.all([
    getVehicle(id),
    getReadings(id),
    getCurrentKm(id),
    getMaintenanceRecords(id),
    getDueServices(),
  ]);
  if (!vehicle) notFound();

  const vehicleDue = due?.filter((d) => d.service.vehicle_id === vehicle.id);
  const recent = readings?.slice(0, 3) ?? [];
  const older = readings?.slice(3) ?? [];

  const readingList = (items: typeof recent) => (
    <ul className="flex flex-col divide-y rounded-lg border">
      {items.map((r) => (
        <li
          key={r.id}
          className="flex items-center justify-between gap-2 py-1 pr-1 pl-3"
        >
          <span>
            {formatKm(r.km)}
            <span className="text-muted-foreground">
              {" "}
              · {formatDate(r.read_on)}
            </span>
          </span>
          <DeleteReadingButton
            action={deleteReading.bind(null, vehicle.id, r.id)}
            label={`${formatKm(r.km)} del ${formatDate(r.read_on)}`}
          />
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <div className="flex flex-col gap-2">
        <span className="self-start rounded-md border-2 border-foreground bg-card px-3 py-1 font-mono text-2xl font-bold tracking-widest">
          {vehicle.plate}
        </span>
        <p className="text-muted-foreground">
          {vehicle.brand} {vehicle.model}
          {vehicle.year ? ` ${vehicle.year}` : ""}
        </p>
        {readings === null ? (
          <p className="text-destructive">No se pudo cargar el kilometraje.</p>
        ) : current ? (
          <p>
            <span className="text-3xl font-semibold">
              {formatKm(current.km)}
            </span>
            <span className="text-muted-foreground">
              {" "}
              · {formatDate(current.read_on)}
            </span>
          </p>
        ) : (
          <p className="text-muted-foreground">Sin kilometraje registrado.</p>
        )}
      </div>
      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Servicios pendientes</h2>
        {!vehicleDue ? (
          <p className="text-destructive">No se pudieron cargar los avisos.</p>
        ) : vehicleDue.length === 0 ? (
          <p className="text-muted-foreground">Sin servicios pendientes.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {vehicleDue.map(({ service, status }) => (
              <li
                key={service.service_type_id}
                className={`rounded-lg border p-3 ${STATUS_CARD[status]}`}
              >
                <p className="font-medium">{service.service_type_name}</p>
                <p className="text-muted-foreground">
                  {detail(service, status)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
      <div className="flex flex-col gap-2">
        <Button asChild className="w-full">
          <Link href={`/autos/${vehicle.id}/mantenimiento/nuevo`}>
            <Plus />
            Nuevo mantenimiento
          </Link>
        </Button>
        <details className="group">
          <summary className="flex h-11 cursor-pointer list-none items-center justify-center gap-1.5 rounded-md border bg-background text-sm font-medium [&::-webkit-details-marker]:hidden">
            <Gauge className="size-4" />
            Registrar km
          </summary>
          <div className="pt-3">
            <MileageForm
              action={addReading.bind(null, vehicle.id)}
              today={today()}
            />
          </div>
        </details>
      </div>
      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Mantenimientos</h2>
        {records === null ? (
          <p className="text-destructive">No se pudo cargar el historial.</p>
        ) : records.length === 0 ? (
          <p className="text-muted-foreground">
            Sin mantenimientos registrados.
          </p>
        ) : (
          <ul className="flex flex-col divide-y rounded-lg border">
            {records.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/autos/${vehicle.id}/mantenimiento/${r.id}/editar`}
                  className="flex flex-col gap-1 px-3 py-2 hover:bg-muted/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium">{r.service_types.name}</span>
                    {r.cost !== null && <span>{formatCost(r.cost)}</span>}
                  </div>
                  <p className="text-muted-foreground">
                    {formatDate(r.done_on)} · {formatKm(r.km)}
                  </p>
                  {r.description && <p className="text-sm">{r.description}</p>}
                  {r.observation && (
                    <p className="text-sm text-muted-foreground">
                      {r.observation}
                    </p>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
      {recent.length > 0 && (
        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold">Lecturas de km</h2>
          {readingList(recent)}
          {older.length > 0 && (
            <details className="flex flex-col gap-2">
              <summary className="cursor-pointer list-none text-sm font-medium text-muted-foreground underline [&::-webkit-details-marker]:hidden">
                Ver todas ({readings?.length})
              </summary>
              <div className="pt-2">{readingList(older)}</div>
            </details>
          )}
        </section>
      )}
      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Contacto del dueño</h2>
        {vehicle.owner_name || vehicle.owner_phone ? (
          <>
            {vehicle.owner_name && <p>{vehicle.owner_name}</p>}
            {vehicle.owner_phone && (
              <>
                <p>{vehicle.owner_phone}</p>
                <div className="grid grid-cols-2 gap-2">
                  <Button asChild variant="outline">
                    <a
                      href={`tel:${vehicle.owner_phone.replace(/[^\d+]/g, "")}`}
                    >
                      <Phone />
                      Llamar
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a
                      href={whatsappUrl(vehicle.owner_phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle />
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </>
            )}
          </>
        ) : (
          <p className="text-muted-foreground">Sin contacto registrado.</p>
        )}
      </section>
      <div className="grid grid-cols-2 gap-2">
        <Button asChild variant="outline">
          <Link href={`/autos/${vehicle.id}/intervalos`}>
            <CalendarClock />
            Intervalos
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={`/autos/${vehicle.id}/editar`}>
            <Pencil />
            Editar auto
          </Link>
        </Button>
      </div>
    </>
  );
}

export default function VehiclePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 py-8">
      <Button asChild variant="ghost" className="self-start">
        <Link href="/">
          <ArrowLeft />
          Autos
        </Link>
      </Button>
      <Suspense fallback={<p className="text-muted-foreground">Cargando…</p>}>
        <Body params={params} />
      </Suspense>
    </main>
  );
}
