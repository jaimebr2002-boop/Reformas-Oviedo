import { motion } from "motion/react";

export default function CTABanner() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 dark-gradient" />
      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80"
        alt="Fondo de reformas"
        loading="lazy"
        width="1920"
        height="1080"
        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-10"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6"
        >
          ¿Listo para transformar <br className="hidden md:block" />
          tu espacio?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto"
        >
          Cuéntanos tu proyecto. Te damos presupuesto gratis y sin compromiso en
          menos de 24 horas.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col items-center gap-6"
        >
          <a
            href="https://wa.me/34629953068"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-corp-blue px-10 py-5 rounded-full text-lg font-bold shadow-xl hover:scale-105 transition-transform duration-300 w-full sm:w-auto"
          >
            Escríbenos por WhatsApp ahora
          </a>

          <div className="flex items-center gap-4 text-white/90 font-medium text-lg">
            <a
              href="tel:+34629953068"
              className="hover:text-white transition-colors"
            >
              629 95 30 68
            </a>
            <span className="w-1.5 h-1.5 rounded-full bg-elec-blue" />
            <a
              href="tel:+34984499309"
              className="hover:text-white transition-colors"
            >
              984 499 309
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
