import Link from "next/link";

export const metadata = {
  title: "Blog — Pachosoft",
  description:
    "Artículos sobre contabilidad, tecnología, NIIF, DIAN y automatización para empresas colombianas.",
};

export const posts = [
  {
    slug: "5-procesos-contables-automatizar-excel",
    titulo: "5 procesos contables que deberías automatizar con Excel",
    excerpt:
      "Si tu equipo aún copia y pega entre hojas de Excel, estás perdiendo horas. Te muestro 5 procesos que se pueden automatizar con VBA en menos de una semana.",
    fecha: "2026-01-15",
    categoria: "Automatización",
    minutos: 6,
  },
  {
    slug: "produccion-destajo-colombia-como-liquidar",
    titulo: "Pago por destajo en Colombia: cómo liquidar correctamente",
    excerpt:
      "Guía práctica para liquidar producción por destajo cumpliendo la legislación laboral colombiana. Cómo calcular bonificaciones, prestaciones sociales y evitar problemas con el operario.",
    fecha: "2026-01-08",
    categoria: "Contabilidad",
    minutos: 8,
  },
  {
    slug: "estados-financieros-niif-pymes-paso-a-paso",
    titulo: "Estados financieros NIIF para Pymes: guía paso a paso",
    excerpt:
      "Cómo preparar correctamente ESF, ERI, ECP, ORI y flujo de efectivo bajo NIIF para Pymes en Colombia. Errores comunes y cómo evitarlos.",
    fecha: "2025-12-22",
    categoria: "NIIF",
    minutos: 12,
  },
];

const formatoFecha = (iso: string) => {
  const meses = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
  ];
  const d = new Date(iso);
  return `${d.getDate()} de ${meses[d.getMonth()]} de ${d.getFullYear()}`;
};

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white tracking-tight">
            <span className="brand-gradient-text">Blog</span>
          </h1>
          <p className="mt-6 text-lg text-navy-300 max-w-2xl mx-auto leading-relaxed">
            Recursos prácticos sobre tecnología y contabilidad para empresas
            colombianas.
          </p>
        </div>
      </section>

      {/* Listado */}
      <section className="pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <article className="glass-card rounded-2xl p-8 hover:scale-[1.01] transition-transform cursor-pointer">
                <div className="flex flex-wrap items-center gap-3 mb-3 text-xs">
                  <span className="px-3 py-1 bg-brand/20 text-brand font-semibold rounded-full">
                    {post.categoria}
                  </span>
                  <span className="text-navy-500">{formatoFecha(post.fecha)}</span>
                  <span className="text-navy-500">·</span>
                  <span className="text-navy-500">{post.minutos} min de lectura</span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3 leading-tight">
                  {post.titulo}
                </h2>
                <p className="text-navy-400 leading-relaxed">{post.excerpt}</p>
                <div className="mt-4 inline-flex items-center gap-2 text-brand font-semibold text-sm">
                  Leer artículo
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
