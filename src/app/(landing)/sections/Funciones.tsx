"use client";

import { Link as IntlLink } from "@/i18n/navigation";
import { motion, easeOut, type Variants } from "framer-motion";
import { Heart, Megaphone, CreditCard, Stack, Storefront, UsersThree } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";

const ICONS = [
  { Icon: Heart, color: "#DB2777" },
  { Icon: Megaphone, color: "#16A34A" },
  { Icon: CreditCard, color: "#1D4ED8" },
  { Icon: Stack, color: "#0EA5E9" },
  { Icon: Storefront, color: "#CA8A04" },
  { Icon: UsersThree, color: "#7C3AED" },
];

const fadeInUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
};

export default function Funciones() {
  const t = useTranslations("Funciones");
  const features = t.raw("features") as { title: string; description: string }[];

  return (
    <section id="funciones" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-widest uppercase mb-5"
            style={{ background: "var(--warm-soft)", color: "var(--warm-deep)" }}
          >
            {t("badge")}
          </span>
          <h2 className="text-[clamp(28px,4vw,40px)] font-bold leading-[1.1] tracking-tight text-[#0F172A] text-balance m-0">
            {t.rich("heading", {
              highlight: (c) => (
                <span style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif", fontStyle: "italic", fontWeight: 400 }}>
                  {c}
                </span>
              ),
            })}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">
          {features.map((f, i) => {
            const { Icon, color } = ICONS[i] ?? ICONS[0];
            return (
              <motion.div
                key={f.title}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.4 }}
                className="flex items-start gap-4"
              >
                <span
                  className="flex-shrink-0 w-11 h-11 rounded-[12px] flex items-center justify-center"
                  style={{ background: `${color}14` }}
                >
                  <Icon size={22} weight="duotone" color={color} />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold text-heading m-0">{f.title}</h3>
                  <p className="text-sm text-body mt-1 leading-relaxed m-0">{f.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-[#64748B]">
          {t.rich("footnote", {
            link: (c) => (
              <IntlLink href="/funcionalidades" className="text-[#1D4ED8] font-medium hover:underline">
                {c}
              </IntlLink>
            ),
          })}
        </p>
      </div>
    </section>
  );
}
