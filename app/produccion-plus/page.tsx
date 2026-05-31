import Link from "next/link";

export const metadata = {
  title: "Producción+ — Pachosoft",
  description:
    "App móvil para captura y liquidación de producción por destajo. Para operarios, supervisores y administradores.",
};

const features = [
  {
    titulo: "Captura en planta",
    descripcion:
      "Los operarios registran su producción desde el celular en segundos. Tareas asignadas, turnos y centros de costo predefinidos.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    titulo: "Validación supervisor",
    descripcion:
      "El supervisor revisa, ajusta cantidades si es necesario o rechaza. Auditoría completa de quién aprobó qué y cuándo.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    titulo: "Liquidación automática",
    descripcion:
      "Generación instantánea de liquidaciones en Excel y PDF, agrupadas por operario y desglosadas por tarea. Incluye bonificación por cumplimiento.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    titulo: "Asignación de tareas",
    descripcion:
      "Admin asigna tareas a operarios individualmente o de forma masiva. Metas personalizadas y períodos de vigencia.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    titulo: "Control de insumos",
    descripcion:
      "Para tareas con entrega de material, lleva control de lotes y consumo con metodología FIFO. Entregas diarias o multi-día.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    titulo: "Reportes y gráficas",
    descripcion:
      "Dashboards con producción por operario, cumplimiento de metas, análisis por centro de costo y exportación a Excel.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

const roles = [
  {
    rol: "Operario",
    color: "blue",
    items: [
      "Registra producción del día",
      "Ve sus tareas asignadas",
      "Consulta cuánto va ganando",
      "Cambia su contraseña",
    ],
  },
  {
    rol: "Supervisor",
    color: "amber",
    items: [
      "Valida producción reportada",
      "Ajusta cantidades si es necesario",
      "Gestiona entregas de insumos",
      "Ve dashboards por centro",
    ],
  },
  {
    rol: "Administrador",
    color: "brand",
    items: [
      "Gestiona usuarios y permisos",
      "Asigna tareas y define tarifas",
      "Liquida producción del período",
      "Importa datos masivos",
    ],
  },
];

export default function ProduccionPlusPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand/20 text-brand text-xs font-semibold rounded-full mb-4">
              PRODUCTO PACHOSOFT
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1]">
              <span className="brand-gradient-text">Producción+</span>
            </h1>
            <p className="mt-4 text-xl md:text-2xl text-white font-semibold">
              Producción por destajo, sin papeles ni Excel.
            </p>
            <p className="mt-6 text-lg text-navy-300 leading-relaxed">
              App móvil profesional para capturar, validar y liquidar la
              producción de operarios pagados por destajo en plantas
              industriales colombianas.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/contacto?asunto=Producción%2B"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-brand text-white font-semibold rounded-lg hover:bg-brand-600 transition-all hover:scale-105"
              >
                Solicitar demo
              </Link>
              <a
                href="mailto:pachosoft.servicios@gmail.com?subject=Solicitud%20APK%20Producción%2B"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-navy-800/50 border border-navy-700 text-white font-semibold rounded-lg hover:bg-navy-800 transition-colors"
              >
                Solicitar APK
              </a>
            </div>

            <p className="mt-4 text-xs text-navy-500">
              APK disponible bajo solicitud. Disponible solo para Android.
            </p>
          </div>

          {/* Mockup grande del celular */}
          <div className="relative flex justify-center">
            <div className="w-72 h-[560px] bg-navy-950 rounded-[3rem] border-4 border-navy-700 p-3 shadow-2xl">
              <div className="w-full h-full bg-gradient-to-b from-navy-900 to-navy-950 rounded-[2.2rem] overflow-hidden">
                {/* Status bar simulada */}
                <div className="flex justify-between items-center px-6 pt-3 pb-1 text-[10px] text-navy-400">
                  <span>9:41</span>
                  <span>●●● 4G</span>
                </div>

                <div className="p-5">
                  <div className="text-xs text-navy-500 mb-1">PRODUCCIÓN+</div>
                  <div className="text-white text-xl font-bold mb-1">Hola, Pedro</div>
                  <div className="text-xs text-navy-400 mb-5">Operario · Centro 001</div>

                  <div className="bg-gradient-to-br from-brand/20 to-brand/5 border border-brand/30 rounded-xl p-4 mb-3">
                    <div className="text-xs text-brand mb-1">Hoy · Mañana</div>
                    <div className="text-white text-2xl font-bold">125 uds</div>
                    <div className="text-xs text-navy-400 mt-1">de meta 150 (83%)</div>
                    <div className="w-full bg-navy-800 rounded-full h-1.5 mt-2">
                      <div className="bg-brand h-1.5 rounded-full" style={{ width: "83%" }} />
                    </div>
                  </div>

                  <div className="bg-navy-800/50 rounded-xl p-4 mb-3">
                    <div className="text-xs text-navy-400 mb-1">Esta semana</div>
                    <div className="text-white text-xl font-bold">$487.500</div>
                    <div className="text-xs text-emerald-400 mt-1">+12% vs semana anterior</div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-3">
                    <div className="bg-navy-800/50 rounded-lg p-3">
                      <div className="text-[10px] text-navy-400">TAREA ACTUAL</div>
                      <div className="text-xs text-white font-semibold mt-0.5">MAQ-002</div>
                      <div className="text-[10px] text-navy-400">Ensamble</div>
                    </div>
                    <div className="bg-navy-800/50 rounded-lg p-3">
                      <div className="text-[10px] text-navy-400">TARIFA</div>
                      <div className="text-xs text-white font-semibold mt-0.5">$2.350</div>
                      <div className="text-[10px] text-navy-400">por unidad</div>
                    </div>
                  </div>

                  <button className="w-full mt-4 bg-brand text-white text-sm font-semibold py-3 rounded-lg">
                    + Registrar producción
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Características */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Características <span className="brand-gradient-text">principales</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.titulo} className="glass-card rounded-2xl p-6">
                <div className="w-12 h-12 bg-brand/10 border border-brand/30 rounded-xl flex items-center justify-center mb-4 text-brand">
                  {f.icon}
                </div>
                <h3 className="text-white font-bold mb-2">{f.titulo}</h3>
                <p className="text-navy-400 text-sm leading-relaxed">{f.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tres roles */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Tres roles, una sola app
            </h2>
            <p className="mt-4 text-navy-400 max-w-2xl mx-auto">
              Producción+ se adapta al tipo de usuario para mostrar solo lo
              que cada uno necesita.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roles.map((r) => (
              <div
                key={r.rol}
                className="glass-card rounded-2xl p-8 text-center"
              >
                <h3 className="text-2xl font-bold text-white mb-6">{r.rol}</h3>
                <ul className="space-y-3 text-left">
                  {r.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-navy-300"
                    >
                      <svg className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack técnico */}
      <section className="py-20 bg-navy-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-white mb-3">
              Stack técnico
            </h2>
            <p className="text-navy-400">
              Tecnologías modernas, escalables y mantenibles
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Flutter", desc: "App móvil" },
              { name: "Supabase", desc: "Backend" },
              { name: "PostgreSQL", desc: "Base de datos" },
              { name: "Brevo", desc: "Correos" },
            ].map((s) => (
              <div
                key={s.name}
                className="glass-card rounded-xl p-4 text-center"
              >
                <div className="text-white font-bold">{s.name}</div>
                <div className="text-xs text-navy-400 mt-1">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Producción+ es para tu empresa?
          </h2>
          <p className="text-navy-400 mb-8">
            Si pagas a tus operarios por destajo y aún liquidas con Excel,
            podemos ayudarte a profesionalizar el proceso.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contacto?asunto=Producción%2B"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-brand text-white font-semibold rounded-lg hover:bg-brand-600 transition-all hover:scale-105"
            >
              Agendar demo
            </Link>
            <a
              href="mailto:pachosoft.servicios@gmail.com"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-navy-800/50 border border-navy-700 text-white font-semibold rounded-lg hover:bg-navy-800 transition-colors"
            >
              Escribir correo
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
