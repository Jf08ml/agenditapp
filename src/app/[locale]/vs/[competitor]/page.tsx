import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/app/(landing)/components/ui/PageHeader";
import PageFooter from "@/app/(landing)/components/ui/PageFooter";
import { routing } from "@/i18n/routing";

// ─── Data ─────────────────────────────────────────────────────────────────────

type Competitor = {
  slug: string;
  name: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  canonical: string;
  intro: string;
  pain: string;
  /** Título del recuadro de "pain". Por defecto: lo que escuchamos de quien migra. */
  painTitle?: string;
  whySwitch: string[];
  comparison: { feature: string; agendit: string; competitor: string }[];
  faqs: { q: string; a: string }[];
  /** Fuentes públicas de los datos del competidor y cuándo se consultaron. */
  sources?: { checked: string; items: { label: string; url: string }[] };
};

const competitors = {
  fresha: {
    slug: "fresha",
    name: "Fresha",
    tagline: "¿cuál es mejor para negocios sin comisiones en Colombia?",
    metaTitle: "AgenditApp vs Fresha: Precios y Diferencias 2026",
    metaDescription:
      "Compara AgenditApp y Fresha: precios, WhatsApp nativo desde tu número y soporte en español LATAM. Tabla comparativa para salones y barberías. 2026.",
    canonical: "https://agenditapp.com/vs/fresha",
    intro: `Fresha es una de las plataformas de agendamiento más conocidas a nivel global. Durante años fue gratuita y vivía de comisiones; hoy cobra una suscripción mensual por profesional y, además, una comisión por cada cliente nuevo que llega desde su marketplace. Esta comparativa te ayuda a entender qué incluye cada plataforma y cuál tiene más sentido para tu negocio.`,
    painTitle: "La diferencia de fondo",
    pain: "En Fresha pagas por profesional (en EE. UU., USD 14,95 al mes por cada miembro del equipo en el plan Team), un 20% por cada cliente nuevo del marketplace y los mensajes de texto y WhatsApp se descuentan de un saldo. En AgenditApp pagas una cuota fija con profesionales ilimitados desde el plan Esencial, sin comisiones y con WhatsApp desde tu propio número.",
    whySwitch: [
      "AgenditApp no cobra comisiones por reserva — pagas una suscripción fija sin importar cuántas citas recibas.",
      "Los recordatorios y confirmaciones salen desde tu propio número de WhatsApp Business, no desde un número genérico.",
      "El onboarding tarda menos de 30 minutos con configuración asistida gratuita.",
      "Sin permanencia: cancela cuando quieras, sin penalización.",
    ],
    comparison: [
      { feature: "Precio base", agendit: "$0 (plan gratuito) / desde $12 USD al mes", competitor: "USD 19,95/mes (1 profesional) o USD 14,95 por profesional (Team)" },
      { feature: "Comisión por cliente nuevo del marketplace", agendit: "0%, no es un marketplace", competitor: "20% (mínimo USD 6 por cliente)" },
      { feature: "Comisión por reservas directas", agendit: "0%", competitor: "0%" },
      { feature: "Recordatorios por WhatsApp", agendit: "✅ Desde tu número, desde el plan Básico", competitor: "⚠️ Desde la cuenta de Fresha, no desde tu número; con costo por mensaje" },
      { feature: "Recordatorios automáticos", agendit: "✅ 1 o 2 configurables", competitor: "✅ Hasta 3 por cita" },
      { feature: "Dominio propio", agendit: "✅ Plan Marca Propia", competitor: "❌ Perfil en Fresha" },
      { feature: "Campañas masivas", agendit: "✅ Por WhatsApp (Marca Propia)", competitor: "⚠️ Por correo y SMS (SMS con costo por mensaje)" },
      { feature: "Sin permanencia", agendit: "✅", competitor: "✅" },
    ],
    faqs: [
      {
        q: "¿Fresha sigue siendo gratis?",
        a: "Según reseñas de 2026, Fresha pasó a planes de pago: alrededor de USD 19,95 al mes para un profesional o USD 14,95 por profesional en equipos (precios de EE. UU.). Además cobra un 20% por cada cliente nuevo que llega desde su marketplace y descuenta de un saldo los mensajes de texto y WhatsApp. AgenditApp mantiene un plan gratuito para siempre.",
      },
      {
        q: "¿Puedo probar AgenditApp sin dejar Fresha?",
        a: "Sí. Te registras gratis, configuras tus servicios y tienes 7 días con todo incluido, sin tarjeta. Nuestro equipo te acompaña por WhatsApp en la configuración. No necesitas cerrar tu cuenta de Fresha para probar.",
      },
      {
        q: "¿AgenditApp tiene marketplace como Fresha?",
        a: "AgenditApp no tiene un marketplace de descubrimiento. Nos enfocamos en darte tu propia página de reservas con dominio personalizado, para que tus clientes lleguen directamente a ti — no a través de una plataforma que también muestra a tu competencia.",
      },
    ],
    sources: {
      checked: "diciembre de 2026",
      items: [
        { label: "Fresha: recordatorios de cita (centro de ayuda)", url: "https://www.fresha.com/help-center/knowledge-base/communications/send-appointment-reminders" },
        { label: "Fresha: costos de precios 2026 (KadePay)", url: "https://www.kadepay.com/compare/fresha/costs" },
        { label: "Fresha: reseña 2026 (Pabau)", url: "https://pabau.com/blog/fresha-review/" },
      ],
    },
  },
  agendapro: {
    slug: "agendapro",
    name: "AgendaPro",
    tagline: "¿cuál ofrece mejor relación precio-funcionalidad para LATAM?",
    metaTitle: "AgenditApp vs AgendaPro: Precios y Diferencias 2026",
    metaDescription:
      "Compara AgenditApp y AgendaPro: precios, WhatsApp nativo desde tu número y soporte en español LATAM. Tabla comparativa para salones y barberías. 2026.",
    canonical: "https://agenditapp.com/vs/agendapro",
    intro: `AgendaPro es una plataforma de agendamiento latinoamericana con varios años en el mercado. Tiene una propuesta sólida para negocios medianos, pero su estructura de precios y la curva de aprendizaje pueden ser una barrera para negocios pequeños e independientes. Aquí analizamos en detalle cuándo tiene más sentido cada opción.`,
    painTitle: "Cuándo conviene cada uno",
    pain: "AgendaPro está bien posicionado para negocios con varias sedes y equipos grandes. Para una barbería independiente, un salón familiar o un consultorio pequeño, sus planes intermedios (en México, Básico desde $550 MXN y Premium desde $1.200 MXN + IVA al mes) más los paquetes de mensajes de WhatsApp, que se pagan aparte, pueden ser más de lo que necesitas.",
    whySwitch: [
      "AgenditApp empieza desde $12/mes y tiene un plan gratuito permanente — ideal para probar sin compromiso.",
      "WhatsApp desde tu número incluido en el plan desde el Básico: sin comprar paquetes de mensajes aparte.",
      "La configuración inicial está lista en menos de 30 minutos con soporte directo por WhatsApp.",
      "Interfaz pensada para negocios unipersonales y equipos pequeños — sin menús innecesarios.",
    ],
    comparison: [
      { feature: "Precio inicial", agendit: "$0 (plan gratuito) / $12 USD al mes", competitor: "Desde ~USD 19 al mes (en México, $299 MXN + IVA, 1 profesional)" },
      { feature: "Mensajes de WhatsApp", agendit: "✅ Incluidos desde el plan Básico (sin tope desde el Esencial)", competitor: "⚠️ Paquetes aparte (desde 50 mensajes al mes)" },
      { feature: "Recordatorios automáticos", agendit: "✅ 1 o 2 configurables", competitor: "✅ Disponible" },
      { feature: "Plan gratuito permanente", agendit: "✅ 1 profesional, 5 servicios", competitor: "❌ Solo prueba gratis" },
      { feature: "Dominio propio", agendit: "✅ Plan Marca Propia ($30)", competitor: "Consultar" },
      { feature: "Comisión por reserva", agendit: "0%", competitor: "0%" },
      { feature: "Soporte en español", agendit: "✅ WhatsApp directo", competitor: "✅ Disponible" },
    ],
    faqs: [
      {
        q: "¿Cuál es la diferencia principal entre AgenditApp y AgendaPro?",
        a: "AgendaPro está optimizado para negocios medianos y grandes con múltiples sedes y equipos. AgenditApp está diseñado específicamente para negocios de 1 a 10 profesionales que necesitan una solución simple, rápida y con WhatsApp nativo desde su propio número.",
      },
      {
        q: "¿AgenditApp tiene las mismas funcionalidades que AgendaPro?",
        a: "Para la mayoría de barberías, salones, spas y consultorios pequeños, sí. AgenditApp cubre reservas online, agenda por empleado, recordatorios por WhatsApp, comisiones, caja, inventario, reportes y dominio propio.",
      },
      {
        q: "¿Puedo migrar de AgendaPro a AgenditApp?",
        a: "Sí. Te registras gratis, configuras tus servicios y tienes 7 días con todo incluido, sin tarjeta. Nuestro equipo te acompaña por WhatsApp en la configuración, sin costo adicional.",
      },
    ],
    sources: {
      checked: "diciembre de 2026",
      items: [
        { label: "AgendaPro: planes (sitio oficial, Chile)", url: "https://agendapro.com/cl/planes" },
        { label: "AgendaPro: precios en México (Kosmo)", url: "https://kosmo.com.mx/blog/apps-recordatorios-citas-whatsapp" },
        { label: "AgendaPro en Capterra", url: "https://www.capterra.com/p/218709/AgendaPro/" },
      ],
    },
  },
  booksy: {
    slug: "booksy",
    name: "Booksy",
    tagline: "¿cuál es mejor para negocios de belleza sin depender de un marketplace?",
    metaTitle: "AgenditApp vs Booksy: Precios y Diferencias 2026",
    metaDescription:
      "Compara AgenditApp y Booksy: precios, WhatsApp nativo desde tu número y soporte en español LATAM. Tabla comparativa para salones y barberías. 2026.",
    canonical: "https://agenditapp.com/vs/booksy",
    intro: `Booksy es un marketplace de reservas con fuerte presencia en Europa y creciente en Latinoamérica. Su propuesta incluye visibilidad dentro del ecosistema Booksy, lo que puede atraer nuevos clientes. Sin embargo, esa dependencia del marketplace también significa que tus clientes son parcialmente "clientes de Booksy", no solo tuyos.`,
    painTitle: "La diferencia de fondo",
    pain: "Booksy cobra por profesional (en EE. UU., USD 29,99 al mes más USD 20 por cada profesional adicional) y su canal de marketplace, Boost, se lleva un 30% de la primera visita de cada cliente nuevo. Sus recordatorios automáticos salen por SMS y correo, no por WhatsApp desde tu número, que es como se comunican los clientes en Latinoamérica.",
    whySwitch: [
      "AgenditApp te da control total de tu página de reservas con tu marca y dominio — no un perfil dentro de un marketplace.",
      "WhatsApp nativo desde tu número: tus clientes reciben mensajes de tu negocio, no de Booksy.",
      "Precio más accesible para el mercado latinoamericano: desde $12/mes sin comisiones.",
      "Sin dependencia de un ecosistema externo — tus clientes siempre son tuyos.",
    ],
    comparison: [
      { feature: "Modelo de negocio", agendit: "SaaS con suscripción fija", competitor: "Marketplace + suscripción" },
      { feature: "Precio base", agendit: "$0 (plan gratuito) / desde $12 USD al mes", competitor: "USD 29,99/mes (EE. UU.)" },
      { feature: "Profesionales adicionales", agendit: "✅ Ilimitados desde el plan Esencial ($20)", competitor: "USD 20/mes por cada uno" },
      { feature: "Recordatorios por WhatsApp", agendit: "✅ Desde tu número, desde el plan Básico", competitor: "❌ Por SMS y correo (WhatsApp solo como atajo manual)" },
      { feature: "Comisión por cliente nuevo del marketplace", agendit: "0%, no es un marketplace", competitor: "30% de la primera visita (Boost, opcional)" },
      { feature: "Dominio y marca propios", agendit: "✅ Plan Marca Propia", competitor: "⚠️ Perfil en Booksy" },
      { feature: "Descubrimiento en marketplace", agendit: "❌ No aplica", competitor: "✅ Visibilidad en Booksy" },
      { feature: "Campañas masivas", agendit: "✅ Por WhatsApp (Marca Propia)", competitor: "⚠️ Mensajes masivos, no por WhatsApp" },
      { feature: "Plan gratuito permanente", agendit: "✅", competitor: "❌ Prueba de 14 días" },
    ],
    faqs: [
      {
        q: "¿Cuánto cuesta Booksy para un equipo?",
        a: "En EE. UU., Booksy cuesta USD 29,99 al mes más USD 20 por cada profesional adicional: un equipo de 3 paga unos USD 69,99 al mes más impuestos, antes de comisiones de Boost y de pago con tarjeta. En AgenditApp, el plan Esencial cuesta USD 20 al mes con profesionales ilimitados.",
      },
      {
        q: "¿Booksy tiene recordatorios por WhatsApp?",
        a: "Los recordatorios automáticos de Booksy salen por SMS y correo electrónico. En 2026 añadió un atajo de WhatsApp en la ficha del cliente, pero para escribir a mano, no para recordatorios automáticos. En AgenditApp, la confirmación y los recordatorios salen automáticamente desde el WhatsApp de tu negocio.",
      },
      {
        q: "Si vengo de Booksy, ¿pierdo el acceso al marketplace?",
        a: "Si cancelas Booksy, sí pierdes el perfil en su marketplace. Sin embargo, si tu negocio ya tiene base de clientes propia (vía Instagram, WhatsApp, referencias), el marketplace agrega menos valor del que aparenta. AgenditApp te ayuda a convertir esa base en reservas directas.",
      },
    ],
    sources: {
      checked: "diciembre de 2026",
      items: [
        { label: "Booksy: recordatorios de citas (blog oficial)", url: "https://biz.booksy.com/es-us/blog/recordatorios-de-citas" },
        { label: "Booksy: novedades 2026 (sitio oficial)", url: "https://biz.booksy.com/en-us/whats-new/policies-and-safety" },
        { label: "Booksy: precios 2026 (GlossGenius)", url: "https://glossgenius.com/blog/booksy-price" },
      ],
    },
  },
  weibook: {
    slug: "weibook",
    name: "Weibook",
    tagline: "¿cuál es la opción más simple y asequible para Colombia?",
    metaTitle: "AgenditApp vs Weibook: Precios y Diferencias 2026",
    metaDescription:
      "Compara AgenditApp y Weibook: precios, WhatsApp nativo desde tu número y soporte en español LATAM. Tabla comparativa para salones y barberías. 2026.",
    canonical: "https://agenditapp.com/vs/weibook",
    intro: `Weibook es una plataforma de gestión para negocios de belleza con presencia en España y expansión latinoamericana. Tiene un conjunto de funcionalidades amplio, incluyendo punto de venta y gestión de stock. Si tu negocio vende productos además de servicios, puede ser relevante. Si solo gestionas citas y empleados, puede ser más de lo que necesitas.`,
    pain: "Weibook incluye un punto de venta completo que incrementa su precio. Para un salón o barbería que principalmente necesita agenda online, recordatorios por WhatsApp, control de comisiones e inventario básico, pagar por un sistema POS completo suele ser un costo que no se justifica.",
    whySwitch: [
      "AgenditApp tiene un enfoque específico en agendamiento y WhatsApp — sin funcionalidades que no vas a usar.",
      "Precio hasta 3x más accesible para el mismo caso de uso de gestión de citas.",
      "Configuración en 30 minutos con soporte por WhatsApp en español latinoamericano.",
      "Plan gratuito permanente para empezar sin riesgo.",
    ],
    comparison: [
      { feature: "Precio base", agendit: "$0 gratuito / $12 USD", competitor: "Desde ~$30+ USD/mes" },
      { feature: "WhatsApp desde tu número", agendit: "✅ Desde el plan Básico ($12)", competitor: "⚠️ Integración adicional" },
      { feature: "Punto de venta (POS)", agendit: "⚠️ Gestión de caja y tienda en línea (sin POS físico)", competitor: "✅ Incluido" },
      { feature: "Inventario y stock", agendit: "✅ Insumos y stock de productos", competitor: "✅ Incluido" },
      { feature: "Recordatorios automáticos", agendit: "✅ 1–2 configurables", competitor: "✅ Disponible" },
      { feature: "Campañas WhatsApp masivas", agendit: "✅ Plan Marca Propia", competitor: "⚠️ Planes superiores" },
      { feature: "Dominio propio", agendit: "✅ Plan $30", competitor: "✅ Disponible" },
      { feature: "Plan gratuito", agendit: "✅ Permanente", competitor: "❌ Solo trial" },
    ],
    faqs: [
      {
        q: "¿Cuándo tiene más sentido Weibook sobre AgenditApp?",
        a: "Si tu negocio vende muchos productos físicos en mostrador y necesitas un punto de venta (POS) integrado en la caja del local, Weibook puede ser más completo. Si tu foco es gestionar citas y comunicarte con clientes por WhatsApp, AgenditApp es más sencillo y económico.",
      },
      {
        q: "¿AgenditApp tiene control de caja como Weibook?",
        a: "Sí. AgenditApp incluye gestión de caja (registro de pagos, métodos de pago y reportes de ingresos), inventario de insumos, control de stock y tienda en línea para vender productos desde tu página. Lo que no tiene es un punto de venta físico (POS) para la caja del local.",
      },
      {
        q: "¿Weibook está disponible en Colombia?",
        a: "Weibook opera principalmente en España con expansión latinoamericana en curso. AgenditApp está construido desde Colombia, con soporte local y precios adaptados al mercado latinoamericano.",
      },
    ],
  },
  reservo: {
    slug: "reservo",
    name: "Reservo",
    tagline: "¿cuál conviene para agendar horas en Chile?",
    metaTitle: "AgenditApp vs Reservo: Precios y Diferencias 2026",
    metaDescription:
      "Compara AgenditApp y Reservo en Chile: precios en USD vs CLP, plan gratuito, WhatsApp desde tu número y para qué tipo de negocio conviene cada uno. 2026.",
    canonical: "https://agenditapp.com/vs/reservo",
    intro: `Reservo es un software chileno de agenda online muy enfocado en el sector salud: ficha clínica, telemedicina y profesionales que atienden con Fonasa e isapres. AgenditApp nació para negocios de belleza, bienestar y consultorios pequeños que necesitan agenda online, recordatorios por WhatsApp y una página de reservas propia. Esta comparativa te ayuda a ver cuál encaja con tu negocio.`,
    painTitle: "Cuándo conviene cada uno",
    pain: "Si tu centro necesita ficha clínica digital o telemedicina certificada, Reservo está pensado para eso y AgenditApp no lo reemplaza. Si tienes un salón, una barbería, un estudio de bienestar o un consultorio que solo necesita agenda, recordatorios y cobro de abonos, sus planes en CLP (desde $30.000 + IVA al mes para un profesional) pueden ser más de lo que necesitas.",
    whySwitch: [
      "Plan gratuito para siempre y planes de pago desde $12 USD al mes, sin permanencia.",
      "Pruebas todo durante 7 días sin tarjeta y sin agendar una demo con ventas.",
      "Confirmación y recordatorios por WhatsApp desde el número de tu negocio, desde el plan Básico.",
      "Página de reservas con tu marca, tienda en línea, fidelidad y comisiones por empleado incluidas.",
    ],
    comparison: [
      { feature: "Precio de entrada", agendit: "$0 (plan gratuito) / $12 USD al mes", competitor: "CLP 30.000 + IVA al mes (1 profesional)" },
      { feature: "Plan gratuito o prueba", agendit: "✅ Gratis para siempre + 7 días completos", competitor: "⚠️ Demo guiada con ventas" },
      { feature: "Confirmaciones por WhatsApp", agendit: "✅ Desde tu número, desde el plan Básico", competitor: "✅ Incluidas (con tope de mensajes según plan)" },
      { feature: "Ficha clínica y telemedicina", agendit: "❌ Historial y observaciones por cliente", competitor: "✅ Ficha clínica y telemedicina certificada" },
      { feature: "Profesionales ilimitados", agendit: "✅ Desde el plan Esencial ($20 USD)", competitor: "⚠️ Por plan (1, 3 o 5 profesionales)" },
      { feature: "Abonos al reservar", agendit: "✅ Comprobante de transferencia, sin comisión", competitor: "Consultar" },
      { feature: "Tienda en línea y fidelidad", agendit: "✅ Incluidas", competitor: "Consultar" },
      { feature: "Sin permanencia", agendit: "✅", competitor: "Consultar" },
    ],
    faqs: [
      {
        q: "¿AgenditApp sirve para centros médicos en Chile?",
        a: "Sirve para la agenda, los recordatorios por WhatsApp y el historial de citas de cada paciente. Si necesitas ficha clínica digital, recetas o telemedicina certificada, Reservo u otro software clínico es más adecuado.",
      },
      {
        q: "¿En qué moneda se paga AgenditApp en Chile?",
        a: "En dólares: Básico $12, Esencial $20 y Marca Propia $30 al mes, sin permanencia y sin comisiones por cita. También hay un plan gratuito para siempre.",
      },
      {
        q: "¿Puedo probar AgenditApp sin hablar con ventas?",
        a: "Sí. Te registras, configuras tu agenda y tienes 7 días con todo incluido, sin tarjeta. Si quieres ayuda, te acompañamos por WhatsApp.",
      },
    ],
    sources: {
      checked: "diciembre de 2026",
      items: [
        { label: "Reservo: planes y precios (sitio oficial)", url: "https://agendamiento.reservo.cl/cl/" },
        { label: "Medesk: reseña de Reservo", url: "https://www.medesk.net/es/blog/reservo-review/" },
      ],
    },
  },
  treatwell: {
    slug: "treatwell",
    name: "Treatwell",
    tagline: "¿marketplace con comisión o tu propia página de reservas en España?",
    metaTitle: "AgenditApp vs Treatwell: Comisiones y Diferencias 2026",
    metaDescription:
      "Compara AgenditApp y Treatwell en España: comisión por cliente nuevo vs cuota fija, permanencia, WhatsApp desde tu número y tu propia página de reservas. 2026.",
    canonical: "https://agenditapp.com/vs/treatwell",
    intro: `Treatwell es el marketplace de reservas de belleza más conocido en España: te da visibilidad ante clientes nuevos a cambio de una comisión. AgenditApp funciona al revés: no es un marketplace, sino tu propia página de reservas con tu marca y una cuota fija, sin comisión por cita. Esta comparativa te ayuda a decidir qué modelo te conviene.`,
    painTitle: "La diferencia de fondo",
    pain: "Treatwell cobra una comisión por cada cliente nuevo que llega desde su marketplace (según su página de precios para España, un 25% del servicio, más un 2% en pagos online) y pide un contrato mínimo de 12 meses. Si tu agenda ya se llena con clientes propios, de Instagram o recomendaciones, pagar por visibilidad puede no compensar.",
    whySwitch: [
      "Cuota fija desde $12 USD al mes, sin comisión por reserva, sin importar de dónde llegue el cliente.",
      "Sin permanencia: cancelas cuando quieras.",
      "Tu propia página de reservas con tu marca, o con tu dominio en Marca Propia, en vez de un perfil junto a tu competencia.",
      "Confirmación y recordatorios por WhatsApp desde el número de tu negocio.",
    ],
    comparison: [
      { feature: "Modelo", agendit: "Tu página de reservas + cuota fija", competitor: "Marketplace + software" },
      { feature: "Comisión por cliente nuevo", agendit: "0%", competitor: "25% del servicio (marketplace)" },
      { feature: "Comisión por clientes repetidos o directos", agendit: "0%", competitor: "0%" },
      { feature: "Permanencia", agendit: "✅ Sin permanencia", competitor: "⚠️ Contrato mínimo de 12 meses" },
      { feature: "Cuota mensual", agendit: "$0 / $12 / $20 / $30 USD, publicada", competitor: "No publicada" },
      { feature: "Visibilidad ante clientes nuevos", agendit: "❌ No es un marketplace", competitor: "✅ Su principal ventaja" },
      { feature: "WhatsApp desde tu número", agendit: "✅ Desde el plan Básico", competitor: "Consultar" },
      { feature: "Dominio propio", agendit: "✅ Plan Marca Propia", competitor: "❌ Perfil en Treatwell" },
    ],
    faqs: [
      {
        q: "¿Cuándo tiene sentido quedarse en Treatwell?",
        a: "Si estás empezando y necesitas que te descubran clientes nuevos, la visibilidad del marketplace puede compensar la comisión. Muchos centros combinan: usan el marketplace para captar y una página propia para que los clientes que vuelven reserven sin comisión.",
      },
      {
        q: "¿AgenditApp cobra comisión por reserva en España?",
        a: "No. Pagas una cuota mensual fija en dólares y recibes todas las reservas que necesites, sin comisión por cita.",
      },
      {
        q: "¿Mis clientes pueden reservar desde Instagram?",
        a: "Sí. Pones el enlace de tu página de reservas en tu perfil y tus clientes reservan en segundos, sin descargar ninguna app.",
      },
    ],
    sources: {
      checked: "diciembre de 2026",
      items: [
        { label: "Treatwell Partners: modelo de cuota y comisión", url: "https://www.treatwell.es/partners/recursos/blog/mejor-software-salon/" },
        { label: "Salonbot: comisiones de Treatwell para peluquerías", url: "https://www.salonbot.es/blog/treatwell-comisiones-salones" },
      ],
    },
  },
};

