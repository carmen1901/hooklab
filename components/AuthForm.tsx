"use client";
import { useState } from "react";

export default function AuthForm({ title, cta, endpoint, done }: { title: string; cta: string; endpoint: string; done: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") || "");
    setStatus("loading");
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Une erreur est survenue.");
      setStatus("ok");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
      setStatus("error");
    }
  }

  return (
    <div className="mx-auto max-w-md px-5 py-16">
      <h1 className="text-4xl font-extrabold tracking-tight">{title}</h1>
      {status === "ok" ? (
        <p className="mt-6 rounded-xl bg-sun p-4 font-semibold" role="status">{done}</p>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold">Adresse e-mail</label>
            <input id="email" name="email" type="email" required autoComplete="email" className="mt-1 w-full rounded-xl border-2 border-ink bg-white px-4 py-3" />
          </div>
          <button disabled={status === "loading"} className="w-full rounded-full bg-pink px-6 py-3 font-extrabold text-ink hover:bg-ink hover:text-paper disabled:opacity-60 transition-colors">
            {status === "loading" ? "Envoi…" : cta}
          </button>
          {status === "error" && <p className="text-sm font-semibold text-red-700" role="alert">{error}</p>}
        </form>
      )}
    </div>
  );
}
