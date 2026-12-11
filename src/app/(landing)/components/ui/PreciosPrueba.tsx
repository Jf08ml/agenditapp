import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { CLIENTES, logoDe } from "../clientes";
import HandUnderline from "./HandUnderline";

// Prueba social para /precios: logos de clientes reales con plan de pago y
// testimonios ya publicados en la home (CasosDeExito.items).
// El orden de CASOS sigue el de CasosDeExito.items en los mensajes.
const CASOS = ["Estudio Rosa Jardín", "Galaxia Glamour", "Espacio Mosaico", "Oriana Centro de Estética", "Sináptica"];
// Solo testimonios verificados en la encuesta de impacto (Oriana y Sináptica).
const DESTACADOS = [3, 4];
const LOGOS = CLIENTES.filter((c) => c.logo).slice(0, 14);

const SERIF = {
  fontFamily: "var(--font-instrument-serif), Georgia, serif",
  fontStyle: "italic" as const,
  fontWeight: 400,
};

type Caso = { author: string; role: string; quote: string; stat: string; statLabel: string };

export default async function PreciosPrueba({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "PreciosPage" });
  const tc = await getTranslations({ locale, namespace: "CasosDeExito" });
  const casos = tc.raw("items") as Caso[];

  return (
    <section className="py-14 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-heading">
            {t("proof.heading")} <HandUnderline style={SERIF}>{t("proof.highlight")}</HandUnderline>
          </h2>
          <p className="mt-3 text-body leading-relaxed">{t("proof.description")}</p>
        </div>

        <ul className="flex flex-wrap justify-center gap-3 mb-10" aria-label="Clientes">
          {LOGOS.map((c) => (
            <li key={c.nombre}>
              <Image
                src={c.logo!}
                alt={c.nombre}
                title={c.nombre}
                width={44}
                height={44}
                className="w-11 h-11 rounded-full object-contain p-0.5 ring-1 ring-[#0F172A]/8 bg-white"
              />
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {DESTACADOS.map((i) => {
            const caso = casos[i];
            const logo = logoDe(CASOS[i]);
            return (
              <figure
                key={CASOS[i]}
                className="flex flex-col bg-bg-card border border-brand/10 rounded-[18px] p-6 m-0"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <p className="text-2xl font-bold text-brand leading-none">
                  {caso.stat} <span className="text-xs font-semibold text-muted">{caso.statLabel}</span>
                </p>
                <blockquote className="flex-1 m-0 mt-4 text-[15.5px] text-body leading-relaxed" style={SERIF}>
                  &ldquo;{caso.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 pt-4 border-t border-brand/10 flex items-center gap-3">
                  {logo && (
                    <Image
                      src={logo}
                      alt=""
                      width={36}
                      height={36}
                      className="w-9 h-9 rounded-full object-contain p-0.5 ring-1 ring-[#0F172A]/8 bg-white"
                    />
                  )}
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-heading">{CASOS[i]}</span>
                    <span className="block text-xs text-muted">{caso.role}</span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <p className="text-center mt-6">
          <Link href={{ pathname: "/", hash: "casos-de-exito" }} className="text-sm font-medium text-brand hover:underline underline-offset-4">
            {t("proof.more")} →
          </Link>
        </p>
      </div>
    </section>
  );
}
