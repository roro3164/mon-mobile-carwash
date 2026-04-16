import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { MCW_BLOG_POSTS } from "@/lib/mobile-carwash/blog-posts";
import { MCW_SERVICE_SLUGS, getAllServiceCityParams } from "@/lib/mobile-carwash/services";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const envOrigin = process.env.NEXT_PUBLIC_SITE_URL;
  let origin =
    envOrigin && envOrigin.startsWith("http")
      ? envOrigin.replace(/\/$/, "")
      : "https://example.com";
  try {
    const headersList = await headers();
    const host = headersList.get("host") || "";
    const proto = headersList.get("x-forwarded-proto") || "https";
    if (host) origin = `${proto}://${host}`;
  } catch {
    /* build statique */
  }

  const base = origin.replace(/\/$/, "");
  const now = new Date();
  const mcwPrefix = `${base}/mobile-carwash`;

  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: mcwPrefix, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    {
      url: `${mcwPrefix}/reservation`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.82,
    },
    {
      url: `${mcwPrefix}/services`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...MCW_SERVICE_SLUGS.map((serviceSlug) => ({
      url: `${mcwPrefix}/services/${serviceSlug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.77,
    })),
    ...getAllServiceCityParams().map(({ serviceSlug, citySlug }) => ({
      url: `${mcwPrefix}/services/${serviceSlug}/${citySlug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.72,
    })),
    {
      url: `${mcwPrefix}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.68,
    },
    ...MCW_BLOG_POSTS.map((p) => ({
      url: `${mcwPrefix}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.62,
    })),
    {
      url: `${mcwPrefix}/faq`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${mcwPrefix}/mentions-legales`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.35,
    },
    {
      url: `${mcwPrefix}/confidentialite`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.35,
    },
  ];
}
