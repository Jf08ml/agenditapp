"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, easeOut, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { logoDe } from "../components/clientes";

const cardIn: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
};

// Respuestas reales a la encuesta de impacto de la app (diciembre 2026), de
// negocios con plan de pago que dieron permiso para aparecer. Se muestran tal
// como las dieron, también las neutras. El lugar y el comentario vienen de las
// traducciones (CasosDeExito.survey.items), combinados por índice.
type Respuesta = {
  nombre: string;
  before: string;
  noShows: "mucho_menos" | "algo_menos" | "igual";
  improved: string[];
};

const RESPUESTAS: Respuesta[] = [
  { nombre: "Vivi Barrantes Studio", before: "whatsapp", noShows: "mucho_menos", improved: ["mas_citas", "mejor_organizacion", "menos_ausencias", "ahorro_tiempo", "clientes_reservan_solos", "imagen_profesional"] },
  { nombre: "Sermed Empresarial del Norte", before: "otra_app", noShows: "mucho_menos", improved: ["menos_ausencias", "ahorro_tiempo", "mejor_organizacion", "imagen_profesional"] },
  { nombre: "New York Barber Luxury", before: "papel", noShows: "mucho_menos", improved: ["mas_citas"] },
  { nombre: "Casa de Belleza V y G", before: "otra_app", noShows: "mucho_menos", improved: ["mejor_organizacion"] },
  { nombre: "Cutz Barber", before: "otra_app", noShows: "algo_menos", improved: ["imagen_profesional"] },
  { nombre: "Exclusiva Estudio", before: "whatsapp", noShows: "algo_menos", improved: ["mejor_organizacion", "clientes_reservan_solos", "imagen_profesional"] },
  { nombre: "LZ Nails", before: "otra_app", noShows: "algo_menos", improved: ["mejor_organizacion", "ahorro_tiempo", "clientes_reservan_solos", "imagen_profesional"] },
  { nombre: "Soylashista", before: "otra_app", noShows: "algo_menos", improved: ["mejor_organizacion", "imagen_profesional", "ahorro_tiempo"] },
  { nombre: "TECE", before: "papel", noShows: "algo_menos", improved: ["imagen_profesional", "mejor_organizacion", "ahorro_tiempo"] },
  { nombre: "Nails Club", before: "otra_app", noShows: "algo_menos", improved: ["ahorro_tiempo"] },
  { nombre: "Camilash Studio", before: "otra_app", noShows: "algo_menos", improved: ["mejor_organizacion"] },
  { nombre: "Vitalidad & Bienestar", before: "excel", noShows: "algo_menos", improved: ["mejor_organizacion", "imagen_profesional"] },
  { nombre: "Mimos para Ti", before: "otra_app", noShows: "igual", improved: ["mejor_organizacion", "clientes_reservan_solos"] },
  { nombre: "Patagonia Desarrollo Integral", before: "otra_app", noShows: "igual", improved: ["mejor_organizacion"] },
];

const VISIBLES = 6;

const NO_SHOW_STYLE: Record<Respuesta["noShows"], string> = {
  mucho_menos: "bg-[#ECFDF5] text-[#047857]",
  algo_menos: "bg-[#F0FDF4] text-[#15803D]",
  igual: "bg-[#F1F5F9] text-[#475569]",
};

export default function EncuestaClientes() {
  const t = useTranslations("CasosDeExito.survey");
  const items = t.raw("items") as { place: string; comment?: string }[];
  const [verTodas, setVerTodas] = useState(false);
  const lista = verTodas ? RESPUESTAS : RESPUESTAS.slice(0, VISIBLES);

  return (
    <div id="encuesta-clientes" className="mt-20 scroll-mt-28">
      <div className="text-center max-w-xl mx-auto mb-10">
        <h3 className="text-[clamp(22px,3vw,28px)] font-semibold tracking-tight text-heading m-0">
          {t("heading")}
        </h3>
        <p className="mt-2 text-[15px] text-muted">{t("description")}</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {lista.map((r, i) => {
          const logo = logoDe(r.nombre);
          const { place, comment } = items[i] ?? { place: "" };
          return (
            <motion.article
              key={r.nombre}
              variants={cardIn}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.2 }}
              className="flex flex-col rounded-[16px] border border-[#0F172A]/8 bg-white p-5"
              style={{ boxShadow: "0 2px 12px rgba(15,23,42,0.05)" }}
            >
              <header className="flex items-center gap-3">
                {logo ? (
                  <Image
                    src={logo}
                    alt={r.nombre}
                    width={40}
                    height={40}
                    className="flex-shrink-0 w-10 h-10 rounded-full object-contain p-0.5 ring-1 ring-[#0F172A]/8 bg-white"
                  />
                ) : (
                  <span className="flex-shrink-0 w-10 h-10 rounded-full bg-brand text-white font-semibold flex items-center justify-center">
                    {r.nombre.charAt(0)}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="m-0 text-[14px] font-semibold text-heading truncate">{r.nombre}</p>
                  <p className="m-0 text-[12px] text-muted truncate">{place}</p>
                </div>
              </header>

              <dl className="mt-4 mb-0 space-y-2 text-[12.5px]">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-muted">{t("rows.before")}</dt>
                  <dd className="m-0 font-medium text-heading text-right">{t(`values.${r.before}`)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-muted">{t("rows.noShows")}</dt>
                  <dd className={`m-0 px-2 py-0.5 rounded-full font-semibold ${NO_SHOW_STYLE[r.noShows]}`}>
                    {t(`values.${r.noShows}`)}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted mb-1.5">{t("rows.improved")}</dt>
                  <dd className="m-0 flex flex-wrap gap-1.5">
                    {r.improved.map((v) => (
                      <span
                        key={v}
                        className="px-2 py-0.5 rounded-full text-[11.5px] font-medium text-brand"
                        style={{ background: "color-mix(in srgb, var(--brand) 8%, white)" }}
                      >
                        {t(`values.${v}`)}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              {comment && (
                <p
                  className="mt-4 mb-0 pt-3 border-t border-[#0F172A]/6 text-[15px] text-body"
                  style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif", fontStyle: "italic" }}
                >
                  &ldquo;{comment}&rdquo;
                </p>
              )}
            </motion.article>
          );
        })}
      </div>

      {RESPUESTAS.length > VISIBLES && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setVerTodas((v) => !v)}
            className="text-[14px] font-medium text-brand hover:underline underline-offset-4"
          >
            {verTodas ? t("showLess") : t("showMore", { count: RESPUESTAS.length })}
          </button>
        </div>
      )}
    </div>
  );
}
