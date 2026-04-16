"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { McwBlogPost } from "@/lib/mobile-carwash/blog-posts";
import { mcwEase, McwImageReveal } from "@/components/mobile-carwash/McwMotion";

export function McwBlogPostCard({
  post,
  index,
}: {
  post: McwBlogPost;
  index: number;
}) {
  const href = `/mobile-carwash/blog/${post.slug}`;
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.62, delay: Math.min(index * 0.1, 0.35), ease: mcwEase }}
      className="group overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40 shadow-lg shadow-black/25 backdrop-blur-sm transition hover:border-[#466ea9]/35"
    >
      <Link href={href} className="block">
        <McwImageReveal
          className="relative aspect-[16/9] w-full sm:aspect-[2/1]"
          zoom={1.09}
          delay={index * 0.04}
        >
          <Image
            src={post.cover.src}
            alt={post.cover.alt}
            fill
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
            aria-hidden
          />
        </McwImageReveal>
        <div className="p-6">
          <p className="text-xs uppercase tracking-wide text-zinc-500">
            {new Date(post.date).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}{" "}
            · {post.readMinutes} min
          </p>
          <h2 className="mt-2 text-xl font-semibold text-white transition group-hover:text-[#8eb4e8]">
            {post.title}
          </h2>
          <p className="mt-2 line-clamp-2 text-sm text-zinc-400">{post.excerpt}</p>
          <span className="mt-4 inline-flex text-sm font-medium text-[#6b8cc4] transition group-hover:text-[#9ec0f0]">
            Lire l’article →
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
