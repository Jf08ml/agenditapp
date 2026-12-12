import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { withEnglish } from "@/lib/hreflang";
import { routing, ogLocale, ogAlternateLocale, type Locale } from "@/i18n/routing";
import Hero from "../(landing)/sections/Hero";
import ProofBar from "../(landing)/sections/ProofBar";
import Problem from "../(landing)/sections/Problem";
import TuPagina from "../(landing)/sections/TuPagina";
import Funciones from "../(landing)/sections/Funciones";
import WhatsAppShowcase from "../(landing)/sections/WhatsAppShowcase";
import CasosDeExito from "../(landing)/sections/CasosDeExito";
import Precio from "../(landing)/sections/Precio";
import FAQ from "../(landing)/sections/FAQ";
import Fundadores from "../(landing)/sections/Fundadores";
import DemoLead from "../(landing)/sections/DemoLead";
import Footer from "../(landing)/sections/Footer";
import SchemaOrg from "../(landing)/components/seo/SchemaOrg";
import {
  getJsonldSoftware,
  getJsonldFaq,
  getJsonldServices,
  getJsonldOrganization,
  getJsonldWebsite,
  JSONLD_TESTIMONIALS,
} from "../(landing)/components/constants";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home" });
  const canonical =
    locale === routing.defaultLocale
      ? "https://agenditapp.com"
      : "https://agenditapp.com/en";

  return {
    title: { absolute: t("title") },
    description: t("description"),
    openGraph: {
      title: t("ogTitle"),
      description: t("ogDescription"),
      url: canonical,
      siteName: "AgenditApp",
      images: [
        {
          url: "/inicio_page.png",
          width: 1200,
          height: 845,
          alt: t("ogImageAlt"),
        },
      ],
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocale(locale),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("twitterTitle"),
      description: t("twitterDescription"),
      images: ["/inicio_page.png"],
      creator: "@AgenditApp",
    },
    alternates: {
      canonical,
      languages: withEnglish("/en"),
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const [jsonldOrganization, jsonldWebsite, jsonldSoftware, jsonldFaq, jsonldServices] =
    await Promise.all([
      getJsonldOrganization(locale),
      getJsonldWebsite(locale),
      getJsonldSoftware(locale),
      getJsonldFaq(locale),
      getJsonldServices(locale),
    ]);

  return (
    <>
      <SchemaOrg
        data={[
          jsonldOrganization,
          jsonldWebsite,
          jsonldSoftware,
          jsonldFaq,
          jsonldServices,
          JSONLD_TESTIMONIALS,
        ]}
      />
      <Hero />
      <ProofBar />
      <div className="cv-auto"><Problem /></div>
      <div className="cv-auto"><TuPagina /></div>
      <div className="cv-auto"><WhatsAppShowcase /></div>
      <div className="cv-auto"><Funciones /></div>
      <div className="cv-auto"><CasosDeExito /></div>
      <div className="cv-auto"><Precio compact /></div>
      <div className="cv-auto"><FAQ /></div>
      <div className="cv-auto"><Fundadores /></div>
      <div className="cv-auto"><DemoLead /></div>
      <div className="cv-auto"><Footer showCta={false} /></div>
    </>
  );
}
