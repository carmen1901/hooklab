export const metadata = { title: "Mentions légales — HookLab" };
export default function Page() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16 space-y-4">
      <h1 className="text-4xl font-extrabold tracking-tight">Mentions légales</h1>
      <p><strong>Éditeur :</strong> [Nom ou raison sociale], [forme juridique], [adresse], [SIRET].</p>
      <p><strong>Contact :</strong> [adresse e-mail]</p>
      <p><strong>Hébergeur :</strong> [nom de l’hébergeur, adresse]</p>
      <p><strong>Données personnelles :</strong> l’adresse e-mail saisie sur la liste d’attente sert uniquement à te prévenir du lancement. Tu peux demander sa suppression à tout moment à l’adresse de contact ci-dessus.</p>
    </div>
  );
}
