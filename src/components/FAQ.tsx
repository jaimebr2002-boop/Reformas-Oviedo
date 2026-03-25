import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "¿Cuánto cuesta una reforma integral en Oviedo?",
    a: "El coste de una reforma integral varía según los metros cuadrados, calidades y el estado previo de la vivienda. Ofrecemos presupuestos detallados sin compromiso tras una visita técnica gratuita para darte un precio exacto y sin sorpresas.",
  },
  {
    q: "¿Realizáis reformas en toda Asturias?",
    a: "Sí, aunque nuestra sede principal está en Oviedo, realizamos proyectos de reforma integral, fachadas y obra nueva en toda la geografía asturiana.",
  },
  {
    q: "¿Ofrecéis presupuesto sin compromiso?",
    a: "Por supuesto. Realizamos una primera visita gratuita para evaluar el proyecto, tomar medidas y escuchar tus necesidades. Posteriormente te entregamos un presupuesto detallado sin ningún coste ni compromiso.",
  },
  {
    q: "¿Tenéis financiación para reformas en Oviedo?",
    a: "Sí, trabajamos con entidades financieras para ofrecerte planes de pago a medida, permitiéndote financiar tu reforma en cómodos plazos según tus necesidades.",
  },
  {
    q: "¿Cuánto tarda una reforma de baño?",
    a: "Una reforma completa de baño suele tardar entre 5 y 7 días hábiles, dependiendo de la complejidad de las instalaciones y los materiales elegidos. Siempre nos comprometemos por escrito a cumplir los plazos.",
  },
  {
    q: "¿Qué incluye una reforma integral de cocina en Oviedo?",
    a: "Nuestra reforma integral de cocina incluye demolición y desescombro, nuevas instalaciones de fontanería y electricidad, alicatado, solado, falso techo, y el diseño, suministro e instalación del mobiliario y electrodomésticos si lo deseas.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-elec-blue font-semibold text-sm tracking-wider uppercase mb-4 block">
            Preguntas Frecuentes
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal">
            Todo lo que necesitas saber <br className="hidden md:block" />
            sobre tu reforma en Oviedo
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-charcoal/10 pb-4">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between py-4 text-left group"
              >
                <span className="text-lg font-medium text-corp-blue group-hover:text-elec-blue transition-colors">
                  {faq.q}
                </span>
                <Plus
                  className={`text-elec-blue transform transition-transform duration-300 shrink-0 ${
                    openIndex === idx ? "rotate-45" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === idx ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="pb-6 text-charcoal/70 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
