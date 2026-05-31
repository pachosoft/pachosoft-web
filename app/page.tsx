import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pt-12 md:pt-20 pb-24 md:pb-32">
        {/* Glow decorativo */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-navy-800/50 border border-navy-700 rounded-full text-sm text-navy-300 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-brand rounded-full animate-pulse" />
            Soluciones a la medida desde 2024
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight max-w-4xl mx-auto animate-slide-up">
            Tecnología y conocimiento{" "}
            <span className="brand-gradient-text">contable</span> para tu
            empresa
          </h1>

          <p className="mt-6 text-lg md:text-xl text-navy-300 max-w-2xl mx-auto leading-relaxed animate-slide-up">
            Desarrollamos software a la medida, brindamos asesoría contable
            y capacitamos a equipos en Colombia. Tecnología que entiende tu
            negocio.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link
              href="/contacto"
              className="px-8 py-3.5 bg-brand text-white font-semibold rounded-lg hover:bg-brand-600 transition-all hover:scale-105"
            >
              Empezar proyecto
            </Link>
            <Link
              href="/portafolio"
              className="px-8 py-3.5 bg-navy-800/50 border border-navy-700 text-white font-semibold rounded-lg hover:bg-navy-800 transition-colors"
            >
              Ver portafolio
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            {[
              { num: "10+", label: "Proyectos entregados" },
              { num: "5+", label: "Empresas clientes" },
              { num: "100%", label: "Compromiso DIAN/NIIF" },
              { num: "24/7", label: "Soporte continuo" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-bold brand-gradient-text">
                  {stat.num}
                </div>
                <div className="text-sm text-navy-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICIOS DESTACADOS */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
              Lo que <span className="brand-gradient-text">ofrecemos</span>
            </h2>
            <p className="mt-4 text-navy-400 max-w-2xl mx-auto">
              Tres líneas de servicio diseñadas para potenciar tu empresa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Software */}
            <div className="glass-card rounded-2xl p-8 group">
              <div className="w-12 h-12 bg-brand/10 border border-brand/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand/20 transition-colors">
                <svg className="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Software a la medida
              </h3>
              <p className="text-navy-400 text-sm leading-relaxed mb-4">
                Apps móviles, automatizaciones Excel/VBA y herramientas Python
                que automatizan procesos y ahorran horas de trabajo.
              </p>
              <ul className="space-y-2 text-sm text-navy-300">
                <li className="flex items-center gap-2">
                  <span className="text-brand">•</span> Apps móviles Flutter
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand">•</span> Macros y VBA Excel
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand">•</span> Aplicaciones Python
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand">•</span> Integración con TNS
                </li>
              </ul>
            </div>

            {/* Asesoría */}
            <div className="glass-card rounded-2xl p-8 group">
              <div className="w-12 h-12 bg-brand/10 border border-brand/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand/20 transition-colors">
                <svg className="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Asesoría contable
              </h3>
              <p className="text-navy-400 text-sm leading-relaxed mb-4">
                Acompañamiento profesional con experiencia en normativa
                colombiana, DIAN y NIIF para Pymes.
              </p>
              <ul className="space-y-2 text-sm text-navy-300">
                <li className="flex items-center gap-2">
                  <span className="text-brand">•</span> Cumplimiento DIAN
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand">•</span> NIIF para Pymes
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand">•</span> Declaraciones tributarias
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand">•</span> Análisis financiero
                </li>
              </ul>
            </div>

            {/* Capacitaciones */}
            <div className="glass-card rounded-2xl p-8 group">
              <div className="w-12 h-12 bg-brand/10 border border-brand/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand/20 transition-colors">
                <svg className="w-6 h-6 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Capacitaciones
              </h3>
              <p className="text-navy-400 text-sm leading-relaxed mb-4">
                Formación práctica para tu equipo en herramientas contables,
                Excel avanzado y normativa colombiana.
              </p>
              <ul className="space-y-2 text-sm text-navy-300">
                <li className="flex items-center gap-2">
                  <span className="text-brand">•</span> Excel avanzado/VBA
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand">•</span> Manejo de TNS
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand">•</span> Reformas tributarias
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-brand">•</span> Modalidad presencial/virtual
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCCIÓN+ DESTACADO */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-navy-800 to-navy-900 border border-navy-700 rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 md:p-12">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand/20 text-brand text-xs font-semibold rounded-full mb-4">
                  PRODUCTO DESTACADO
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                  Producción+
                </h2>
                <p className="text-navy-300 leading-relaxed mb-6">
                  App móvil para captura y liquidación de producción por destajo
                  en plantas industriales. Operarios registran su producción
                  desde el celular, supervisores validan en tiempo real y los
                  administradores liquidan automáticamente en Excel y PDF.
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  {["Flutter", "Supabase", "PostgreSQL", "Android"].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-navy-800 text-navy-300 text-xs rounded-md border border-navy-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href="/produccion-plus"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-600 transition-colors"
                >
                  Ver detalles
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>

              {/* Mockup decorativo */}
              <div className="relative flex justify-center">
                <div className="w-64 h-[480px] bg-navy-950 rounded-[2.5rem] border-4 border-navy-700 p-3 shadow-2xl">
                  <div className="w-full h-full bg-navy-900 rounded-[1.8rem] overflow-hidden relative">
                    {/* Mockup contenido */}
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
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Tienes un proyecto en mente?
          </h2>
          <p className="text-navy-400 mb-8">
            Conversemos sobre cómo Pachosoft puede ayudar a tu empresa con
            tecnología y conocimiento contable.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand text-white font-semibold rounded-lg hover:bg-brand-600 transition-all hover:scale-105"
          >
            Solicitar cotización
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
