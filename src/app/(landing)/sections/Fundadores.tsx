"use client";

import Image from "next/image";
import NextLink from "next/link";
import { motion, easeOut, type Variants } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import { DemoCtaButton } from "../components/ui/DemoCtaModal";

/* ── Animaciones ── */
const fadeInUp: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
};

const photoIn = (rotate: number, delay: number): Variants => ({
  initial: { opacity: 0, y: 24, rotate: 0 },
  animate: {
    opacity: 1,
    y: 0,
    rotate,
    transition: { duration: 0.7, ease: easeOut, delay },
  },
});

const SERIF = {
  fontFamily: "var(--font-instrument-serif), Georgia, serif",
  fontStyle: "italic" as const,
  fontWeight: 400,
};

/* Las fotos originales tienen encuadres distintos: se amplían y se centran
   en la cara para que las dos polaroids se vean parejas. */
const FOTOS = [
  {
    key: "juan",
    src: "/equipo/juan.png",
    zoom: 1.35,
    origin: "50% 28%",
    rotate: -4,
    className: "z-10",
  },
  {
    key: "brayan",
    src: "/equipo/brayan.jpeg",
    zoom: 1.7,
    origin: "50% 52%",
    rotate: 3.5,
    className: "-ml-2 sm:-ml-4 mt-12",
  },
] as const;

export default function Fundadores() {
  const t = useTranslations("Fundadores");
  const locale = useLocale();
  const paragraphs = t.raw("paragraphs") as string[];
  // /nosotros solo existe en español.
  const showStoryLink = locale === routing.defaultLocale;

  return (
    <section
      id="fundadores"
      className="py-24 sm:py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--brand) 7%, white) 30%, color-mix(in srgb, var(--brand) 7%, white) 70%, transparent 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 grid lg:grid-cols-[1fr_1.15fr] gap-14 lg:gap-20 items-center">
        {/* ── Polaroids ── */}
        <div className="flex items-start justify-center lg:justify-start">
          {FOTOS.map((foto, i) => (
            <motion.figure
              key={foto.key}
              variants={photoIn(foto.rotate, i * 0.15)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.3 }}
              className={`relative m-0 bg-white p-3 pb-4 rounded-[6px] w-[min(42vw,230px)]
                shadow-[0_14px_40px_rgba(29,78,216,0.16)] ${foto.className}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-[#F1F5F9]">
                <Image
                  src={foto.src}
                  alt={t(`people.${foto.key}.alt`)}
                  fill
                  sizes="(max-width: 640px) 42vw, 230px"
                  className="object-cover"
                  style={{
                    transform: `scale(${foto.zoom})`,
                    transformOrigin: foto.origin,
                  }}
                />
              </div>
              <figcaption className="pt-3 text-center leading-tight">
                <span className="block text-[22px] text-heading" style={SERIF}>
                  {t(`people.${foto.key}.name`)}
                </span>
                <span className="block mt-0.5 text-[12px] text-muted">
                  {t(`people.${foto.key}.role`)}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* ── Carta ── */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full
              text-[11px] font-semibold tracking-widest uppercase mb-5"
            style={{ background: "white", color: "var(--brand)" }}
          >
            {t("badge")}
          </span>

          <h2 className="text-[clamp(28px,4vw,42px)] font-semibold leading-[1.15] tracking-tight text-heading text-balance m-0">
            {t("heading.prefix")}{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span style={SERIF}>{t("heading.highlight")}</span>
              {/* Subrayado a mano */}
              <svg
                aria-hidden
                viewBox="0 0 300 14"
                preserveAspectRatio="none"
                className="absolute left-0 -bottom-2 w-full h-3"
              >
                <motion.path
                  d="M3 9 C 60 3, 120 3, 170 6 S 250 11, 297 5"
                  fill="none"
                  stroke="var(--brand)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.5, ease: easeOut }}
                />
              </svg>
            </span>
          </h2>

          <div className="mt-7 space-y-4 text-[16.5px] text-body leading-relaxed max-w-xl">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <p className="mt-6 mb-0">
            <span className="block text-[30px] leading-none text-heading" style={SERIF}>
              {t("signature")}
            </span>
            <span className="block mt-1.5 text-[13px] text-muted">{t("signatureRole")}</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <DemoCtaButton
              source="fundadores"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[14px]
                bg-[#25D366] text-white text-[15px] font-semibold
                shadow-[0_6px_22px_rgba(37,211,102,0.3)] transition-colors hover:bg-[#22c35e]"
            >
              {t("cta")}
            </DemoCtaButton>
            {showStoryLink && (
              <NextLink
                href="/nosotros"
                className="text-[15px] font-medium text-brand hover:underline underline-offset-4"
              >
                {t("storyLink")}
              </NextLink>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
