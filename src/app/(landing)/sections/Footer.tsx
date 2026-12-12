"use client";

import Link from "next/link";
import Image from "next/image";
import { Link as IntlLink } from "@/i18n/navigation";
import { DemoCtaButton } from "../components/ui/DemoCtaModal";
import { motion, easeOut, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { getWhatsappHref } from "../components/constants";
import { CO, MX, CL, AR, ES, CR, EC, PE, US } from "country-flag-icons/react/3x2";
import { Clock, Lock, ChatCircle, type IconWeight } from "@phosphor-icons/react";
import HandUnderline from "../components/ui/HandUnderline";

const fadeInUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};
const stagger: Variants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const itemIn: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
};

// "translated: true" marca las rutas que ya tienen versión en inglés
// (ver pathnames en src/i18n/routing.ts) y por eso usan el Link de
// next-intl, que resuelve el slug correcto según el locale activo
// (p.ej. /precios -> /en/pricing). Las demás rutas todavía no tienen
// contenido en inglés, así que usan next/link con el path literal en
// español sin importar el locale actual.
const NAV_LINKS = [
  { href: "/funcionalidades", key: "features", translated: true },
  { href: "/precios", key: "pricing", translated: true },
  { href: "/sectores", key: "sectors", translated: true },
  { href: "/blog", key: "blog", translated: true },
  { href: "/nosotros", key: "about", translated: false },
  { href: "/terminos", key: "terms", translated: true },
  { href: "/privacidad", key: "privacy", translated: true },
  { href: "/reembolsos", key: "refunds", translated: true },
  { href: "/seguridad", key: "security", translated: false },
] as const;

const COMPARATIVAS_LINKS = [
  { href: "/vs/fresha", key: "fresha" },
  { href: "/vs/agendapro", key: "agendapro" },
  { href: "/vs/booksy", key: "booksy" },
  { href: "/vs/weibook", key: "weibook" },
  { href: "/vs/reservo", key: "reservo" },
  { href: "/vs/treatwell", key: "treatwell" },
] as const;

const SECTOR_LINKS = [
  { href: "/sectores/salones-belleza", key: "salones" },
  { href: "/sectores/barberias", key: "barberias" },
  { href: "/sectores/spas", key: "spas" },
  { href: "/sectores/consultorios", key: "consultorios" },
  { href: "/sectores/psicologia", key: "psicologia" },
  { href: "/sectores/odontologia", key: "odontologia" },
] as const;

type FlagComponent = React.ComponentType<{ className?: string; title?: string }>;

// Los nombres de país se mantienen en español independientemente del locale:
// son el eje de "país" (rutas /mx, /cl, etc.), no el eje de idioma, y estas
// páginas de país no tienen (ni tendrán) versión en inglés.
const COUNTRY_LINKS: { Flag: FlagComponent; label: string; href: string }[] = [
  { Flag: CO, label: "Colombia",   href: "/" },
  { Flag: MX, label: "México",     href: "/mx" },
  { Flag: CL, label: "Chile",      href: "/cl" },
  { Flag: AR, label: "Argentina",  href: "/ar" },
  { Flag: ES, label: "España",     href: "/es" },
  { Flag: CR, label: "Costa Rica", href: "/cr" },
  { Flag: EC, label: "Ecuador",    href: "/ec" },
  { Flag: PE, label: "Perú",       href: "/pe" },
  { Flag: US, label: "Estados Unidos", href: "/estados-unidos" },
];

type TrustIcon = React.ComponentType<{ size?: number; weight?: IconWeight; color?: string }>;

const TRUST_ITEMS = [
  { Icon: Clock as TrustIcon, color: "#1D4ED8", key: "hours" },
  { Icon: Lock as TrustIcon,  color: "#059669", key: "noCommitment" },
] as const;

type IntlHref = React.ComponentProps<typeof IntlLink>["href"];
type PlainHref = React.ComponentProps<typeof Link>["href"];

