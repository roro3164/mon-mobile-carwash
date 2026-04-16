import Link from "next/link";
import { McwBlogPostCard } from "@/components/mobile-carwash/McwBlogPostCard";
import { McwInnerHero } from "@/components/mobile-carwash/McwInnerHero";
import { McwSection } from "@/components/mobile-carwash/McwMotion";
import { MCW_BLOG_POSTS } from "@/lib/mobile-carwash/blog-posts";
import { MCW_IMAGES } from "@/lib/mobile-carwash/stock-images";

export const metadata = {
  title: "Blog — Conseils entretien auto | Mobile CarWash",
  description:
    "Articles sur le nettoyage intérieur, les optiques et l’entretien véhicule dans le Var.",
};

export default function MobileCarWashBlogIndexPage() {
  const hero = MCW_IMAGES.innerPages.blogIndex;

  return (
    <div>
      <McwInnerHero
        src={hero.src}
        alt={hero.alt}
        title="Blog"
        description="Conseils pratiques pour entretenir votre véhicule et l’habitacle — lavage auto, optiques, textiles dans le Var."
        breadcrumbs={[
          { href: "/mobile-carwash", label: "Accueil" },
          { href: "/mobile-carwash/blog", label: "Blog" },
        ]}
      />

      <McwSection motion="zoom" className="border-b border-white/10 py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2 md:gap-10">
            {MCW_BLOG_POSTS.map((post, i) => (
              <McwBlogPostCard key={post.slug} post={post} index={i} />
            ))}
          </div>

          <p className="mt-14 text-center text-sm text-zinc-500">
            <Link
              href="/mobile-carwash"
              className="text-[#6b8cc4] transition hover:text-[#8eb4e8]"
            >
              ← Accueil Mobile CarWash
            </Link>
          </p>
        </div>
      </McwSection>
    </div>
  );
}
