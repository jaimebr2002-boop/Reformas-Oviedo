import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

const servicesData = [
  {
    id: "exterior",
    title: "Exterior & Estructura",
    subtitle: "Fachadas · Cubiertas · Impermeabilización",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80",
    subServices: [
      {
        title: "FACHADAS EN OVIEDO",
        image:
          "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80",
        desc: "Somos especialistas en mantenimiento y conservación de fachadas en Oviedo y Asturias. Reparamos integral o parcialmente fachadas y terrazas con los materiales más innovadores, máxima garantía y posibilidad de financiación.",
        items: [
          "Aislamiento térmico de fachadas",
          "Rehabilitación con fachadas ventiladas",
          "Sustitución y anclaje de piedras, granito y placas",
          "Proyección de revocos: mortero monocapa o estucos de cal",
          "Reparación de frentes forjados de terrazas, cornisas e impostas",
          "Instalación de chimeneas de salida de gases",
          "Reparación y pintura de patios interiores",
          "Sustitución de barandillas, celosías y miradores",
          "Instalaciones para climatización",
        ],
      },
      {
        title: "CUBIERTAS Y TEJADOS EN ASTURIAS",
        image:
          "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80",
        desc: "Especialistas en reparación y conservación de cubiertas y tejados en Oviedo y Asturias para comunidades de vecinos, viviendas unifamiliares y naves industriales. Informe detallado y presupuesto sin compromiso.",
        items: [
          "Rehabilitación integral de tejados, terrazas y azoteas",
          "Reparación de goteras y humedades exteriores",
          "Desatrancos de canalones y bajantes",
          "Arreglos y sustitución de canalones interiores y exteriores",
          "Impermeabilización con telas asfálticas de cubiertas y terrazas",
          "Impermeabilización con poliuretano líquido",
          "Sellado de grietas y juntas de dilatación en patios y fachadas",
          "Sustitución de barandillas",
          "Construcción de cubiertas aligeradas con arlita",
        ],
      },
      {
        title: "IMPERMEABILIZACIÓN EN OVIEDO",
        image:
          "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80",
        desc: "Realizamos todo tipo de impermeabilizaciones en Oviedo y Asturias, tanto en obra nueva como en rehabilitación: cubiertas planas e inclinadas, aljibes y depósitos. Precios inigualables y máxima garantía.",
        items: [
          "Impermeabilización con telas asfálticas de cubiertas y terrazas",
          "Impermeabilización con poliuretano líquido de chimeneas, terrazas y canalones",
          "Impermeabilizaciones con láminas de PVC",
          "Impermeabilizaciones TPO",
          "Impermeabilizaciones sobre caucho EPDM",
        ],
      },
    ],
  },
  {
    id: "hogar",
    title: "Reformas del Hogar",
    subtitle: "Reformas Integrales · Baños · Cocinas",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80",
    subServices: [
      {
        title: "REFORMAS INTEGRALES EN OVIEDO",
        image:
          "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80",
        desc: "Desarrollamos la reforma integral o parcial de tu hogar, comunidad de vecinos o local en Oviedo y Asturias, a precios inigualables y con la máxima garantía. Posibilidad de financiación a tu medida.",
        items: [
          "Reformas integrales o parciales",
          "Tramitación de licencias, documentación técnica y solicitud de subvenciones",
          "Albañilería",
          "Fontanería",
          "Electricidad",
          "Carpintería",
          "Decoración",
          "Aislamiento",
          "Pintura",
          "Tarimas y parquets",
          "Suelos radiantes",
          "Desescombrado",
          "Ventanas",
        ],
      },
      {
        title: "REFORMA DE BAÑOS EN OVIEDO",
        image:
          "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80",
        desc: "Desarrollamos la reforma completa o parcial de tu baño en Oviedo y Asturias a precios inigualables y con la máxima garantía. Financiación disponible. Presupuesto sin compromiso.",
        items: [
          "Reformas completas de baños (albañilería, fontanería, electricidad y mobiliario)",
          "Alicatado de ducha y baños con guardavivos metálicos",
          "Fabricación e instalación de muebles de baño",
          "Instalación de mamparas",
          "Cambio de bañera a plato de ducha",
          "Instalación de cabinas y columnas de hidromasaje",
          "Colocación de ventanas, caldera, calefacción, desagües, agua caliente y fría",
        ],
      },
      {
        title: "REFORMA DE COCINAS EN OVIEDO",
        image:
          "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80",
        desc: "Desarrollamos la reforma completa o parcial de tu cocina en Oviedo y Asturias a precios inigualables y con la máxima garantía. Financiación disponible. Presupuesto sin compromiso.",
        items: [
          "Reformas completas de cocinas (albañilería, fontanería, electricidad y mobiliario)",
          "Alicatado de suelos y paredes",
          "Diseño, fabricación e instalación de muebles",
          "Colocación de ventanas, caldera, calefacción, desagües, agua caliente y fría",
          "Salida y extracción de humos",
        ],
      },
    ],
  },
  {
    id: "instalaciones",
    title: "Instalaciones",
    subtitle: "Fontanería · Electricidad · Desatascos",
    image:
      "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&q=80",
    subServices: [
      {
        title: "FONTANERÍA EN OVIEDO",
        image:
          "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80",
        desc: "Realizamos obras de fontanería, calefacción y climatización en Oviedo y Asturias, tanto en instalación como en reparación, a precios inigualables y con la máxima garantía. Financiación disponible.",
        items: [
          "Calefacción individual y colectiva",
          "Climatización",
          "Instalación y reparación de calderas y termos",
          "Aire acondicionado",
          "Reparación de averías",
        ],
      },
      {
        title: "ELECTRICISTA EN OVIEDO",
        image:
          "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80",
        desc: "Ofrecemos servicios de electricidad en instalación, reparación y mantenimiento para hogares, comunidades de vecinos y locales en Oviedo y Asturias. Precios inigualables y máxima garantía.",
        items: [
          "Certificado de instalación (Boletín de instalación)",
          "Derivaciones individuales",
          "Cuadros Generales de Protección",
          "Iluminación (LED, halógenos, bajo consumo)",
          "Reparación de averías (cortocircuitos, derivaciones, apagones)",
          "Telefonillos",
          "Aire acondicionado",
          "Domótica",
          "Emisores térmicos (Calor azul)",
          "Inspecciones y contrato de mantenimiento periódico",
          "Memoria técnica, certificados y proyectos",
          "Acometidas",
          "Climatización",
          "Alumbrado de emergencia",
          "Control de iluminación con detectores de presencia",
          "Mantenimiento",
        ],
      },
      {
        title: "DESATASCOS EN OVIEDO",
        image:
          "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&q=80",
        desc: "Disponemos de sistemas avanzados para desatascar sin necesidad de obra en la mayoría de los casos. Nuestra maquinaria no solo elimina el atasco sino que limpia toda la sección de la tubería, previniendo futuros problemas.",
        items: [
          "Atascos de bajantes",
          "Atascos de pila",
          "Atascos de WC",
          "Atascos en bañera",
          "Atascos en lavabo",
          "Atascos en arquetas",
        ],
      },
    ],
  },
];

