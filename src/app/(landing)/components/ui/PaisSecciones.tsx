import Image from "next/image";
import { logoDe } from "../clientes";
import { respuestaDe } from "../encuesta";
import { CONTENIDO_PAISES, type CodigoPais } from "../paises/contenido";
import HandUnderline from "./HandUnderline";

// Secciones propias de cada página de país. Server components: el contenido
// llega en el HTML, que es lo que leen buscadores y asistentes de IA.
// Las páginas de país son solo en español, así que los textos van aquí.

const SERIF = {
  fontFamily: "var(--font-instrument-serif), Georgia, serif",
  fontStyle: "italic" as const,
  fontWeight: 400,
};

const ANTES: Record<string, string> = {
  papel: "agenda en papel",
  excel: "Excel",
  whatsapp: "WhatsApp a mano",
  otra_app: "otra app",
};

const MEJORAS: Record<string, string> = {
  mas_citas: "Más citas",
  menos_ausencias: "Menos inasistencias",
  ahorro_tiempo: "Ahorro de tiempo",
  mejor_organizacion: "Mejor organización",
  clientes_reservan_solos: "Sus clientes reservan solos",
  imagen_profesional: "Imagen más profesional",
};

const INASISTENCIAS: Record<string, string | null> = {
  mucho_menos: "Muchas menos inasistencias",
  algo_menos: "Menos inasistencias",
  igual: null,
};

function Inicial({ nombre }: { nombre: string }) {
  return (
    <span className="w-11 h-11 rounded-full bg-brand/10 text-brand font-semibold flex items-center justify-center shrink-0">
      {nombre.charAt(0)}
    </span>
  );
}

export function PaisClientes({ codigo }: { codigo: CodigoPais }) {
  const { pais, clientes } = CONTENIDO_PAISES[codigo];
  if (clientes.length === 0) return null;

  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-heading text-center mb-3">
          Negocios en {pais} que ya{" "}
          <HandUnderline style={SERIF}>agendan con AgenditApp</HandUnderline>
        </h2>
        <p className="text-body text-center max-w-2xl mx-auto mb-10">
          Clientes reales con plan activo. Lo que cuentan viene de su respuesta a nuestra
          encuesta de impacto, tal como la dieron.
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-center">
          {clientes.map((c) => {
            const logo = logoDe(c.nombre);
            const r = respuestaDe(c.nombre);
            const inasistencias = r ? INASISTENCIAS[r.noShows] : null;
            return (
              <li
                key={c.nombre}
                className="flex flex-col bg-bg-card border border-brand/10 rounded-[18px] p-6"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="flex items-center gap-3 mb-4">
                  {logo ? (
                    <Image
                      src={logo}
                      alt={`Logo de ${c.nombre}`}
                      width={44}
                      height={44}
                      className="w-11 h-11 rounded-full object-contain p-0.5 ring-1 ring-[#0F172A]/8 bg-white shrink-0"
                    />
                  ) : (
                    <Inicial nombre={c.nombre} />
                  )}
                  <div className="min-w-0">
                    <p className="font-semibold text-heading leading-tight">{c.nombre}</p>
                    <p className="text-xs text-muted mt-0.5">
                      {c.tipo ? `${c.tipo} · ` : ""}
                      {c.lugar}
                    </p>
                  </div>
                </div>

                {c.dato && <p className="text-xl font-bold text-brand mb-2">{c.dato}</p>}

                {r && (
                  <div className="text-sm text-body space-y-2">
                    <p>
                      Antes usaba <span className="font-medium text-heading">{ANTES[r.before] ?? r.before}</span>.
                      {inasistencias && (
                        <>
                          {" "}Hoy:{" "}
                          <span className="font-medium text-[#047857]">{inasistencias.toLowerCase()}</span>.
                        </>
                      )}
                    </p>
                    <ul className="flex flex-wrap gap-1.5">
                      {r.improved.map((m) => (
                        <li key={m} className="text-xs font-medium text-brand bg-brand/8 rounded-full px-2.5 py-1">
                          {MEJORAS[m] ?? m}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {c.cita && (
                  <p className="mt-4 pt-4 border-t border-brand/10 text-[15px] text-body" style={SERIF}>
                    &ldquo;{c.cita}&rdquo;
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function PaisLocal({ codigo }: { codigo: CodigoPais }) {
  const { local } = CONTENIDO_PAISES[codigo];
  return (
    <section className="py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-heading mb-5">{local.titulo}</h2>
        <div className="space-y-4 text-body leading-relaxed text-[16.5px]">
          {local.parrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PaisFaq({ codigo }: { codigo: CodigoPais }) {
  const { pais, faq } = CONTENIDO_PAISES[codigo];
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <section className="py-16 px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-semibold text-heading text-center mb-8">
          Preguntas frecuentes en {pais}
        </h2>
        <div className="flex flex-col gap-3">
          {faq.map(({ q, a }) => (
            <details
              key={q}
              className="group bg-bg-card border border-brand/10 rounded-[14px] px-5 py-4"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-medium text-heading">
                {q}
                <span className="text-brand text-xl leading-none transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-body leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
