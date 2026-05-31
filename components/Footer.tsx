import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 border-t border-navy-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo + descripción */}
          <div className="md:col-span-2">
            <Logo size="md" />
            <p className="mt-4 text-navy-400 text-sm max-w-md leading-relaxed">
              Desarrollamos software a la medida y brindamos asesoría contable
              especializada para empresas colombianas. Tecnología que entiende
              tu negocio.
            </p>
          </div>

          {/* Navegación */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Navegación
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-navy-400 hover:text-brand transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/servicios" className="text-navy-400 hover:text-brand transition-colors">
                  Servicios
                </Link>
              </li>
              <li>
                <Link href="/portafolio" className="text-navy-400 hover:text-brand transition-colors">
                  Portafolio
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-navy-400 hover:text-brand transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contacto
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:pachosoft.servicios@gmail.com"
                  className="text-navy-400 hover:text-brand transition-colors"
                >
                  pachosoft.servicios@gmail.com
                </a>
              </li>
              <li className="text-navy-400">Cúcuta, Colombia</li>
              <li>
                <Link
                  href="/contacto"
                  className="text-brand hover:text-brand-400 transition-colors"
                >
                  Solicitar cotización →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Línea divisora + copyright */}
        <div className="mt-12 pt-8 border-t border-navy-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-navy-500 text-sm">
            © {currentYear} Pachosoft. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm">
            <Link
              href="/legal/privacidad"
              className="text-navy-500 hover:text-navy-300 transition-colors"
            >
              Política de privacidad
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
