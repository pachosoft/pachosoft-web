import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "../page";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Contenido de los artículos (en producción esto vendría de un CMS o markdown)
const contenidos: Record<string, { titulo: string; html: string }> = {
  "5-procesos-contables-automatizar-excel": {
    titulo: "5 procesos contables que deberías automatizar con Excel",
    html: `
<p>Si trabajas en contabilidad o llevas la operación de una empresa pequeña en Colombia, probablemente Excel es tu compañero diario. Pero copiar y pegar manualmente entre hojas, consolidar información mensual o generar reportes desde cero <strong>te está consumiendo horas que podrías dedicar a análisis</strong>.</p>

<h2>1. Importación de extractos bancarios</h2>
<p>Si recibes extractos bancarios en PDF o CSV y tienes que digitarlos uno a uno en tu sistema contable, ese proceso es perfecto para automatizar. Con una macro VBA puedes leer el archivo, transformarlo al formato que tu sistema espera (TNS, Siigo, World Office) y dejar listo el archivo de carga.</p>
<p><strong>Ahorro típico:</strong> de 4 horas a 5 minutos por extracto.</p>

<h2>2. Consolidación de información mensual</h2>
<p>Cierres mensuales que requieren juntar información de múltiples hojas o archivos (ventas, gastos, nómina, inventario) son candidatos ideales. Una macro puede recorrer todos los archivos de una carpeta y consolidar la información en un solo libro consolidado, con totales por sucursal, centro de costo o lo que necesites.</p>

<h2>3. Generación de archivos de carga DIAN</h2>
<p>La DIAN exige formatos muy estrictos para cargas masivas. Una macro VBA puede tomar tu información en Excel y generar los archivos planos en el formato exacto requerido, validando longitudes de campos, formatos de fechas y montos.</p>

<h2>4. Conciliación de cartera con cuenta corriente</h2>
<p>Comparar lo que dice tu cartera de clientes vs lo que dice el extracto bancario es una tarea repetitiva y propensa a errores. Una macro puede hacer el match automático por valor + fecha, dejando claras las diferencias para revisión manual.</p>

<h2>5. Reportes ejecutivos</h2>
<p>Si todos los meses generas el mismo conjunto de reportes (estado de cartera, indicadores, ventas vs presupuesto), puedes automatizar toda la generación. Una macro que en 30 segundos genere el PDF mensual con todos los reportes formateados.</p>

<h2>¿Cómo empezar?</h2>
<p>Lo más rentable es <strong>empezar por el proceso que más tiempo te consume</strong>. Calcula cuántas horas al mes le dedicas, mide el costo de esas horas, y compara con el costo de automatizarlo. En general, cualquier proceso que tome más de 2 horas al mes vale la pena automatizar.</p>

<p>En Pachosoft hemos automatizado decenas de estos procesos para empresas colombianas. Si quieres saber cuáles de tus procesos son los mejores candidatos, escríbenos.</p>
`,
  },
  "produccion-destajo-colombia-como-liquidar": {
    titulo: "Pago por destajo en Colombia: cómo liquidar correctamente",
    html: `
<p>El pago por destajo (también llamado pago por unidad producida) es una modalidad permitida en Colombia, pero tiene reglas específicas que muchos empleadores desconocen y terminan generando problemas con sus operarios y demandas laborales.</p>

<h2>¿Qué es el pago por destajo?</h2>
<p>Es una forma de remuneración donde el trabajador recibe un valor por cada unidad producida, en lugar de un sueldo fijo. Es común en plantas de manufactura, textiles, calzado, agroindustria y otros sectores con producción medible.</p>

<h2>Lo que dice la ley</h2>
<p>El Código Sustantivo del Trabajo permite el pago por destajo, pero establece reglas fundamentales:</p>
<ul>
  <li><strong>El salario nunca puede ser inferior al SMMLV:</strong> aunque el operario produzca poco, debes garantizar al menos el salario mínimo si trabajó la jornada completa.</li>
  <li><strong>Prestaciones sociales sobre lo devengado real:</strong> cesantías, prima, vacaciones se calculan sobre lo que realmente ganó.</li>
  <li><strong>Aportes a seguridad social:</strong> obligatorios sobre el salario real, no sobre un valor menor.</li>
  <li><strong>Recargos nocturnos, dominicales, horas extras:</strong> aplican igual que en cualquier modalidad.</li>
</ul>

<h2>Errores comunes</h2>
<p>Hemos visto empresas con problemas porque:</p>
<ol>
  <li>No registran horas trabajadas y no pueden demostrar cumplimiento de jornada</li>
  <li>Pagan menos del SMMLV en períodos de baja producción</li>
  <li>No incluyen el destajo en la base de prestaciones sociales</li>
  <li>No documentan correctamente las tarifas y cambios</li>
</ol>

<h2>La solución profesional</h2>
<p>Una buena gestión de pago por destajo debería:</p>
<ul>
  <li>Registrar producción diaria por operario y tarea</li>
  <li>Validar la producción reportada (supervisor)</li>
  <li>Liquidar automáticamente con tarifas vigentes</li>
  <li>Comparar contra SMMLV y ajustar si es necesario</li>
  <li>Generar soporte para nómina y prestaciones</li>
</ul>

<p>Esto es exactamente lo que hace nuestra app <a href="/produccion-plus">Producción+</a>: digitaliza todo el proceso, evita errores y deja auditoría completa de quién aprobó qué.</p>

<h2>Conclusión</h2>
<p>El pago por destajo es una herramienta poderosa para motivar la productividad, pero mal manejado puede traer problemas laborales graves. Si tu empresa tiene operación por destajo y aún liquidas con Excel, considera profesionalizar el proceso.</p>
`,
  },
  "estados-financieros-niif-pymes-paso-a-paso": {
    titulo: "Estados financieros NIIF para Pymes: guía paso a paso",
    html: `
<p>Las NIIF para Pymes son obligatorias en Colombia para empresas del Grupo 2 (la mayoría de las pequeñas y medianas empresas). Aunque parece tema complejo, preparar estados financieros NIIF puede ser sistemático si sigues un orden claro.</p>

<h2>Los 5 estados financieros básicos</h2>
<ol>
  <li><strong>Estado de Situación Financiera (ESF):</strong> antes llamado Balance General. Muestra activos, pasivos y patrimonio a una fecha.</li>
  <li><strong>Estado de Resultado Integral (ERI):</strong> incluye el resultado del período más el Otro Resultado Integral (ORI).</li>
  <li><strong>Estado de Cambios en el Patrimonio (ECP):</strong> muestra cómo cambió el patrimonio durante el período.</li>
  <li><strong>Estado de Flujo de Efectivo:</strong> en sus métodos directo o indirecto.</li>
  <li><strong>Notas a los Estados Financieros:</strong> divulgaciones obligatorias y políticas contables.</li>
</ol>

<h2>Paso 1: Tener el balance de prueba ajustado</h2>
<p>Todo parte de un balance de prueba al cierre del período, ya ajustado con todas las depreciaciones, provisiones, deterioros y demás ajustes de cierre. Sin esto, lo demás no sirve.</p>

<h2>Paso 2: Clasificar correctamente las cuentas</h2>
<p>Las NIIF tienen una clasificación distinta al PUC tradicional. Asegúrate de tener un catálogo de cuentas que mapee tu PUC al esquema NIIF (activo corriente/no corriente, pasivo corriente/no corriente, etc.).</p>

<h2>Paso 3: Preparar ESF comparativo</h2>
<p>Las NIIF requieren información comparativa con el período anterior. Debes presentar año actual + año anterior, y en algunos casos un tercer período (al inicio del comparativo).</p>

<h2>Paso 4: ERI y división del resultado</h2>
<p>Separa lo que es resultado del período (utilidad/pérdida) de lo que es Otro Resultado Integral (ORI). Cosas como revalorización de activos, diferencias de conversión, ganancias actuariales van en ORI.</p>

<h2>Paso 5: Estado de Flujo de Efectivo</h2>
<p>Puedes usar método directo (que muestra las entradas y salidas reales de efectivo) o indirecto (que parte de la utilidad y hace ajustes). Las NIIF prefieren el directo, aunque la mayoría usa el indirecto por facilidad.</p>

<h2>Paso 6: Notas y políticas contables</h2>
<p>Las notas son obligatorias y deben divulgar:</p>
<ul>
  <li>Información de la empresa</li>
  <li>Políticas contables aplicadas</li>
  <li>Detalle de cada partida importante</li>
  <li>Eventos posteriores al cierre</li>
  <li>Contingencias</li>
</ul>

<h2>Automatización</h2>
<p>Generar estos estados manualmente es propenso a errores. En Pachosoft hemos desarrollado generadores que toman el balance de prueba (en Excel o desde TNS) y producen automáticamente los 6 estados financieros NIIF comparativos en cuestión de segundos.</p>

<p>Si necesitas asesoría en la implementación NIIF o automatizar la generación de tus estados, <a href="/contacto">contáctanos</a>.</p>
`,
  },
};

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function ArticuloPage({ params }: PageProps) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  const contenido = contenidos[slug];

  if (!post || !contenido) notFound();

  const formatoFecha = (iso: string) => {
    const meses = [
      "enero", "febrero", "marzo", "abril", "mayo", "junio",
      "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
    ];
    const d = new Date(iso);
    return `${d.getDate()} de ${meses[d.getMonth()]} de ${d.getFullYear()}`;
  };

  return (
    <>
      <article className="py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Volver */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-navy-400 hover:text-brand text-sm mb-8 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver al blog
          </Link>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-4 text-xs">
            <span className="px-3 py-1 bg-brand/20 text-brand font-semibold rounded-full">
              {post.categoria}
            </span>
            <span className="text-navy-500">{formatoFecha(post.fecha)}</span>
            <span className="text-navy-500">·</span>
            <span className="text-navy-500">{post.minutos} min de lectura</span>
          </div>

          {/* Título */}
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-8">
            {contenido.titulo}
          </h1>

          {/* Contenido */}
          <div
            className="article-content text-navy-200 leading-relaxed space-y-5"
            dangerouslySetInnerHTML={{ __html: contenido.html }}
          />

          {/* CTA al final */}
          <div className="mt-16 p-8 glass-card rounded-2xl text-center">
            <h3 className="font-display text-xl font-bold text-white mb-3">
              ¿Necesitas ayuda con este tema?
            </h3>
            <p className="text-navy-400 mb-5 text-sm">
              En Pachosoft podemos ayudarte. Tecnología y contabilidad para tu empresa.
            </p>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand text-white font-semibold rounded-lg hover:bg-brand-600 transition-colors"
            >
              Hablemos
            </Link>
          </div>
        </div>
      </article>

      <style>{`
        .article-content h2 {
          font-family: var(--font-manrope), system-ui, sans-serif;
          font-size: 1.75rem;
          font-weight: 700;
          color: white;
          margin-top: 2rem;
          margin-bottom: 1rem;
        }
        .article-content h3 {
          font-family: var(--font-manrope), system-ui, sans-serif;
          font-size: 1.25rem;
          font-weight: 700;
          color: white;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
        }
        .article-content p {
          margin-bottom: 1.25rem;
        }
        .article-content strong {
          color: white;
          font-weight: 600;
        }
        .article-content a {
          color: #f97316;
          text-decoration: underline;
          text-underline-offset: 2px;
        }
        .article-content a:hover {
          color: #fb923c;
        }
        .article-content ul, .article-content ol {
          margin-bottom: 1.25rem;
          padding-left: 1.5rem;
        }
        .article-content ul li {
          list-style: disc;
          margin-bottom: 0.5rem;
        }
        .article-content ol li {
          list-style: decimal;
          margin-bottom: 0.5rem;
        }
      `}</style>
    </>
  );
}
