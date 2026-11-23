import { createClient } from "@/lib/supabase/server";

export async function AccountInfo() {
  const supabase = await createClient();
  const [{ data: claimsData }, { data: workshopData }] = await Promise.all([
    supabase.auth.getClaims(),
    supabase.from("workshops").select("name").maybeSingle(),
  ]);

  const email = claimsData?.claims.email;
  if (typeof email !== "string") return null;

  return (
    <p className="truncate text-sm text-muted-foreground">
      {email} · {workshopData?.name ?? "Sin taller"}
    </p>
  );
}
