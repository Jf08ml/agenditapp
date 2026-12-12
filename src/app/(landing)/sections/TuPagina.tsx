"use client";

import { useState } from "react";
import { motion, AnimatePresence, easeOut, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { PhoneMockup } from "../components/ui/PhoneMockup";

// Capturas reales de la página pública de un cliente (nombres de clientes y
// equipo reemplazados por nombres inventados antes de capturar).
const STEP_IMAGES = [
  "/screenshots/reserva-1.webp",
  "/screenshots/reserva-2.webp",
  "/screenshots/reserva-3.webp",
];
const TAB_IMAGES = [null, "/screenshots/pagina-inicio.webp", "/screenshots/catalogo.webp", "/screenshots/ubicacion.webp"];

type Step = { title: string; desc: string; alt: string };
type Tab = { label: string; title: string; text: string; steps?: Step[]; bullets?: string[]; alt?: string };

const fadeInUp: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

const SERIF = {
  fontFamily: "var(--font-instrument-serif), Georgia, serif",
  fontStyle: "italic" as const,
  fontWeight: 400,
};

function Check() {
  return (
    <span
      className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
      style={{ background: "rgba(29,78,216,0.10)" }}
    >
      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden>
        <path d="M2 6l3 3 5-6" stroke="#1D4ED8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function TuPagina() {
  const t = useTranslations("TuPagina");
  const tabs = t.raw("tabs") as Tab[];
  const [tab, setTab] = useState(0);
  const [step, setStep] = useState(0);

  const current = tabs[tab];
  const steps = current.steps ?? [];
  const src = tab === 0 ? STEP_IMAGES[step] : TAB_IMAGES[tab]!;
  const alt = tab === 0 ? steps[step]?.alt ?? "" : current.alt ?? "";

  return (
    <section id="reserva" className="py-20 sm:py-24 border-y border-[#0F172A]/6 bg-white scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-widest uppercase mb-5"
            style={{ background: "var(--warm-soft)", color: "var(--warm-deep)" }}
          >
            {t("badge")}
          </span>
          <h2 className="text-[clamp(28px,4vw,44px)] font-bold leading-[1.1] tracking-tight text-[#0F172A] text-balance m-0">
            {t.rich("heading", { highlight: (c) => <span style={SERIF}>{c}</span> })}
          </h2>
          <p className="mt-4 text-[17px] text-[#64748B] leading-relaxed">{t("description")}</p>
        </motion.div>

        {/* Pestañas */}
        <div className="flex justify-center mb-10">
          <div
            role="tablist"
            className="inline-flex flex-wrap justify-center gap-1 bg-[#F1F5F9] rounded-full p-1"
          >
            {tabs.map((tb, i) => (
              <button
                key={tb.label}
                role="tab"
                aria-selected={i === tab}
                onClick={() => { setTab(i); setStep(0); }}
                className={`px-3 sm:px-5 py-2 rounded-full text-[13px] sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  i === tab ? "bg-white text-heading shadow-sm" : "text-muted hover:text-body"
                }`}
              >
                {tb.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Texto de la pestaña */}
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.35 } }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
              className="order-2 lg:order-1"
            >
              <h3 className="text-2xl font-semibold text-heading tracking-tight m-0">{current.title}</h3>

              {tab === 0 ? (
                <>
                  <ol className="mt-6 flex flex-col gap-2 list-none p-0 m-0">
                    {steps.map((s, i) => {
                      const active = i === step;
                      return (
                        <li key={s.title}>
                          <button
                            onClick={() => setStep(i)}
                            className={`w-full flex gap-4 text-left rounded-[14px] px-4 py-3.5 transition-all cursor-pointer border ${
                              active ? "bg-brand/5 border-brand/20" : "border-transparent hover:bg-[#F8FAFC]"
                            }`}
                          >
                            <span
                              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                                active ? "bg-brand text-white" : "bg-brand/10 text-brand"
                              }`}
                            >
                              {i + 1}
                            </span>
                            <span>
                              <span className="block text-[15px] font-semibold text-heading">{s.title}</span>
                              <span className="block text-sm text-body mt-0.5 leading-relaxed">{s.desc}</span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                  <p className="mt-5 text-sm text-muted leading-relaxed">{current.text}</p>
                </>
              ) : (
                <>
                  <p className="mt-3 text-[16px] text-body leading-relaxed">{current.text}</p>
                  <ul className="mt-6 flex flex-col gap-3 list-none p-0 m-0">
                    {current.bullets?.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-[15px] text-heading">
                        <Check />
                        {b}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Celular */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative w-[240px] sm:w-[260px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={src}
                  initial={{ opacity: 0, x: 16, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1, transition: { duration: 0.4, ease: easeOut } }}
                  exit={{ opacity: 0, x: -16, transition: { duration: 0.2 } }}
                >
                  <PhoneMockup src={src} alt={alt} />
                </motion.div>
              </AnimatePresence>
              {tab === 0 && (
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand text-white text-[11px] font-semibold shadow-lg">
                    {t("stepLabel", { n: step + 1 })} / {steps.length}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