// Acepta el href de cualquiera de los dos Link (el de next-intl, tipado
// estrictamente contra el mapa de pathnames en routing.ts, o el plano de
// next/link). El cast interno es seguro porque cada NAV_LINKS.translated
// determina cuál de los dos Link se usa realmente.
function FooterNavItem({
  href,
  translated,
  className,
  children,
}: {
  href: IntlHref | PlainHref;
  translated: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  if (translated) {
    return (
      <IntlLink href={href as IntlHref} className={className}>
        {children}
      </IntlLink>
    );
  }
  return (
    <Link href={href as PlainHref} className={className}>
      {children}
    </Link>
  );
}

function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5" aria-hidden>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function IconWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.122.554 4.118 1.524 5.854L0 24l6.336-1.494A11.96 11.96 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.643-.493-5.17-1.357l-.37-.218-3.762.887.928-3.67-.24-.38A9.97 9.97 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
    </svg>
  );
}

export default function Footer({ showCta = true }: { showCta?: boolean }) {
  const t = useTranslations("Footer");

  return (
    <motion.footer
      className="rounded-t-[28px] overflow-hidden mt-8"
      style={{ boxShadow: "0 -4px 32px rgba(15,23,42,0.06)" }}
      variants={stagger}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.15 }}
    >
      {/* ── CTA band ── */}
      {showCta && (
      <div className="py-20 px-6 sm:px-8">
        <motion.div
          variants={fadeInUp}
          className="max-w-6xl mx-auto relative rounded-[28px] px-6 py-12 sm:px-16 sm:py-16 text-center overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #1D4ED8 0%, oklch(0.45 0.18 280) 100%)",
            color: "white",
          }}
        >
          {/* Radial overlays */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.12), transparent 40%), radial-gradient(circle at 80% 70%, rgba(37,211,102,0.18), transparent 50%)",
              opacity: 0.5,
            }}
          />

          <div className="relative">
            <span
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-widest uppercase mb-5"
              style={{ background: "rgba(37,211,102,0.2)", color: "#86efac" }}
            >
              {t("cta.badge")}
            </span>

            <h2
              className="text-[clamp(26px,4vw,44px)] font-bold leading-[1.1] tracking-tight text-balance m-0 mx-auto"
              style={{ maxWidth: 680, color: "white" }}
            >
              {t("cta.heading")}{" "}
              <span
                style={{
                  fontFamily: "var(--font-instrument-serif), Georgia, serif",
                  fontStyle: "italic",
                  fontWeight: 400,
                }}
              >
                <HandUnderline color="rgba(255,255,255,0.8)">{t("cta.headingHighlight")}</HandUnderline>
              </span>
            </h2>

            <p
              className="mt-4 text-[16px] leading-relaxed mx-auto"
              style={{ color: "rgba(255,255,255,0.8)", maxWidth: 520 }}
            >
              {t("cta.subheading")}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <DemoCtaButton
                source="footer_cta"
                className="inline-flex items-center justify-center rounded-[12px] px-6 py-3.5 text-[15px] font-semibold transition-colors cursor-pointer"
                style={{ background: "var(--warm)", color: "white" }}
              >
                {t("cta.whatsappButton")}
              </DemoCtaButton>
              <IntlLink
                href="/precios"
                className="inline-flex items-center justify-center rounded-[12px] px-6 py-3.5 text-[15px] font-semibold transition-colors hover:bg-white/15"
                style={{
                  border: "1.5px solid rgba(255,255,255,0.3)",
                  background: "rgba(255,255,255,0.08)",
                  color: "white",
                  backdropFilter: "blur(8px)",
                }}
              >
                {t("cta.pricingButton")}
              </IntlLink>
            </div>
          </div>
        </motion.div>
      </div>
      )}

      {/* ── Main footer ── */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid gap-x-6 gap-y-10 grid-cols-2 lg:grid-cols-4">

          {/* ── Col 1: Brand ── */}
          <motion.div variants={itemIn} className="col-span-2 lg:col-span-1 flex flex-col gap-5">
            <div>
              <IntlLink href="/" className="inline-block mb-3">
                <Image
                  src="/logo-text.png"
                  alt="AgenditApp"
                  width={140}
                  height={36}
                  className="h-8 w-auto"
                />
              </IntlLink>
              <p className="text-sm text-muted leading-relaxed">
                {t("brand.tagline")}
              </p>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-2">
              <a
                href="https://instagram.com/agenditapp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex items-center justify-center w-8 h-8 rounded-[8px] border border-brand/15 text-muted hover:text-brand hover:border-brand/40 hover:bg-brand/5 transition-colors"
              >
                <IconInstagram />
              </a>
              <a
                href="https://facebook.com/agenditapp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex items-center justify-center w-8 h-8 rounded-[8px] border border-brand/15 text-muted hover:text-brand hover:border-brand/40 hover:bg-brand/5 transition-colors"
              >
                <IconFacebook />
              </a>
              <a
                href={getWhatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex items-center justify-center w-8 h-8 rounded-[8px] border border-brand/15 text-muted hover:text-brand hover:border-brand/40 hover:bg-brand/5 transition-colors"
              >
                <IconWhatsApp />
              </a>
            </div>

            <DemoCtaButton source="footer" className="inline-flex items-center gap-2 rounded-[10px] border border-brand/25 text-brand text-sm font-medium px-4 py-2 hover:bg-brand/6 transition-colors cursor-pointer w-fit">
              <ChatCircle size={16} weight="duotone" />
              {t("brand.requestDemo")}
            </DemoCtaButton>
          </motion.div>

          {/* ── Col 2: Producto ── */}
          <motion.div variants={itemIn}>
            <p className="text-xs font-bold text-heading uppercase tracking-wider mb-4">
              {t("productHeader")}
            </p>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <FooterNavItem
                    href={l.href}
                    translated={l.translated}
                    className="text-sm text-muted hover:text-brand transition-colors"
                  >
                    {t(`nav.${l.key}`)}
                  </FooterNavItem>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── Col 3: Sectores + Países ── */}
          <motion.div variants={itemIn}>
            <p className="text-xs font-bold text-heading uppercase tracking-wider mb-4">
              {t("sectorsHeader")}
            </p>
            <ul className="flex flex-col gap-2.5 mb-7">
              {SECTOR_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted hover:text-brand transition-colors"
                  >
                    {t(`sectorLinks.${l.key}`)}
                  </Link>
                </li>
              ))}
              <li>
                <IntlLink href="/sectores" className="text-sm hover:text-foreground transition-colors font-medium text-brand/80">
                  {t("viewAllSectors")}
                </IntlLink>
              </li>
            </ul>

            <p className="text-xs font-bold text-heading uppercase tracking-wider mb-3">
              {t("availableInHeader")}
            </p>
            <ul className="flex flex-col gap-2">
              {COUNTRY_LINKS.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="inline-flex items-center gap-2 text-sm text-muted hover:text-brand transition-colors"
                  >
                    <c.Flag className="w-5 rounded-[2px] shadow-sm shrink-0" title={c.label} />
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── Col 4: Comparativas + Contacto ── */}
          <motion.div variants={itemIn}>
            <p className="text-xs font-bold text-heading uppercase tracking-wider mb-4">
              {t("comparativasHeader")}
            </p>
            <ul className="flex flex-col gap-2.5 mb-7">
              {COMPARATIVAS_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted hover:text-brand transition-colors"
                  >
                    AgenditApp {t(`comparativas.${l.key}`)}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="text-xs font-bold text-heading uppercase tracking-wider mb-3">
              {t("supportHeader")}
            </p>
            <ul className="flex flex-col gap-2.5">
              {TRUST_ITEMS.map((item) => (
                <li key={item.key} className="flex items-start gap-2 text-sm text-muted">
                  <span className="shrink-0 mt-0.5">
                    <item.Icon size={16} weight="duotone" color={item.color} />
                  </span>
                  <span>{t(`trust.${item.key}`)}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* ── Bottom bar ── */}
        <motion.div
          variants={itemIn}
          className="mt-10 pt-6 border-t border-brand/10 flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <p className="text-xs text-muted text-center sm:text-left">
            {t("copyright", { year: new Date().getFullYear() })}{" "}
            <span className="text-muted/60">{t("madeWith")}</span>
          </p>
          <p className="text-xs text-muted/50 text-center sm:text-right">
            {t("countriesAvailable")}
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
}
