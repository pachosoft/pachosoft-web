import Link from "next/link";

export const metadata = {
  title: "Servicios — Pachosoft",
  description:
    "Software a la medida, asesoría contable y capacitaciones para empresas colombianas.",
};

const servicios = [
  {
    id: "software",
    titulo: "Software a la medida",
    descripcion:
      "Desarrollamos aplicaciones móviles, automatizaciones de Excel/VBA y herramientas Python que se adaptan exactamente a tu proceso. No te obligamos a cambiar la forma como trabajas: el software se adapta a ti.",
    items: [
      {
        nombre: "Apps móviles con Flutter",
        detalle:
          "Aplicaciones Android e iOS para captura de datos en planta, gestión de inventarios, control de producción, asistencia, ventas en ruta y más.",
      },
      {
        nombre: "Automatización Excel con VBA",
        detalle:
          "Macros que automatizan tareas repetitivas: consolidación de información, generación de reportes, importación de extractos bancarios, integración con TNS.",
      },
      {
        nombre: "Aplicaciones Python",
        detalle:
          "Sistemas de escritorio para procesamiento masivo de datos, generación de estados financieros NIIF, análisis y exportación a Excel/PDF.",
      },
      {
        nombre: "Integraciones con TNS",
        detalle:
          "Lectura, transformación e importación de datos al sistema contable TNS. Generación de archivos planos para cargas masivas.",
      },
    ],
  },
  {
    id: "asesoria",
    titulo: "Asesoría contable",
    descripcion:
      "Acompañamiento profesional de contador público con experiencia en normativa colombiana. Especializados en pymes, comercio, manufactura e industria.",
    items: [
      {
        nombre: "Cumplimiento DIAN",
        detalle:
          "Declaraciones de IVA, retención en la fuente, renta, ICA y demás obligaciones tributarias. Preparación y presentación oportuna.",
      },
      {
        nombre: "NIIF para Pymes",
        detalle:
          "Preparación de estados financieros bajo NIIF: ESF, ERI, ECP, ORI, flujo de efectivo (directo e indirecto), notas a los estados.",
      },
      {
        nombre: "Conciliaciones y revisión",
        detalle:
          "Conciliaciones bancarias, revisión de cuentas por cobrar/pagar, análisis de cartera, depuración contable.",
      },
      {
        nombre: "Análisis financiero",
        detalle:
          "Indicadores de liquidez, rentabilidad, endeudamiento. Diagnóstico financiero para toma de decisiones gerenciales.",
      },
    ],
  },
  {
    id: "capacitaciones",
    titulo: "Capacitaciones",
    descripcion:
      "Formación práctica para tu equipo en herramientas contables y tecnológicas. Diseñamos cursos a la medida de tu empresa, con casos reales colombianos.",
    items: [
      {
        nombre: "Excel avanzado y VBA",
        detalle:
          "Tablas dinámicas, funciones avanzadas, Power Query, dashboards. Iniciación a VBA para automatizar tareas repetitivas.",
      },
      {
        nombre: "Manejo de TNS",
        detalle:
          "Operación del software contable TNS: cargue de terceros, comprobantes, generación de reportes, cierres mensuales.",
      },
      {
        nombre: "Reformas tributarias",
        detalle:
          "Actualización sobre las últimas reformas y novedades tributarias colombianas. Aplicación práctica al día a día contable.",
      },
      {
        nombre: "NIIF aplicadas",
        detalle:
          "Talleres prácticos de aplicación de NIIF para Pymes. Casos colombianos reales, no solo teoría.",
      },
    ],
  },
];

export default function ServiciosPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white tracking-tight">
            Nuestros <span className="brand-gradient-text">servicios</span>
          </h1>
          <p className="mt-6 text-lg text-navy-300 max-w-2xl mx-auto leading-relaxed">
            Tres líneas de servicio complementarias para potenciar tu empresa.
            Tecnología que entiende tu contabilidad.
          </p>
        </div>
      </section>

      {/* Servicios detallados */}
      {servicios.map((servicio, idx) => (
        <section
          key={servicio.id}
          id={servicio.id}
          className={`py-16 ${idx % 2 === 0 ? "bg-navy-950" : ""}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Header del servicio */}
              <div className="lg:col-span-1">
                <div className="lg:sticky lg:top-24">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand/20 text-brand text-xs font-semibold rounded-full mb-4">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                    {servicio.titulo}
                  </h2>
                  <p className="text-navy-300 leading-relaxed">
                    {servicio.descripcion}
                  </p>
                  <Link
                    href="/contacto"
                    className="inline-flex items-center gap-2 mt-6 text-brand hover:text-brand-400 font-semibold transition-colors"
                  >
                    Solicitar cotización
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>

              {/* Items del servicio */}
              <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                {servicio.items.map((item) => (
                  <div
                    key={item.nombre}
                    className="glass-card rounded-xl p-6"
                  >
                    <h3 className="text-white font-bold mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-brand rounded-full" />
                      {item.nombre}
                    </h3>
                    <p className="text-navy-400 text-sm leading-relaxed">
                      {item.detalle}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            ¿No estás seguro qué servicio necesitas?
          </h2>
          <p className="text-navy-400 mb-8">
            Agendemos una conversación inicial sin compromiso. Diagnostiquemos
            tu necesidad y te recomendamos la mejor solución.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand text-white font-semibold rounded-lg hover:bg-brand-600 transition-all hover:scale-105"
          >
            Hablemos
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
