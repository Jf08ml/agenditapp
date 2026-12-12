import type { Metadata } from "next";
import LegalPage, { legalMetadata } from "../../(landing)/components/ui/LegalPage";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return legalMetadata(locale, "Privacidad", "/privacidad");
}

export default async function PrivacidadPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return <LegalPage locale={locale} namespace="Privacidad" />;
}
