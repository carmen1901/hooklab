"use client";
import { useState } from "react";
import { COMMERCES, generateHooks } from "@/lib/hooks";

export default function Generator() {
  const [commerceId, setCommerceId] = useState(COMMERCES[0].id);
  const [seed, setSeed] = useState(0);
  const [copied, setCopied] = useState<number | null>(null);
  const commerce = COMMERCES.find((c) => c.id === commerceId)!;
  const hooks = generateHooks(commerce, seed);

  async function copy(text: string, i: number) {
    try { await navigator.clipboard.writeText(text); setCopied(i); setTimeout(() => setCopied(null), 1500); } catch {}
  }

  return (
    <div className="rounded-3xl bg-ink p-5 sm:p-7 text-paper shadow-[8px_8px_0_#FF3D81]">
      <label htmlFor="commerce" className="block text-sm font-semibold text-paper/80">Ton commerce</label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <select
          id="commerce" value={commerceId}
          onChange={(e) => { setCommerceId(e.target.value); setSeed(0); }}
          className="flex-1 rounded-xl bg-paper px-4 py-3 text-ink font-semibold"
        >
          {COMMERCES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <button onClick={() => setSeed((s) => s + 1)} className="rounded-xl bg-sun px-5 py-3 font-extrabold text-ink hover:bg-pink hover:text-ink transition-colors">
          Générer 10 accroches
        </button>
      </div>
      <ol key={`${commerceId}-${seed}`} className="mt-5 space-y-2">
        {hooks.map((h, i) => (
          <li key={i} className="pop flex items-start justify-between gap-3 rounded-xl bg-paper/10 px-4 py-3" style={{ animationDelay: `${i * 25}ms` }}>
            <span className="text-[15px] leading-snug">{h}</span>
            <button onClick={() => copy(h, i)} className="shrink-0 rounded-lg border border-paper/30 px-2.5 py-1 text-xs font-semibold hover:bg-paper hover:text-ink" aria-label={`Copier l’accroche ${i + 1}`}>
              {copied === i ? "Copié" : "Copier"}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
