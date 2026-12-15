import Link from "next/link";
import Generator from "@/components/Generator";
import Reveal from "@/components/Reveal";

const features = [
  { t: "10 accroches en un clic", d: "Choisis ton commerce, clique, copie. Fini la page blanche avant de filmer." },
  { t: "Adaptées à ton commerce", d: "Boulangerie, salon, restaurant, boutique : les accroches parlent de ton quotidien et des gens de ton quartier." },
  { t: "Une idée de vidéo chaque semaine", d: "Le lundi, tu sais déjà quoi filmer, sans y passer ta soirée." },
];

export default function Home() {
  return (
    <>
      <div className="relative overflow-hidden">
        <div aria-hidden className="hero-bg absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: "url(/hero.svg)" }} />
        <section className="mx-auto grid max-w-5xl gap-10 px-5 pb-16 pt-6 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div className="hero-in">
            <h1 className="text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-7xl">Des accroches TikTok qui arrêtent le scroll.</h1>
            <p className="mt-6 max-w-md text-lg text-ink/80">
              Tu postes sur TikTok pour ton commerce, mais tes vidéos passent inaperçues ? HookLab te donne 10 accroches prêtes à tourner, adaptées à ce que tu vends.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/inscription" className="lift rounded-full bg-pink px-6 py-3 font-extrabold text-ink">Rejoindre la liste d’attente</Link>
              <Link href="#essai" className="lift rounded-full border-2 border-ink px-6 py-3 font-bold">Tester maintenant</Link>
            </div>
          </div>
          <div id="essai" className="hero-in scroll-mt-6" style={{ animationDelay: ".15s" }}><Generator /></div>
        </section>
      </div>

      <div className="mx-auto max-w-5xl px-5 pb-16">
        <section className="mt-10 grid gap-5 sm:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.t} delay={i * 120}>
              <div className="lift h-full rounded-2xl border-2 border-ink bg-white/60 p-6">
                <h2 className="text-xl font-extrabold">{f.t}</h2>
                <p className="mt-2 text-ink/80">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </section>

        <Reveal className="mt-20">
          <section className="rounded-3xl bg-sun p-8 sm:p-12">
            <h2 className="max-w-xl text-3xl font-extrabold sm:text-4xl">Un abonnement mensuel, sans engagement.</h2>
            <p className="mt-3 max-w-lg text-ink/80">La première version arrive. Inscris-toi pour être prévenu en premier.</p>
            <Link href="/inscription" className="lift mt-6 inline-block rounded-full bg-ink px-6 py-3 font-extrabold text-paper">Me prévenir au lancement</Link>
          </section>
        </Reveal>
      </div>
    </>
  );
}
