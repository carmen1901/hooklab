import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const sans = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-sans" });

const title = "HookLab — Des accroches TikTok qui arrêtent le scroll";
const description = "10 accroches TikTok en un clic, adaptées à ton commerce. Une idée de vidéo chaque semaine.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title, description,
  openGraph: { title, description, type: "website", locale: "fr_FR", siteName: "HookLab" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={sans.variable}>
      <body className="min-h-screen flex flex-col">
        <noscript><style>{".reveal{opacity:1!important;transform:none!important}"}</style></noscript>
        <header className="mx-auto w-full max-w-5xl flex items-center justify-between px-5 py-5">
          <Link href="/" className="text-xl font-extrabold tracking-tight">HookLab</Link>
          <nav className="flex items-center gap-5 text-sm font-semibold">
            <Link href="/connexion" className="hover:underline">Connexion</Link>
            <Link href="/inscription" className="rounded-full bg-ink px-4 py-2 text-paper hover:bg-pink hover:text-ink transition-colors">Liste d’attente</Link>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="mx-auto w-full max-w-5xl px-5 py-8 text-sm text-ink/70 flex justify-between">
          <span>© {new Date().getFullYear()} HookLab</span>
          <Link href="/mentions-legales" className="hover:underline">Mentions légales</Link>
        </footer>
      </body>
    </html>
  );
}
