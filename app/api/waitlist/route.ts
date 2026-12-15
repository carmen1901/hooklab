import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email } = (await req.json().catch(() => ({}))) as { email?: string };
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Adresse e-mail invalide." }, { status: 400 });
  }
  // TODO : enregistrer l'e-mail (Supabase, Resend, Airtable…). Pour l'instant, simple log serveur.
  console.log("[waitlist]", email);
  return NextResponse.json({ ok: true });
}
