import Link from "next/link";

export const metadata = {
  title: "Portafolio — Pachosoft",
  description:
    "Casos reales de software contable y empresarial desarrollados por Pachosoft.",
};

const proyectos = [
  {
    id: "produccion-plus",
    titulo: "Producción+",
    cliente: "Industria textil",
    descripcion:
      "App móvil para captura y liquidación de producción por destajo. Reduce el tiempo de liquidación de 3 días a minutos.",
    tags: ["Flutter", "Supabase", "Android", "PostgreSQL"],
    destacado: true,
    href: "/produccion-plus",
    metrics: [
      { label: "Operarios", value: "20+" },
      { label: "Ahorro tiempo", value: "95%" },
    ],
  },
  {
    id: "consulta-terceros",
    titulo: "Consulta Terceros DIAN",
    cliente: "Múltiples empresas",
    descripcion:
      "Sistema VBA Excel de 6 macros que procesa facturas electrónicas de la DIAN y genera archivos de carga de terceros para TNS con 212 columnas completas.",
    tags: ["VBA", "Excel", "TNS", "DIAN"],
  },
  {
    id: "estados-niif",
    titulo: "Generador Estados Financieros NIIF",
    cliente: "Pyme contable",
    descripcion:
      "Aplicación VBA Excel que genera 6 hojas de estados financieros comparativos NIIF (ESF, ERI, ECP, ORI, Flujo Directo e Indirecto) desde balance de prueba.",
    tags: ["VBA", "Excel", "NIIF"],
  },
  {
    id: "transferencias-pdf",
    titulo: "Sistema de Transferencias Bancarias",
    cliente: "Grupo empresarial",
    descripcion:
      "Generación automática de archivos de dispersión bancaria multi-empresa con creación de PDFs individuales de comprobantes.",
    tags: ["VBA", "Excel", "Multi-empresa"],
  },
  {
    id: "gestor-contable",
    titulo: "Gestor Contable y Tributario",
    cliente: "Pyme servicios",
    descripcion:
      "Aplicación Python de escritorio para gestión contable, generación de estados financieros, módulo de nómina y reportes tributarios.",
    tags: ["Python", "SQLite", "Desktop"],
  },
  {
    id: "ugpp-nomina",
    titulo: "Módulo UGPP y Nómina",
    cliente: "Empresa manufacturera",
    descripcion:
      "Procesamiento de datos de nómina para UGPP, consolidación de bases de datos y generación masiva de certificados F220 en PDF.",
    tags: ["VBA", "PDF", "UGPP"],
  },
];

export default function PortafolioPage() {
  const destacado = proyectos.find((p) => p.destacado);
  const otros = proyectos.filter((p) => !p.destacado);

  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white tracking-tight">
            Nuestro <span className="brand-gradient-text">portafolio</span>
          </h1>
          <p className="mt-6 text-lg text-navy-300 max-w-2xl mx-auto leading-relaxed">
            Una selección de proyectos reales entregados a empresas colombianas.
            Cada uno resolvió un problema concreto del cliente.
          </p>
        </div>
      </section>

      {/* Proyecto destacado */}
      {destacado && (
        <section className="pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href={destacado.href || "#"}>
              <div className="group bg-gradient-to-br from-navy-800 to-navy-900 border border-navy-700 hover:border-brand/50 rounded-3xl overflow-hidden transition-all hover:scale-[1.01]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 md:p-12">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand/20 text-brand text-xs font-semibold rounded-full mb-4">
                      PROYECTO DESTACADO
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
                      {destacado.titulo}
                    </h2>
                    <p className="text-brand text-sm mb-4">{destacado.cliente}</p>
                    <p className="text-navy-300 leading-relaxed mb-6">
                      {destacado.descripcion}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {destacado.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-navy-800 text-navy-300 text-xs rounded-md border border-navy-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {destacado.metrics && (
                      <div className="grid grid-cols-2 gap-6 mb-6">
                        {destacado.metrics.map((m) => (
                          <div key={m.label}>
                            <div className="text-2xl font-bold brand-gradient-text">
                              {m.value}
                            </div>
                            <div className="text-xs text-navy-400 mt-1">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="inline-flex items-center gap-2 text-brand font-semibold">
                      Ver caso completo
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>

                  {/* Mockup celular */}
                  <div className="relative flex justify-center">
                    <div className="w-64 h-[480px] bg-navy-950 rounded-[2.5rem] border-4 border-navy-700 p-3 shadow-2xl">
                      <div className="w-full h-full bg-navy-900 rounded-[1.8rem] overflow-hidden">
                        <div className="p-4">
                          <div className="text-xs text-navy-500 mb-1">PRODUCCIÓN+</div>
                          <div className="text-white text-lg font-bold mb-4">Hola, Pedro</div>
                          <div className="bg-brand/10 border border-brand/30 rounded-lg p-3 mb-3">
                            <div className="text-xs text-brand mb-1">Hoy</div>
                            <div className="text-white font-bold">125 uds producidas</div>
                          </div>
                          <div className="bg-navy-800 rounded-lg p-3 mb-3">
                            <div className="text-xs text-navy-400 mb-1">Esta semana</div>
                            <div className="text-white font-bold">$487.500</div>
                          </div>
                          <div className="grid grid-cols-2 gap-2 mt-4">
                            <div className="bg-navy-800 rounded p-2">
                              <div className="text-[10px] text-navy-400">Tarea</div>
                              <div className="text-xs text-white">MAQ-002</div>
                            </div>
                            <div className="bg-navy-800 rounded p-2">
                              <div className="text-[10px] text-navy-400">Turno</div>
                              <div className="text-xs text-white">Mañana</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Otros proyectos */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-white mb-8">
            Otros proyectos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otros.map((p) => (
              <div
                key={p.id}
                className="glass-card rounded-2xl p-6 hover:scale-[1.02] transition-transform"
              >
                <h3 className="text-white font-bold text-lg mb-1">{p.titulo}</h3>
                <p className="text-brand text-xs mb-3">{p.cliente}</p>
                <p className="text-navy-400 text-sm leading-relaxed mb-4">
                  {p.descripcion}
                </p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-navy-800 text-navy-300 text-[11px] rounded border border-navy-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Tu proyecto será el siguiente?
          </h2>
          <p className="text-navy-400 mb-8">
            Cada caso es único. Cuéntanos qué necesitas y diseñamos la solución.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand text-white font-semibold rounded-lg hover:bg-brand-600 transition-all hover:scale-105"
          >
            Empezar proyecto
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
