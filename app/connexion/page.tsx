import Link from "next/link";
export const metadata = { title: "Connexion — HookLab" };
export default function Page() {
  return (
    <div className="mx-auto max-w-md px-5 py-16">
      <h1 className="text-4xl font-extrabold tracking-tight">Connexion</h1>
      <p className="mt-4 text-ink/80">Les comptes ouvrent avec la première version. En attendant, inscris-toi sur la liste d’attente.</p>
      <Link href="/inscription" className="mt-6 inline-block rounded-full bg-pink px-6 py-3 font-extrabold text-ink hover:bg-ink hover:text-paper transition-colors">Rejoindre la liste d’attente</Link>
    </div>
  );
}
