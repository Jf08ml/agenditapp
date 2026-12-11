// Contenido propio de cada página de país (/mx, /cl, /ar, /es, /cr, /ec, /pe).
// Las páginas compartían plantilla y solo cambiaba el nombre del país; esto es
// lo que las hace únicas para buscadores y asistentes de IA.
//
// Reglas:
// - Clientes: solo negocios con plan de pago que dieron permiso y ya aparecen
//   en la home (ver clientes.ts y encuesta.ts). Si un país no tiene, la sección
//   no se muestra: nunca inventar.
// - Pagos: la única forma de cobro que funciona en todos los países es el
//   comprobante de transferencia (sin comisión). Mercado Pago está integrado,
//   pero su disponibilidad depende del país: no afirmarla.
// - Funciones: solo las que están en messages/es-419/Funcionalidades.json.

export type CodigoPais = "mx" | "cl" | "ar" | "es" | "cr" | "ec" | "pe" | "us";

export type ClientePais = {
  /** Debe coincidir con CLIENTES (logo) y, si respondió, con RESPUESTAS. */
  nombre: string;
  lugar: string;
  tipo?: string;
  /** Cifra real del negocio (de CasosDeExito), si la hay. */
  dato?: string;
  /** Frase real del negocio, tal como la dio. */
  cita?: string;
};

export type ContenidoPais = {
  pais: string;
  /** Cómo se dice "cita" en el país. */
  palabraCita: string;
  local: { titulo: string; parrafos: string[] };
  /** Medios de transferencia habituales, para el comprobante. */
  transferencias: string;
  clientes: ClientePais[];
  faq: { q: string; a: string }[];
};

const MONEDA_USD =
  "Los planes se pagan en dólares (USD): Básico $12, Esencial $20 y Marca Propia $30 al mes, sin permanencia y sin comisiones por cita.";

function pagosFaq(pais: string, transferencias: string) {
  return {
    q: `¿Puedo cobrar un anticipo al reservar en ${pais}?`,
    a: `Sí, en los planes Básico, Esencial y Marca Propia puedes pedir un abono o el pago completo al reservar. Tu cliente paga por ${transferencias} y sube el comprobante; tú lo confirmas desde el panel, sin comisión por transacción. AgenditApp también tiene Mercado Pago integrado: escríbenos para confirmar si está disponible para tu cuenta en ${pais}.`,
  };
}

function whatsappFaq(pais: string, palabra: string) {
  return {
    q: `¿Los mensajes salen desde mi número de WhatsApp en ${pais}?`,
    a: `Sí. La confirmación de cada ${palabra} y los recordatorios salen desde el número de WhatsApp Business de tu negocio, no desde un número genérico. Tus clientes pueden confirmar o cancelar respondiendo el mismo mensaje.`,
  };
}

