// src/app/sitemap.ts
import { MetadataRoute } from "next";
import { getAllPosts, getLatestPublishedAt } from "@/lib/blog";
import { getPathname } from "@/i18n/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://agenditapp.com";

  // Keep the blog index "fresh" automatically: use the latest post date.
  const blogIndexLastModified = getLatestPublishedAt() ?? "2026-06-10";
  const enBlogIndexLastModified = getLatestPublishedAt("en") ?? blogIndexLastModified;

  // Artículos traducidos (src/content/blog/en/) — solo los que existen.
  const enBlogPath = getPathname({ locale: "en", href: "/blog" });
  const enPosts = getAllPosts("en");
  const enSlugByOriginal = new Map(
    enPosts.filter((p) => p.translationOf).map((p) => [p.translationOf!, p.slug])
  );

  // hreflang (es / en / x-default) en el sitemap para los artículos que
  // existen en ambos idiomas, igual que en el <head> de cada artículo.
  const postAlternates = (esSlug: string) => {
    const enSlug = enSlugByOriginal.get(esSlug);
    if (!enSlug) return undefined;
    return {
      languages: {
        es: `${base}/blog/${esSlug}`,
        en: `${base}${enBlogPath}/${enSlug}`,
        "x-default": `${base}/blog/${esSlug}`,
      },
    };
  };

  const blogPosts = getAllPosts().map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: post.updatedAt ?? post.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    alternates: postAlternates(post.slug),
  }));

  const enBlogPosts = enPosts.map((post) => ({
    url: `${base}${enBlogPath}/${post.slug}`,
    lastModified: post.updatedAt ?? post.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
    alternates: post.translationOf ? postAlternates(post.translationOf) : undefined,
  }));
  return [
    {
      url: `${base}`,
      lastModified: "2026-12-11",
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${base}/funcionalidades`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/precios`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/sectores`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/sectores/salones-belleza`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sectores/barberias`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sectores/spas`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sectores/consultorios`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sectores/abogados`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sectores/odontologia`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sectores/psicologia`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sectores/nutricion`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sectores/veterinarias`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sectores/estetica-medica`,
      lastModified: "2026-05-01",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sectores/fotografia`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sectores/gimnasios`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sectores/lash-brow`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sectores/musica`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sectores/danza-yoga`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/sectores/tutorias`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/nosotros`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/terminos`,
      lastModified: "2026-12-11",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/privacidad`,
      lastModified: "2026-12-11",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/reembolsos`,
      lastModified: "2026-12-11",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/seguridad`,
      lastModified: "2026-09-07",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/blog`,
      lastModified: blogIndexLastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    // Comparativas vs competidores — alta prioridad, páginas transaccionales de fondo de embudo
    {
      url: `${base}/vs/fresha`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/vs/agendapro`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/vs/booksy`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/vs/weibook`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/vs/reservo`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/vs/treatwell`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // Landings por país
    {
      url: `${base}/mx`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/cl`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/ar`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/es`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/cr`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/ec`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/pe`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/estados-unidos`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    // Versión en inglés — solo las páginas que ya tienen contenido traducido
    // (ver `pathnames` en src/i18n/routing.ts). El resto de rutas todavía
    // no tiene versión en inglés y no debe listarse aquí.
    {
      url: `${base}${getPathname({ locale: "en", href: "/" })}`,
      lastModified: "2026-12-11",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}${getPathname({ locale: "en", href: "/precios" })}`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}${getPathname({ locale: "en", href: "/funcionalidades" })}`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}${getPathname({ locale: "en", href: "/terminos" })}`,
      lastModified: "2026-12-11",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}${getPathname({ locale: "en", href: "/privacidad" })}`,
      lastModified: "2026-12-11",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}${getPathname({ locale: "en", href: "/reembolsos" })}`,
      lastModified: "2026-12-11",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}${getPathname({ locale: "en", href: "/sectores" })}`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}${enBlogPath}`,
      lastModified: enBlogIndexLastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...blogPosts,
    ...enBlogPosts,
  ];
}
