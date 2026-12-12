import type { Metadata } from "next";
import SchemaOrg from "../../../(landing)/components/seo/SchemaOrg";
import PageHeader from "../../../(landing)/components/ui/PageHeader";
import PageFooter from "../../../(landing)/components/ui/PageFooter";
import SectorPageContent from "../../../(landing)/components/ui/SectorPageContent";
import { routing } from "@/i18n/routing";

export const metadata: Metadata = {
  title: "Software para Escuelas de Danza y Yoga | Clases + WhatsApp",
  description:
    "Agendamiento para escuelas de danza, yoga y pilates: clases grupales con cupo, horarios por instructor, paquetes de clases y recordatorios por WhatsApp. Desde $12/mes.",
  alternates: { canonical: "https://agenditapp.com/sectores/danza-yoga" },
  openGraph: {
    title: "Software para Escuelas de Danza y Yoga | Clases + WhatsApp",
    description:
      "Agendamiento para escuelas de danza, yoga y pilates: clases grupales con cupo, horarios por instructor, paquetes de clases y recordatorios por WhatsApp. Desde $12/mes.",
    url: "https://agenditapp.com/sectores/danza-yoga",
    images: [{ url: "/og?title=Danza%20y%20Yoga&subtitle=Software%20de%20Agendamiento%20%C2%B7%20AgenditApp&tag=Sector", width: 1200, height: 630, alt: "Software de Agendamiento para Escuelas de Danza y Yoga — AgenditApp" }],
  },
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: "https://agenditapp.com" },
    { "@type": "ListItem", position: 2, name: "Sectores", item: "https://agenditapp.com/sectores" },
    { "@type": "ListItem", position: 3, name: "Danza y Yoga", item: "https://agenditapp.com/sectores/danza-yoga" },
  ],
};

const features = [
  { title: "Clases con cupo", description: "Defines cuántos alumnos caben en cada clase y el precio por persona. Tus alumnos reservan su lugar desde el celular.", icon: "💃" },
  { title: "Recordatorios de clases", description: "Notificaciones por WhatsApp para confirmar asistencia y reducir ausencias.", icon: "🔔" },
  { title: "Gestión de instructores", description: "Asigna clases y horarios a cada instructor. Controla disponibilidad y especialidades.", icon: "👩‍🏫" },
  { title: "Reportes", description: "Ves qué clases y qué horarios se reservan más, y qué instructor tiene más alumnos.", icon: "📊" },
  { title: "Paquetes de clases", description: "Vende paquetes prepagados (por ejemplo, 8 clases al mes) y el sistema descuenta cada clase que se toma.", icon: "🎟️" },
  { title: "Página web incluida", description: "Landing con tu horario de clases para que los alumnos reserven directamente.", icon: "🌐" },
];

const FAQS = [
  { q: "¿Sirve para clases grupales con cupo limitado?", a: "Sí. En el módulo de Clases defines cuántas personas caben en cada clase y el precio por persona, y tus alumnos reservan su lugar desde tu página. Espacio Mosaico, en Chile, organiza así sus clases grupales e individuales de yoga, pilates y danza. Lo que no hay por ahora es lista de espera." },
  { q: "¿Puedo vender paquetes de clases?", a: "Sí. Con el plan Marca Propia vendes paquetes prepagados, por ejemplo 8 clases al mes, y el sistema descuenta cada clase que el alumno toma." },
  { q: "¿Los alumnos pueden cancelar si no pueden ir?", a: "Sí. El recordatorio de WhatsApp les deja confirmar o cancelar con un toque, y ese horario vuelve a quedar libre en tu agenda." },
  { q: "¿Se pueden gestionar múltiples instructores con horarios distintos?", a: "Sí. Cada instructor tiene su propio perfil, horario y clases asignadas. Los alumnos pueden filtrar por instructor al momento de reservar." },
  { q: "¿Hay permanencia o contrato mínimo?", a: "No. AgenditApp es mes a mes, sin permanencia. Puedes cancelar cuando quieras sin trámites ni penalizaciones." },
];

const INTRO = (
  <>
    <p>
      En una escuela de danza o de yoga la agenda se mueve toda la semana: alumnos que avisan a última hora que no van, otros que quieren recuperar la clase, y gente nueva que pregunta por una clase de prueba. Si todo eso pasa por el cuaderno y el chat de WhatsApp, cuesta saber quién viene y quién no.
    </p>
    <p>
      Con AgenditApp creas cada clase con su duración, su precio por persona y su cupo. El alumno reserva su lugar desde tu enlace, le llega la confirmación por WhatsApp y un recordatorio antes de la clase, y si no puede ir cancela desde el mismo mensaje. Las clases particulares y de prueba se agendan como una cita normal.
    </p>
    <p>
      Si tienes varios instructores y estilos (ballet, urbano, contemporáneo, hatha yoga, pilates), cada instructor tiene su propio horario. En el panel ves la semana de todos y qué instructor está más ocupado.
    </p>
  </>
);

export default function DanzaYogaPage() {
  return (
    <>
      <SchemaOrg data={BREADCRUMB_SCHEMA} />
      <PageHeader />
      <SectorPageContent
        sectorName="Escuelas de Danza y Yoga"
        icon="💃"
        h1="Escuelas de Danza y Yoga"
        description="Tus alumnos reservan su lugar en cada clase desde el celular, con cupo por clase, les llega el recordatorio por WhatsApp y tú ves la semana de cada instructor en un solo lugar."
        sectorIntro={INTRO}
        image={{ src: "/fotos/sector-yoga.webp", alt: "Clase de yoga en un estudio con ventanales, vista desde el fondo del salón" }}
        features={features}
        featuresHeading="Todo para tu escuela de danza y yoga"
        faqs={FAQS}
        relatedPosts={[
          { slug: "primeros-clientes-salon-belleza-barberia", title: "Cómo conseguir los primeros 100 clientes para tu negocio de servicios", readingTime: "10 min" },
          { slug: "mejores-apps-agendar-citas-colombia-2026", title: "Las 7 mejores apps para agendar citas en Colombia (2026)", readingTime: "10 min" },
        ]}
        relatedSectors={[
          { title: "Gimnasios y Fitness", slug: "gimnasios", icon: "🏋️‍♀️", description: "Reservas de clases y entrenamiento personal" },
          { title: "Profesores de Música", slug: "musica", icon: "🎸", description: "Agenda de clases particulares y talleres musicales" },
          { title: "Tutores y Academias", slug: "tutorias", icon: "📚", description: "Sistema de reservas para clases particulares" },
        ]}
        ctaHeading="¿Listo para profesionalizar tu escuela?"
        ctaBody="Únete a escuelas de danza y yoga que ya confían en AgenditApp para gestionar sus clases."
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