export default function Services() {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <section id="servicios" className="py-24 md:py-32 bg-bg-main">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-elec-blue font-semibold text-sm tracking-wider uppercase mb-4 block">
            Lo que hacemos
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal">
            Soluciones completas <br className="hidden md:block" />
            para tu reforma
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.map((group) => (
            <div key={group.id} className="flex flex-col">
              <motion.div
                whileHover={{ y: -8 }}
                onClick={() => toggleExpanded(group.id)}
                className="relative h-[400px] rounded-[16px] overflow-hidden cursor-pointer group shadow-lg shadow-charcoal/5"
              >
                <img
                  src={group.image}
                  alt={group.title}
                  loading="lazy"
                  width="800"
                  height="600"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-charcoal/40 transition-colors duration-300 group-hover:bg-charcoal/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent" />

                {/* Hover Gradient Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-elec-blue/90 via-elec-blue/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="absolute bottom-0 left-0 right-0 p-8 z-10">
                  <h3 className="text-3xl font-serif text-white mb-2">
                    {group.title}
                  </h3>
                  <p className="text-white/80 font-medium text-sm mb-4">
                    {group.subtitle}
                  </p>
                  <div className="flex items-center text-white/90 text-sm font-semibold gap-2 group-hover:text-white transition-colors">
                    Ver servicios
                    <ChevronDown
                      size={18}
                      className={`transform transition-transform duration-300 ${
                        expandedIds.includes(group.id) ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </div>
              </motion.div>

              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  expandedIds.includes(group.id) ? "max-h-[3000px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="pt-8 flex flex-col gap-8">
                  {group.subServices.map((sub, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-[16px] p-6 shadow-sm border border-charcoal/5"
                    >
                      <div className="h-48 rounded-[12px] overflow-hidden mb-6">
                        <img
                          src={sub.image}
                          alt={sub.title}
                          loading="lazy"
                          width="800"
                          height="400"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h4 className="text-xl font-serif text-corp-blue mb-3">
                        {sub.title}
                      </h4>
                      <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
                        {sub.desc}
                      </p>
                      <ul className="space-y-2">
                        {sub.items.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-charcoal/80"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-elec-blue mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