export type CompetitorSlug = keyof typeof competitors;

// ─── generateStaticParams ─────────────────────────────────────────────────────

// Sin versión en inglés todavía: se genera solo para el locale por defecto
// y cualquier /en/vs/* debe devolver 404 en vez de renderizar en español.
export function generateStaticParams() {
  return Object.keys(competitors).map((slug) => ({
    locale: routing.defaultLocale,
    competitor: slug,
  }));
}

export const dynamicParams = false;

// ─── generateMetadata ─────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ competitor: string }>;
}): Promise<Metadata> {
  const { competitor } = await params;
  const data: Competitor | undefined = competitors[competitor as CompetitorSlug];
  if (!data) return {};

  return {
    title: { absolute: data.metaTitle },
    description: data.metaDescription,
    alternates: { canonical: data.canonical },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: data.canonical,
      images: [
        {
          url: `https://agenditapp.com/og?title=vs+${encodeURIComponent(data.name)}&subtitle=Comparativa+AgenditApp+2026&tag=Comparativas`,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function VsPage({
  params,
}: {
  params: Promise<{ competitor: string }>;
}) {
  const { competitor } = await params;
  const data: Competitor | undefined = competitors[competitor as CompetitorSlug];
  if (!data) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: data.metaTitle,
    description: data.metaDescription,
    url: data.canonical,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, faqSchema]) }}
      />
      <PageHeader />

      <main className="min-h-screen pt-28 pb-16">
        <div className="max-w-3xl mx-auto px-6 py-12">

          {/* Breadcrumb */}
          <nav className="mb-8 text-sm text-muted" aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 flex-wrap">
              <li><Link href="/" className="hover:text-brand transition-colors">Inicio</Link></li>
              <li aria-hidden="true" className="text-muted/50">/</li>
              <li className="text-heading">AgenditApp vs {data.name}</li>
            </ol>
          </nav>

          {/* Header */}
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/8 border border-brand/20 text-brand text-[11px] font-semibold tracking-wider uppercase mb-4">
              Comparativa 2026
            </span>
            <h1 className="text-3xl sm:text-4xl font-semibold text-heading mb-3">
              AgenditApp vs {data.name}
            </h1>
            <p className="text-body leading-relaxed text-lg">{data.tagline}</p>
          </div>

          {/* Intro */}
          <div className="bg-bg-card border border-brand/10 rounded-[20px] p-6 sm:p-8 mb-8" style={{ boxShadow: "var(--shadow-card)" }}>
            <p className="text-body leading-relaxed">{data.intro}</p>
          </div>

          {/* Pain point */}
          <div className="bg-brand/6 border border-brand/15 rounded-[14px] px-6 py-5 mb-10">
            <p className="text-[11px] font-bold text-brand uppercase tracking-wider mb-2">
              {data.painTitle ?? `Lo que escuchamos de negocios que migran desde ${data.name}`}
            </p>
            <p className="text-sm text-body leading-relaxed">{data.pain}</p>
          </div>

          {/* Comparison table */}
          <section className="mb-12" aria-labelledby="tabla-comparativa">
            <h2 id="tabla-comparativa" className="text-2xl font-semibold text-heading mb-6">
              Comparativa de funcionalidades
            </h2>
            <div className="overflow-x-auto rounded-[20px] border border-brand/10" style={{ boxShadow: "var(--shadow-card)" }}>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-brand/6">
                    <th className="text-left px-5 py-3.5 font-semibold text-muted text-xs uppercase tracking-wider">Funcionalidad</th>
                    <th className="text-left px-5 py-3.5 font-semibold text-brand text-xs uppercase tracking-wider">AgenditApp</th>
                    <th className="text-left px-5 py-3.5 font-semibold text-muted text-xs uppercase tracking-wider">{data.name}</th>
                  </tr>
                </thead>
                <tbody>
                  {data.comparison.map((row, i) => (
                    <tr key={row.feature} className={`border-t border-brand/8 ${i % 2 === 1 ? "bg-brand/2" : ""}`}>
                      <td className="px-5 py-3.5 font-medium text-heading">{row.feature}</td>
                      <td className="px-5 py-3.5 text-body">{row.agendit}</td>
                      <td className="px-5 py-3.5 text-muted">{row.competitor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {data.sources && (
              <p className="mt-3 text-xs text-muted leading-relaxed">
                Datos de {data.name} consultados en {data.sources.checked}:{" "}
                {data.sources.items.map((src, i) => (
                  <span key={src.url}>
                    {i > 0 && " · "}
                    <a href={src.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand">
                      {src.label}
                    </a>
                  </span>
                ))}
                . Pueden cambiar: confírmalos en su sitio.
              </p>
            )}
          </section>

          {/* Por qué cambiar */}
          <section className="mb-12" aria-labelledby="por-que">
            <h2 id="por-que" className="text-2xl font-semibold text-heading mb-6">
              ¿Por qué cambiar a AgenditApp?
            </h2>
            <ul className="flex flex-col gap-3">
              {data.whySwitch.map((reason, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-brand text-[10px] font-bold"
                    style={{ background: "color-mix(in srgb, var(--brand) 12%, transparent)" }}
                  >
                    ✓
                  </span>
                  <span className="text-body leading-relaxed">{reason}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* CTA */}
          <div className="bg-bg-card border border-brand/10 rounded-[20px] px-6 py-8 mb-12 text-center" style={{ boxShadow: "var(--shadow-card)" }}>
            <h2 className="text-xl font-semibold text-heading mb-2">
              Prueba AgenditApp gratis — 7 días con todo incluido
            </h2>
            <p className="text-sm text-muted mb-6">
              Sin tarjeta de crédito. Sin permanencia. Configuración asistida incluida.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="https://app.agenditapp.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Crear cuenta gratis
              </Link>
              <Link
                href="/precios"
                className="inline-flex items-center justify-center rounded-[12px] border border-brand/20 text-brand font-medium px-6 py-3 text-sm hover:bg-brand/6 transition-colors"
              >
                Ver planes y precios
              </Link>
            </div>
          </div>

          {/* FAQ */}
          <section aria-labelledby="faq-section">
            <h2 id="faq-section" className="text-2xl font-semibold text-heading mb-6">
              Preguntas frecuentes — AgenditApp vs {data.name}
            </h2>
            <dl className="flex flex-col gap-0">
              {data.faqs.map((faq) => (
                <div key={faq.q} className="border-b border-brand/10 py-6 last:border-0">
                  <dt className="font-semibold text-heading mb-2">{faq.q}</dt>
                  <dd className="text-sm text-body leading-relaxed">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Otras comparativas */}
          <div className="mt-12 pt-8 border-t border-brand/10">
            <p className="text-sm text-muted mb-4">Ver otras comparativas:</p>
            <div className="flex flex-wrap gap-2">
              {Object.values(competitors)
                .filter((c) => c.slug !== data.slug)
                .map((c) => (
                  <Link
                    key={c.slug}
                    href={`/vs/${c.slug}`}
                    className="text-sm text-brand hover:text-brand-hover border border-brand/20 rounded-[10px] px-3 py-1.5 hover:bg-brand/6 transition-colors"
                  >
                    AgenditApp vs {c.name}
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </main>

      <PageFooter />
    </>
  );
}