export const CONTENIDO_PAISES: Record<CodigoPais, ContenidoPais> = {
  mx: {
    pais: "México",
    palabraCita: "cita",
    local: {
      titulo: "Hecho para cómo se agenda en México",
      parrafos: [
        "De Tijuana a Mérida, la mayoría de las estéticas, barberías, consultorios y estudios de uñas agenda por WhatsApp: el cliente escribe, alguien revisa la libreta y contesta cuando puede. Mientras tanto, la persona ya le escribió a otro lugar.",
        "Con AgenditApp tus clientes ven tus horarios libres y reservan solos desde tu página, a cualquier hora. Tú recibes la notificación y ellos su confirmación por WhatsApp, desde tu número.",
      ],
    },
    transferencias: "SPEI o depósito",
    clientes: [
      { nombre: "Sináptica", lugar: "Mérida, Yucatán", tipo: "Clínica de neurodesarrollo", dato: "+2.000 citas gestionadas", cita: "¡Me encanta el apartado de analíticas!" },
      { nombre: "Soylashista", lugar: "Cuautitlán Izcalli, Estado de México", tipo: "Estudio de pestañas" },
      { nombre: "TECE", lugar: "Tijuana, Baja California" },
    ],
    faq: [
      whatsappFaq("México", "cita"),
      pagosFaq("México", "SPEI o depósito"),
      { q: "¿En qué moneda se pagan los planes?", a: MONEDA_USD },
      { q: "¿Funciona para consultorios y clínicas, no solo para estéticas?", a: "Sí. En México lo usan desde estudios de pestañas hasta clínicas de neurodesarrollo. Puedes configurar servicios con su duración, varios profesionales con horarios propios y un historial por paciente o cliente." },
    ],
  },

  cl: {
    pais: "Chile",
    palabraCita: "hora",
    local: {
      titulo: "Para que tus clientes agenden su hora solos",
      parrafos: [
        "En Chile nadie \"saca una cita\": se agenda una hora. Y casi siempre por WhatsApp o Instagram, esperando que alguien responda. AgenditApp convierte esa conversación en una página donde tus clientes ven las horas disponibles y reservan en segundos.",
        "Funciona igual de bien para un centro de bienestar con clases grupales en Quilpué que para un centro en Puerto Montt: cada profesional con su agenda, sus servicios y sus horarios.",
      ],
    },
    transferencias: "transferencia bancaria",
    clientes: [
      { nombre: "Espacio Mosaico", lugar: "Quilpué, Valparaíso", tipo: "Centro de bienestar", dato: "100% de las reservas son online" },
      { nombre: "Patagonia Desarrollo Integral", lugar: "Puerto Montt, Los Lagos" },
    ],
    faq: [
      whatsappFaq("Chile", "hora"),
      pagosFaq("Chile", "transferencia bancaria"),
      { q: "¿En qué moneda se pagan los planes?", a: MONEDA_USD },
      { q: "¿Sirve para clases grupales como yoga o pilates?", a: "Sí. Espacio Mosaico, en Quilpué, organiza con AgenditApp sus clases grupales e individuales de yoga, pilates y danza, y el 100% de sus reservas llegan online." },
    ],
  },

  ar: {
    pais: "Argentina",
    palabraCita: "turno",
    local: {
      titulo: "Que tus clientes saquen turno sin escribirte",
      parrafos: [
        "En Argentina el turno se pide por WhatsApp y se anota a mano. Funciona hasta que tenés la agenda llena y los mensajes se acumulan: ahí se pierden turnos y clientes.",
        "Con AgenditApp tus clientes sacan turno desde tu página a cualquier hora, reciben la confirmación por WhatsApp desde tu número y un recordatorio antes de venir. Vos solo mirás la agenda.",
      ],
    },
    transferencias: "transferencia o alias",
    clientes: [
      { nombre: "Oriana Centro de Estética", lugar: "Henderson, Buenos Aires", tipo: "Centro de estética", dato: "+1.500 turnos gestionados", cita: "Noto que a mis clientes les queda muy práctico reservar con el asistente de IA." },
      { nombre: "LZ Nails", lugar: "Argentina", tipo: "Estudio de uñas" },
    ],
    faq: [
      whatsappFaq("Argentina", "turno"),
      pagosFaq("Argentina", "transferencia o alias"),
      { q: "¿En qué moneda se pagan los planes?", a: MONEDA_USD },
      { q: "¿Mis clientes pueden sacar turno fuera de horario?", a: "Sí. La página de reservas está disponible 24/7: tus clientes eligen servicio, profesional y horario libre, y el turno queda agendado sin que tengas que responder." },
    ],
  },

  es: {
    pais: "España",
    palabraCita: "cita",
    local: {
      titulo: "Reservas online sin comisiones para tu centro en España",
      parrafos: [
        "En España muchos centros de estética, peluquerías y estudios de uñas ya conocen los marketplaces de reservas, que cobran comisión por cada cliente que te traen. AgenditApp es distinto: tu propia página de reservas, con tu marca, y una cuota fija sin comisión por cita.",
        "Tus clientes reservan desde tu página o tu Instagram y reciben la confirmación y el recordatorio por WhatsApp, desde el número de tu negocio. Ya lo usan centros en Gijón y otras ciudades.",
      ],
    },
    transferencias: "transferencia o Bizum",
    clientes: [
      { nombre: "Nails Club", lugar: "Gijón, Asturias", tipo: "Estudio de uñas" },
      { nombre: "Mimos para Ti", lugar: "España" },
    ],
    faq: [
      whatsappFaq("España", "cita"),
      pagosFaq("España", "transferencia o Bizum"),
      { q: "¿En qué moneda se pagan los planes?", a: MONEDA_USD },
      { q: "¿Cobráis comisión por cada reserva?", a: "No. Pagas una cuota mensual fija y recibes todas las reservas que necesites, sin comisión por cita y sin límite de reservas." },
    ],
  },

  cr: {
    pais: "Costa Rica",
    palabraCita: "cita",
    local: {
      titulo: "De San José a San Ramón, la agenda trabaja sola",
      parrafos: [
        "En Costa Rica casi todo se coordina por WhatsApp, y las citas no son la excepción. El problema es responder a todos a tiempo mientras atiendes al cliente que tienes enfrente.",
        "Con AgenditApp tus clientes reservan solos desde tu página y reciben la confirmación y el recordatorio por WhatsApp. Si cobras un adelanto por SINPE Móvil, el cliente sube el comprobante y tú lo confirmas desde el panel.",
      ],
    },
    transferencias: "SINPE Móvil o transferencia",
    clientes: [
      { nombre: "Vivi Barrantes Studio", lugar: "San Ramón, Alajuela" },
      { nombre: "Sermed Empresarial del Norte", lugar: "San José" },
      { nombre: "Cutz Barber", lugar: "Costa Rica", tipo: "Barbería" },
    ],
    faq: [
      whatsappFaq("Costa Rica", "cita"),
      pagosFaq("Costa Rica", "SINPE Móvil o transferencia"),
      { q: "¿En qué moneda se pagan los planes?", a: MONEDA_USD },
      { q: "¿Sirve para mi tipo de negocio?", a: "Si trabajas con citas, sí. En Costa Rica lo usan barberías, estudios de belleza y empresas de servicios. Cada negocio configura sus servicios, sus profesionales y sus horarios." },
    ],
  },

  ec: {
    pais: "Ecuador",
    palabraCita: "cita",
    local: {
      titulo: "Agenda online pensada para negocios en Ecuador",
      parrafos: [
        "En Quito, Guayaquil o Cuenca, la mayoría de barberías, salones y consultorios todavía responde cada reserva a mano por WhatsApp. AgenditApp te da una página donde tus clientes ven tus horarios libres y agendan solos, a cualquier hora.",
        "Como en Ecuador se usa el dólar, el precio que ves es el que pagas: sin conversiones ni sorpresas en la tarjeta.",
      ],
    },
    transferencias: "transferencia o depósito",
    clientes: [],
    faq: [
      whatsappFaq("Ecuador", "cita"),
      pagosFaq("Ecuador", "transferencia o depósito"),
      { q: "¿En qué moneda se pagan los planes?", a: "En dólares, la misma moneda de Ecuador: Básico $12, Esencial $20 y Marca Propia $30 al mes, sin permanencia y sin comisiones por cita." },
      { q: "¿Necesito instalar algo?", a: "No. AgenditApp funciona en la web: administras tu agenda desde el celular, la tablet o el computador, y tus clientes reservan desde tu página sin descargar ninguna app." },
    ],
  },

  pe: {
    pais: "Perú",
    palabraCita: "cita",
    local: {
      titulo: "Para negocios de Lima, Arequipa y todo el Perú",
      parrafos: [
        "En Perú las reservas llegan por WhatsApp e Instagram, y los adelantos por Yape o Plin. Coordinar todo eso a mano se come horas de tu día.",
        "Con AgenditApp tus clientes reservan solos desde tu página, reciben la confirmación por WhatsApp desde tu número y, si pides adelanto, suben la captura del Yape o la transferencia para que la confirmes desde el panel.",
      ],
    },
    transferencias: "Yape, Plin o transferencia",
    clientes: [{ nombre: "Exclusiva Estudio", lugar: "Arequipa" }],
    faq: [
      whatsappFaq("Perú", "cita"),
      pagosFaq("Perú", "Yape, Plin o transferencia"),
      { q: "¿En qué moneda se pagan los planes?", a: MONEDA_USD },
      { q: "¿Mis clientes tienen que descargar una app para reservar?", a: "No. Reservan desde tu página web (tu-negocio.agenditapp.com o tu propio dominio en Marca Propia), desde el celular y sin descargar ninguna app." },
    ],
  },
  us: {
    pais: "Estados Unidos",
    palabraCita: "cita",
    local: {
      titulo: "En español, en dólares y por WhatsApp",
      parrafos: [
        "En Miami, Houston, Los Ángeles o Nueva York, muchos salones, barberías y estéticas latinas trabajan con clientes que prefieren escribir por WhatsApp y en español. La mayoría de los sistemas de reservas de Estados Unidos están pensados en inglés y por SMS.",
        "AgenditApp está hecho en español: tu panel, tu página de reservas y los mensajes de WhatsApp, que además puedes editar con el tono de tu negocio. Los planes se pagan en dólares, sin permanencia y sin comisión por cita.",
      ],
    },
    transferencias: "Zelle o transferencia",
    clientes: [],
    faq: [
      {
        q: "¿AgenditApp está en español?",
        a: "Sí. El panel para administrar tu negocio, tu página de reservas y los mensajes de WhatsApp están en español. Los textos de los mensajes son editables, así que puedes adaptarlos a tus clientes.",
      },
      whatsappFaq("Estados Unidos", "cita"),
      pagosFaq("Estados Unidos", "Zelle o transferencia"),
      { q: "¿En qué moneda se pagan los planes?", a: MONEDA_USD },
    ],
  },
};
