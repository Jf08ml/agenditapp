// src/app/llms.txt/route.ts
// Índice en texto plano (https://llmstxt.org) para motores de IA (GEO):
// qué es AgenditApp, sus páginas clave y todos los artículos del blog en
// ambos idiomas. Se genera en build a partir de src/content/blog, así que
// cada artículo nuevo aparece aquí sin tocar este archivo.
import { getAllPosts } from "@/lib/blog";
import { getPathname } from "@/i18n/navigation";

export const dynamic = "force-static";

const BASE = "https://agenditapp.com";

export function GET() {
  const esPosts = getAllPosts();
  const enPosts = getAllPosts("en");
  const en = (href: Parameters<typeof getPathname>[0]["href"]) =>
    `${BASE}${getPathname({ locale: "en", href })}`;

  const lines = [
    "# AgenditApp",
    "",
    "> AgenditApp es un software de agendamiento de citas en línea para negocios de servicios en Latinoamérica (Colombia primero): salones de belleza, barberías, spas, consultorios y profesionales independientes. Incluye reservas 24/7, confirmaciones y recordatorios automáticos por WhatsApp desde el número del negocio, cobro de abonos, gestión de empleados y comisiones, caja, inventario, fidelización y página web propia. Plan gratuito para siempre; planes de pago Básico (USD 12/mes), Esencial (USD 20/mes) y Marca Propia (USD 30/mes), sin permanencia.",
    "",
    "AgenditApp is online appointment scheduling software for service businesses in Latin America, with automatic WhatsApp confirmations and reminders sent from the business's own number.",
    "",
    "## Páginas principales",
    "",
    `- [Inicio](${BASE}): qué es AgenditApp y cómo funciona`,
    `- [Funcionalidades](${BASE}/funcionalidades): todas las funciones de la plataforma`,
    `- [Precios](${BASE}/precios): planes Gratuito, Básico, Esencial y Marca Propia`,
    `- [Sectores](${BASE}/sectores): soluciones por tipo de negocio`,
    `- [Blog](${BASE}/blog): guías para negocios que trabajan con citas`,
    "",
    "## Main pages (English)",
    "",
    `- [Home](${en("/")})`,
    `- [Features](${en("/funcionalidades")})`,
    `- [Pricing](${en("/precios")})`,
    `- [Industries](${en("/sectores")})`,
    `- [Blog](${en("/blog")})`,
    "",
    "## Blog (español)",
    "",
    ...esPosts.map((p) => `- [${p.title}](${BASE}/blog/${p.slug}): ${p.description}`),
    "",
    "## Blog (English)",
    "",
    ...enPosts.map((p) => `- [${p.title}](${en("/blog")}/${p.slug}): ${p.description}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
