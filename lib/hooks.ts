export type Commerce = { id: string; label: string; metier: string; shop: string; prod: string };

export const COMMERCES: Commerce[] = [
  { id: "boulangerie", label: "Boulangerie", metier: "boulangers", shop: "la boulangerie", prod: "le pain au levain" },
  { id: "coiffeur", label: "Coiffeur", metier: "coiffeurs", shop: "le salon", prod: "une coupe dégradée" },
  { id: "restaurant", label: "Restaurant", metier: "restaurateurs", shop: "le restaurant", prod: "le plat du jour" },
  { id: "fleuriste", label: "Fleuriste", metier: "fleuristes", shop: "la boutique", prod: "un bouquet de saison" },
  { id: "vetements", label: "Boutique de vêtements", metier: "gérants de boutique", shop: "la boutique", prod: "une tenue de saison" },
  { id: "sport", label: "Salle de sport", metier: "coachs sportifs", shop: "la salle", prod: "une séance d’essai" },
];

const TEMPLATES: ((c: Commerce) => string)[] = [
  (c) => `Personne ne te dit ça sur ${c.prod}.`,
  () => `Si tu habites près de chez nous, arrête de scroller.`,
  (c) => `3 erreurs que font presque tous les ${c.metier} (la 3e va te surprendre).`,
  (c) => `Ce que je fais chaque matin avant d’ouvrir ${c.shop}.`,
  () => `Voilà pourquoi nos clients reviennent chaque semaine.`,
  (c) => `POV : tu découvres ${c.prod} pour la première fois.`,
  () => `Dans les coulisses : une journée complète en 20 secondes.`,
  (c) => `Pourquoi ${c.prod} coûte ce prix, expliqué en 15 secondes.`,
  (c) => `Je te montre ${c.prod} comme tu ne l’as jamais vu.`,
  (c) => `Les ${c.metier} détestent que je dise ça.`,
];

export function generateHooks(c: Commerce, seed: number): string[] {
  const offset = seed % TEMPLATES.length;
  return TEMPLATES.map((_, i) => TEMPLATES[(i + offset) % TEMPLATES.length](c));
}
