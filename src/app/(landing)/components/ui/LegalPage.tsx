import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import PageHeader from "./PageHeader";
import PageFooter from "./PageFooter";
import { withEnglish } from "@/lib/hreflang";
import { getPathname } from "@/i18n/navigation";
import { ogLocale, ogAlternateLocale, type Locale } from "@/i18n/routing";

// Páginas legales (términos, privacidad, reembolsos) en los dos idiomas.
// El contenido vive en src/messages/{locale}/<Namespace>.json con esta forma:
//
//   "sections": [
//     { "id": "pagos", "title": "...", "content": ["párrafo", ["ítem", "ítem"], "párrafo"] }
//   ]
//
// Un string es un párrafo y un array es una lista con viñetas. Dentro del texto
// se admiten estas etiquetas: <b>, <email>correo</email> y los enlaces internos
// <terms>, <privacy>, <refunds>, <pricing> (traducidos) y <security> (/seguridad,
// solo en español).

export type LegalHref = "/terminos" | "/privacidad" | "/reembolsos";
type LegalNamespace = "Terminos" | "Privacidad" | "Reembolsos";

type Block = string | string[];
type Section = { id: string; title: string; content: Block[] };

const linkClass = "text-brand underline decoration-brand/30 hover:decoration-brand transition-colors";

const INTL_LINKS = {
  terms: "/terminos",
  privacy: "/privacidad",
  refunds: "/reembolsos",
  pricing: "/precios",
} as const;

function renderInline(text: string, locale: Locale): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /<(\w+)>(.*?)<\/\1>/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [, tag, inner] = m;
    const key = `${tag}-${i++}`;
    if (tag === "b") {
      out.push(<strong key={key} className="font-semibold text-heading">{inner}</strong>);
    } else if (tag === "email") {
      out.push(<a key={key} href={`mailto:${inner}`} className={linkClass}>{inner}</a>);
    } else if (tag === "security") {
      out.push(<Link key={key} href="/seguridad" className={linkClass}>{inner}</Link>);
    } else if (tag in INTL_LINKS) {
      const href = getPathname({ locale, href: INTL_LINKS[tag as keyof typeof INTL_LINKS] });
      out.push(<Link key={key} href={href} className={linkClass}>{inner}</Link>);
    } else {
      out.push(inner);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export async function legalMetadata(
  locale: Locale,
  namespace: LegalNamespace,
  href: LegalHref,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });
  const canonical = `https://agenditapp.com${getPathname({ locale, href })}`;

  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: {
      canonical,
      languages: withEnglish(getPathname({ locale: "en", href })),
    },
    openGraph: {
      title: t("meta.title"),
      description: t("meta.description"),
      url: canonical,
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocale(locale),
    },
    robots: { index: true, follow: true },
  };
}

export default async function LegalPage({
  locale,
  namespace,
}: {
  locale: Locale;
  namespace: LegalNamespace;
}) {
  const t = await getTranslations({ locale, namespace });
  const common = await getTranslations({ locale, namespace: "Legal" });
  const sections = t.raw("sections") as Section[];

  return (
    <>
      <PageHeader />
      <main className="min-h-screen pt-28 pb-16">
        <div className="max-w-3xl mx-auto px-6 py-12">
          {/* Header */}
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/8 border border-brand/20 text-brand text-[11px] font-semibold tracking-wider uppercase mb-4">
              {common("badge")}
            </span>
            <h1 className="text-3xl sm:text-4xl font-semibold text-heading mb-3">{t("title")}</h1>
            <p className="text-sm text-muted mb-4">{common("lastUpdated", { date: t("lastUpdated") })}</p>
            <p className="text-body leading-relaxed">{renderInline(t("intro"), locale)}</p>
          </div>

          {/* Índice */}
          <nav
            aria-label={common("tocLabel")}
            className="mb-8 rounded-[14px] border border-brand/10 bg-bg-card p-5 sm:p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
              {common("tocLabel")}
            </p>
            <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-body hover:text-brand transition-colors">
                    <span className="text-muted tabular-nums mr-1.5">{i + 1}.</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Contenido */}
          <div
            className="bg-bg-card border border-brand/10 rounded-[20px] p-6 sm:p-8 space-y-8"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="flex gap-4 scroll-mt-28">
                <div
                  className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-brand"
                  style={{ background: "color-mix(in srgb, var(--brand) 10%, transparent)" }}
                >
                  {i + 1}
                </div>
                <div className="min-w-0 space-y-2.5">
                  <h2 className="text-base font-semibold text-heading pt-1">{s.title}</h2>
                  {s.content.map((block, j) =>
                    Array.isArray(block) ? (
                      <ul key={j} className="list-disc pl-5 space-y-1.5 text-sm text-body leading-relaxed marker:text-brand/60">
                        {block.map((item, k) => (
                          <li key={k}>{renderInline(item, locale)}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={j} className="text-sm text-body leading-relaxed">
                        {renderInline(block, locale)}
                      </p>
                    ),
                  )}
                </div>
              </section>
            ))}
          </div>

          <p className="mt-8 text-xs text-muted leading-relaxed">
            {renderInline(common("footnote"), locale)}
          </p>
        </div>
      </main>
      <PageFooter />
    </>
  );
}
