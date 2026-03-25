import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    function debounce<T extends (...args: any[]) => void>(fn: T, delay = 16) {
      let timer: ReturnType<typeof setTimeout>;
      return (...args: Parameters<T>) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
      };
    }

    const handleScroll = debounce(() => {
      setIsScrolled(window.scrollY > 50);
    }, 16);

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Servicios", href: "#servicios" },
    { name: "Galería", href: "#galeria" },
    { name: "Nosotros", href: "#nosotros" },
    { name: "Contacto", href: "#contacto" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white shadow-sm ${
        isScrolled ? "py-4" : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center group">
          <img 
            src="https://res.cloudinary.com/dfbsqy5ul/image/upload/v1774429609/logo_rwp4s3.jpg" 
            alt="Reformas Oviedo Logo" 
            className="h-12 md:h-16 w-auto object-contain rounded-md"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium relative overflow-hidden group text-charcoal hover:text-elec-blue"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-elec-blue transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            href="https://wa.me/34629953068"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gradient text-white px-6 py-3 rounded-full text-sm font-medium shadow-lg shadow-elec-blue/30 hover:scale-105 transition-transform duration-300 inline-block"
          >
            Presupuesto gratis
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-charcoal"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 bg-dark-blue flex flex-col"
          >
            <div className="p-6 flex justify-end">
              <button
                className="text-white p-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X size={32} />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-1 gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-serif text-white hover:text-elec-blue transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://wa.me/34629953068"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gradient text-white px-8 py-4 rounded-full text-lg font-medium shadow-lg shadow-elec-blue/30 mt-8"
              >
                Presupuesto gratis
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
