import { MCW_IMAGES } from "@/lib/mobile-carwash/stock-images";

export type McwBlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  readMinutes: number;
  /** Couverture liste + en-tête article */
  cover: { src: string; alt: string };
  paragraphs: string[];
};

/** Articles publiés — possibles ajouts ou mises à jour ultérieures. */
export const MCW_BLOG_POSTS: McwBlogPost[] = [
  {
    slug: "nettoyage-interieur-var-pourquoi",
    title: "Pourquoi faire nettoyer l’intérieur de sa voiture dans le Var ?",
    date: "2026-04-01",
    excerpt:
      "Sel, poussière, pollen : l’habitacle encrasse vite. Voici ce qu’un pro peut apporter chez vous.",
    readMinutes: 4,
    cover: {
      src: MCW_IMAGES.prestations.interieur.src,
      alt: "Habitacle véhicule soigné",
    },
    paragraphs: [
      "Entre le littoral et les routes du Var, l’intérieur d’un véhicule subit sable, humidité et UV. Un nettoyage régulier préserve les sièges, les moquettes et la revente du véhicule.",
      "Un service à domicile évite de perdre du temps : vous gardez votre emploi du jour pendant qu’un technicien traite l’habitacle avec des produits adaptés aux matériaux (tissu, cuir, alcantara).",
      "Pour les professionnels (concessions, flottes), un intérieur présentable renforce l’image de marque et facilite les essais clients.",
    ],
  },
  {
    slug: "optiques-jaunes-visibilite",
    title: "Phares jaunis : visibilité et sécurité",
    date: "2026-04-10",
    excerpt:
      "Les optiques ternies réduisent le champ visuel la nuit. La rénovation peut être proposée en complément d’un lavage.",
    readMinutes: 3,
    cover: {
      src: MCW_IMAGES.prestations.optiques.src,
      alt: "Phare et visibilité",
    },
    paragraphs: [
      "Le vieillissement du polycarbonate et les micro-rayures diffusent la lumière : vous voyez moins bien, et les autres usagers vous voient moins.",
      "Une rénovation d’optiques, lorsqu’elle est bien réalisée, améliore l’esthétique du véhicule et la diffusion du faisceau. C’est souvent proposé en option avec un nettoyage intérieur ou extérieur.",
      "Pensez à vérifier aussi le réglage des phares après une intervention, surtout si vous roulez souvent de nuit sur les routes du littoral.",
    ],
  },
];

export function getBlogPostBySlug(slug: string): McwBlogPost | undefined {
  return MCW_BLOG_POSTS.find((p) => p.slug === slug);
}
