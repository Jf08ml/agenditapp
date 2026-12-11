import type { Metadata } from "next";
import SchemaOrg from "../../../(landing)/components/seo/SchemaOrg";
import PageHeader from "../../../(landing)/components/ui/PageHeader";
import PageFooter from "../../../(landing)/components/ui/PageFooter";
import SectorPageContent from "../../../(landing)/components/ui/SectorPageContent";
import { routing } from "@/i18n/routing";

export const metadata: Metadata = {
  title: "Software para Gimnasios y Fitness | Reservas + WhatsApp",
  description:
    "Agendamiento online para entrenadores y gimnasios: sesiones personales, horarios por entrenador, paquetes prepagados y recordatorios por WhatsApp. Desde $12/mes.",
  alternates: { canonical: "https://agenditapp.com/sectores/gimnasios" },
  openGraph: {
    title: "Software para Gimnasios y Fitness | Reservas + WhatsApp",
    description:
      "Agendamiento online para entrenadores y gimnasios: sesiones personales, horarios por entrenador, paquetes prepagados y recordatorios por WhatsApp. Desde $12/mes.",
    url: "https://agenditapp.com/sectores/gimnasios",
    images: [{ url: "/og?title=Gimnasios%20y%20Fitness&subtitle=Software%20de%20Agendamiento%20%C2%B7%20AgenditApp&tag=Sector", width: 1200, height: 630, alt: "Software de Agendamiento para Gimnasios y Fitness — AgenditApp" }],
  },
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: "https://agenditapp.com" },
    { "@type": "ListItem", position: 2, name: "Sectores", item: "https://agenditapp.com/sectores" },
    { "@type": "ListItem", position: 3, name: "Gimnasios y Fitness", item: "https://agenditapp.com/sectores/gimnasios" },
  ],
};

const features = [
  { title: "Sesiones con entrenador", description: "Tus alumnos reservan su sesión con el entrenador que prefieren, desde el celular.", icon: "🏋️‍♀️" },
  { title: "Gestión de entrenadores", description: "Asigna horarios y clases a cada entrenador. Controla productividad y disponibilidad.", icon: "👨‍🏫" },
  { title: "Recordatorios de clases", description: "Notificaciones automáticas por WhatsApp para reducir ausencias y confirmar asistencia.", icon: "📲" },
  { title: "Reportes", description: "Ves qué servicios y qué horarios se reservan más, y cuánto genera cada entrenador.", icon: "📊" },
  { title: "Paquetes prepagados", description: "Vende paquetes de sesiones (por ejemplo, 12 entrenamientos) y el sistema descuenta cada una.", icon: "🎯" },
  { title: "Página web incluida", description: "Landing con horario de clases para que tus alumnos reserven online 24/7.", icon: "🌐" },
];

const FAQS = [
  { q: "¿Sirve para clases grupales con cupo limitado?", a: "Puedes agendar tus clases, pero hoy no hay límite automático de cupos ni lista de espera: cuándo cerrar una clase llena lo decides tú. Donde más se aprovecha es en entrenamiento personal, valoraciones y sesiones privadas." },
  { q: "¿Los alumnos pueden reservar desde el celular sin descargar nada?", a: "Sí. Abren tu enlace en el navegador, eligen entrenador, día y hora, y listo. No tienen que instalar nada." },
  { q: "¿Puedo tener varios entrenadores con horarios distintos?", a: "Sí. Cada entrenador tiene su propio horario y sus servicios, y el alumno escoge con quién quiere entrenar." },
  { q: "¿Puedo vender paquetes de entrenamientos?", a: "Sí. Con el plan Marca Propia vendes paquetes prepagados y el sistema descuenta cada sesión que el alumno usa." },
  { q: "¿Cuánto cuesta y hay permanencia?", a: "Los planes comienzan desde $12 USD al mes, sin permanencia, con recordatorios automáticos por WhatsApp para confirmar asistencia (hasta 50 citas al mes). Cancelas cuando quieras. El plan Esencial suma entrenadores ilimitados y WhatsApp sin tope." },
];

const INTRO = (
  <>
    <p>
      Con entrenamiento personal la agenda se enreda rápido: dos alumnos citados con el mismo entrenador a la misma hora, alumnos que reservan y no llegan, y horas enteras contestando &ldquo;¿tienes espacio mañana a las 6?&rdquo;. Y una hora de entrenamiento que queda vacía ya no se recupera.
    </p>
    <p>
      Con AgenditApp cada entrenador tiene su horario y el alumno reserva su sesión desde tu enlace. Le llega la confirmación y un recordatorio por <strong>WhatsApp</strong>, y si no puede ir cancela desde el mismo mensaje. Lo que todavía no hace es cerrar sola una clase grupal cuando se llena, así que donde más se aprovecha es en sesiones personales y valoraciones.
    </p>
    <p>
      Con el tiempo ves qué horarios se llenan y cuáles no, y a quién le conviene ofrecer un paquete de sesiones para que siga viniendo.
    </p>
  </>
);

export default function GimnasiosPage() {
  return (
    <>
      <SchemaOrg data={BREADCRUMB_SCHEMA} />
      <PageHeader />
      <SectorPageContent
        sectorName="Gimnasios y Fitness"
        icon="🏋️‍♀️"
        h1="Gimnasios y Fitness"
        description="Tus alumnos reservan su sesión con el entrenador que quieren, les llega el recordatorio por WhatsApp y tú ves la semana de todo el equipo."
        sectorIntro={INTRO}
        image={{ src: "/fotos/sector-gimnasios.webp", alt: "Entrenador personal corrigiendo la técnica de una alumna con mancuernas" }}
        features={features}
        featuresHeading="Todo para optimizar tu gimnasio"
        faqs={FAQS}
        relatedPosts={[
          { slug: "reducir-inasistencias-salon-belleza-whatsapp", title: "Cómo reducir las inasistencias con recordatorios automáticos por WhatsApp", readingTime: "8 min" },
          { slug: "mejores-apps-agendar-citas-colombia-2026", title: "Las 7 mejores apps para agendar citas en Colombia (2026)", readingTime: "10 min" },
        ]}
        relatedSectors={[
          { title: "Escuelas de Danza y Yoga", slug: "danza-yoga", icon: "💃", description: "Reserva de clases, talleres y gestión de instructores" },
          { title: "Nutricionistas", slug: "nutricion", icon: "🥗", description: "Consultas nutricionales y seguimiento de pacientes" },
          { title: "Tutores y Academias", slug: "tutorias", icon: "📚", description: "Sistema de reservas para clases particulares" },
        ]}
        ctaHeading="¿Listo para optimizar tu gimnasio?"
        ctaBody="Pruébalo 7 días con todo incluido. Sin tarjeta y sin permanencia."
      />
      <PageFooter />
    </>
  );
}

// Sin versión en inglés todavía: se genera solo para el locale por defecto
// y cualquier /en/* de esta ruta debe devolver 404 en vez de renderizar en español.
export function generateStaticParams() {
  return [{ locale: routing.defaultLocale }];
}

export const dynamicParams = false;
