"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { CLIENTES } from "../components/clientes";

const STAT_VALUES = ["+60K", "8/10", "50%", "9"];

// ~3,5 s por negocio: la velocidad no cambia aunque la lista crezca.
const TICKER_SECONDS = CLIENTES.length * 3.5;

export default function ProofBar() {
  const t = useTranslations("ProofBar");
  const statLabels = t.raw("statLabels") as string[];

  return (
    <section className="border-t border-b border-[#0F172A]/8 bg-white py-10 sm:py-12">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">

        {/* ── Stats: 2×2 en mobile, fila en lg ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-8 gap-x-6 sm:gap-x-10 lg:gap-x-14">
          {STAT_VALUES.map((value, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center sm:items-start text-center sm:text-left"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              {/* Número */}
              <span
                className="text-[32px] sm:text-[36px] font-extrabold leading-none tracking-tight"
                style={{ color: "#1e3a8a" }}
              >
                {value}
              </span>
              {/* Label */}
              <span className="mt-1.5 text-[11px] sm:text-[12px] text-[#64748B] uppercase tracking-widest font-semibold leading-tight">
                {statLabels[i]}
              </span>
            </motion.div>
          ))}
        </div>

        {/* ── Divider ── */}
        <div className="mt-8 sm:mt-10 border-t border-[#0F172A]/6" />

        {/* ── Ticker de logos ── */}
        <div className="mt-6 sm:mt-8">
          <p className="text-center text-[10px] sm:text-[11px] text-[#94A3B8] uppercase tracking-widest font-semibold mb-4">
            {t("trustedBy")}
          </p>
          <div
            className="overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
            }}
          >
            <div
              className="flex w-max items-center gap-10 sm:gap-14 whitespace-nowrap"
              style={{ animation: `ticker ${TICKER_SECONDS}s linear infinite` }}
            >
              {[...CLIENTES, ...CLIENTES].map((c, i) => (
                <span
                  key={i}
                  aria-hidden={i >= CLIENTES.length}
                  className="inline-flex items-center gap-2.5 text-[14px] sm:text-[15px] font-semibold text-[#64748B] select-none"
                >
                  {c.logo ? (
                    <Image
                      src={c.logo}
                      alt=""
                      width={36}
                      height={36}
                      className="w-9 h-9 rounded-full object-contain p-0.5 ring-1 ring-[#0F172A]/8 bg-white"
                    />
                  ) : (
                    <span className="w-9 h-9 rounded-full bg-[#EFF6FF] text-brand text-[13px] font-semibold flex items-center justify-center">
                      {c.nombre.charAt(0)}
                    </span>
                  )}
                  {c.nombre}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ticker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
