import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function WhyChooseUs() {
  const reasons = [
    {
      title: "Experiencia contrastada",
      desc: "Más de 15 años realizando reformas en Oviedo y Asturias.",
    },
    {
      title: "Precios competitivos",
      desc: "Presupuesto detallado sin compromiso y sin sorpresas.",
    },
    {
      title: "Calidad garantizada",
      desc: "Materiales premium y acabados de máxima calidad en cada obra.",
    },
    {
      title: "Financiación a medida",
      desc: "Facilidades de pago adaptadas a tu proyecto.",
    },
  ];

  return (
    <section id="nosotros" className="py-24 md:py-32 bg-bg-main">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-elec-blue font-semibold text-sm tracking-wider uppercase mb-4 block">
              Por qué elegirnos
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-10">
              Más de 15 años transformando hogares en Asturias
            </h2>

            <div className="space-y-8 mb-12">
              {reasons.map((reason, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1">
                    <CheckCircle2 className="text-elec-blue" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-corp-blue mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-charcoal/70 leading-relaxed">
                      {reason.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/34629953068"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient text-white px-8 py-4 rounded-full text-lg font-medium shadow-xl shadow-elec-blue/20 hover:scale-105 transition-transform duration-300 inline-block"
            >
              Solicitar presupuesto gratis
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[20px] overflow-hidden shadow-2xl shadow-charcoal/20">
              <img
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80"
                alt="Equipo de reformas profesional en Oviedo"
                loading="lazy"
                width="800"
                height="1000"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-elec-blue/10 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
