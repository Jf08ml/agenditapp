// Respuestas reales a la encuesta de impacto de la app (diciembre 2026), de
// negocios con plan de pago que dieron permiso para aparecer. Se muestran tal
// como las dieron, también las neutras. El lugar y el comentario vienen de las
// traducciones (CasosDeExito.survey.items), combinados por índice.
export type Respuesta = {
  nombre: string;
  before: string;
  noShows: "mucho_menos" | "algo_menos" | "igual";
  improved: string[];
};

export const RESPUESTAS: Respuesta[] = [
  { nombre: "Vivi Barrantes Studio", before: "whatsapp", noShows: "mucho_menos", improved: ["mas_citas", "mejor_organizacion", "menos_ausencias", "ahorro_tiempo", "clientes_reservan_solos", "imagen_profesional"] },
  { nombre: "Sermed Empresarial del Norte", before: "otra_app", noShows: "mucho_menos", improved: ["menos_ausencias", "ahorro_tiempo", "mejor_organizacion", "imagen_profesional"] },
  { nombre: "New York Barber Luxury", before: "papel", noShows: "mucho_menos", improved: ["mas_citas"] },
  { nombre: "Casa de Belleza V y G", before: "otra_app", noShows: "mucho_menos", improved: ["mejor_organizacion"] },
  { nombre: "Cutz Barber", before: "otra_app", noShows: "algo_menos", improved: ["imagen_profesional"] },
  { nombre: "Exclusiva Estudio", before: "whatsapp", noShows: "algo_menos", improved: ["mejor_organizacion", "clientes_reservan_solos", "imagen_profesional"] },
  { nombre: "LZ Nails", before: "otra_app", noShows: "algo_menos", improved: ["mejor_organizacion", "ahorro_tiempo", "clientes_reservan_solos", "imagen_profesional"] },
  { nombre: "Soylashista", before: "otra_app", noShows: "algo_menos", improved: ["mejor_organizacion", "imagen_profesional", "ahorro_tiempo"] },
  { nombre: "TECE", before: "papel", noShows: "algo_menos", improved: ["imagen_profesional", "mejor_organizacion", "ahorro_tiempo"] },
  { nombre: "Nails Club", before: "otra_app", noShows: "algo_menos", improved: ["ahorro_tiempo"] },
  { nombre: "Camilash Studio", before: "otra_app", noShows: "algo_menos", improved: ["mejor_organizacion"] },
  { nombre: "Vitalidad & Bienestar", before: "excel", noShows: "algo_menos", improved: ["mejor_organizacion", "imagen_profesional"] },
  { nombre: "Mimos para Ti", before: "otra_app", noShows: "igual", improved: ["mejor_organizacion", "clientes_reservan_solos"] },
  { nombre: "Patagonia Desarrollo Integral", before: "otra_app", noShows: "igual", improved: ["mejor_organizacion"] },
];

export function respuestaDe(nombre: string): Respuesta | undefined {
  return RESPUESTAS.find((r) => r.nombre === nombre);
}
