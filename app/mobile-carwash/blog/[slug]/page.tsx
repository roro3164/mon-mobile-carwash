import Link from "next/link";
import { notFound } from "next/navigation";
import { McwArticleBody } from "@/components/mobile-carwash/McwArticleBody";
import { McwGradientCta } from "@/components/mobile-carwash/McwGradientCta";
import { McwInnerHero } from "@/components/mobile-carwash/McwInnerHero";
import { McwSection } from "@/components/mobile-carwash/McwMotion";
import {
  MCW_BLOG_POSTS,
  getBlogPostBySlug,
} from "@/lib/mobile-carwash/blog-posts";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return MCW_BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article — Mobile CarWash" };
  return {
    title: `${post.title} | Mobile CarWash`,
    description: post.excerpt,
  };
}

export default async function MobileCarWashBlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article>
      <McwInnerHero
        src={post.cover.src}
        alt={post.cover.alt}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { href: "/mobile-carwash", label: "Accueil" },
          { href: "/mobile-carwash/blog", label: "Blog" },
        ]}
      />

      <McwSection motion="slideLeft" className="py-12 md:py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <p className="text-sm text-zinc-500">
            {new Date(post.date).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}{" "}
            · {post.readMinutes} min de lecture
          </p>

          <McwArticleBody
            paragraphs={post.paragraphs}
            className="mt-10 space-y-6 text-base leading-relaxed text-zinc-300"
          />

          <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/mobile-carwash/blog"
              className="text-sm text-[#6b8cc4] transition hover:text-[#8eb4e8]"
            >
              ← Tous les articles
            </Link>
            <McwGradientCta
              text="Réserver une prestation"
              linkUrl="/mobile-carwash/reservation"
              openInNewTab={false}
              shape="pill"
              size="sm"
              className="justify-center sm:min-w-[220px]"
            />
          </div>
        </div>
      </McwSection>
    </article>
  );
}
