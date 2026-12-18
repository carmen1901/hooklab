import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email } = (await req.json().catch(() => ({}))) as { email?: string };
  const clean = (email ?? "").trim().toLowerCase();

  if (!clean || clean.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
    return NextResponse.json({ error: "Adresse e-mail invalide." }, { status: 400 });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    return NextResponse.json({ error: "Service indisponible pour le moment." }, { status: 500 });
  }

  const res = await fetch(`${url}/rest/v1/waitlist?on_conflict=email`, {
    method: "POST",
    headers: {
      apikey: key,
      "Content-Type": "application/json",
      Prefer: "resolution=ignore-duplicates,return=minimal",
    },
    body: JSON.stringify({ email: clean }),
  });

  if (!res.ok) {
    console.error("[waitlist] Supabase error", res.status, await res.text());
    return NextResponse.json({ error: "Une erreur est survenue, réessaie dans un instant." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
