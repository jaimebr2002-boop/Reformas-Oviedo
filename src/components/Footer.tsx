export default function Footer() {
  return (
    <footer className="bg-dark-blue text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Col 1 */}
          <div>
            <div className="flex items-center mb-6">
              <img 
                src="https://res.cloudinary.com/dfbsqy5ul/image/upload/v1774429609/logo_rwp4s3.jpg" 
                alt="Reformas Oviedo Logo" 
                className="h-16 md:h-20 w-auto object-contain rounded-md bg-white p-1"
              />
            </div>
            <p className="text-white/70 leading-relaxed max-w-sm">
              Reformas en Oviedo y Asturias con garantía y precisión.
              Transformamos espacios con los más altos estándares de calidad.
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">
              Enlaces rápidos
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#inicio"
                  className="text-white/70 hover:text-elec-blue transition-colors"
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#servicios"
                  className="text-white/70 hover:text-elec-blue transition-colors"
                >
                  Servicios
                </a>
              </li>
              <li>
                <a
                  href="#galeria"
                  className="text-white/70 hover:text-elec-blue transition-colors"
                >
                  Galería de trabajos
                </a>
              </li>
              <li>
                <a
                  href="#nosotros"
                  className="text-white/70 hover:text-elec-blue transition-colors"
                >
                  Por qué elegirnos
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  className="text-white/70 hover:text-elec-blue transition-colors"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">Contacto</h4>
            <ul className="space-y-3 text-white/70">
              <li>C/ Ildefonso Sánchez del Río, 1 Bajo</li>
              <li>33001 Oviedo, Asturias</li>
              <li className="pt-2">
                <a
                  href="tel:+34629953068"
                  className="hover:text-elec-blue transition-colors"
                >
                  Tel: 629 95 30 68
                </a>
              </li>
              <li>
                <a
                  href="tel:+34984499309"
                  className="hover:text-elec-blue transition-colors"
                >
                  Tel: 984 499 309
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="mailto:reformasoviedo@reformasoviedo.com"
                  className="hover:text-elec-blue transition-colors break-all"
                >
                  reformasoviedo@reformasoviedo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>© 2025 Reformas Oviedo. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Aviso legal
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Política de privacidad
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
