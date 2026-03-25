import { motion } from "motion/react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80",
    alt: "Reforma de baño en Oviedo",
    title: "Baño Moderno",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80",
    alt: "Reforma de cocina en Oviedo",
    title: "Cocina Integral",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80",
    alt: "Fachada rehabilitada en Asturias",
    title: "Rehabilitación Fachada",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80",
    alt: "Reforma integral salón en Oviedo",
    title: "Salón Luminoso",
    className: "md:col-span-1 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80",
    alt: "Cubierta y tejado reparado en Oviedo",
    title: "Reparación Cubierta",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80",
    alt: "Instalación eléctrica en Oviedo",
    title: "Instalación Eléctrica",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80",
    alt: "Fontanería en Oviedo, Asturias",
    title: "Fontanería",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80",
    alt: "Impermeabilización de terraza en Oviedo",
    title: "Impermeabilización",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80",
    alt: "Reforma de local comercial en Oviedo",
    title: "Local Comercial",
    className: "md:col-span-1 md:row-span-1",
  },
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 md:py-32 bg-[#F5F4F1]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-elec-blue font-semibold text-sm tracking-wider uppercase mb-4 block">
            Nuestros trabajos
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">
            Reformas realizadas <br className="hidden md:block" />
            en Oviedo y Asturias
          </h2>
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">
            Cada proyecto es único. Aquí tienes algunos ejemplos de nuestro
            trabajo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4">
          {galleryImages.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative rounded-[16px] overflow-hidden group shadow-md ${img.className}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                width="800"
                height="600"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-corp-blue/0 group-hover:bg-corp-blue/60 transition-colors duration-300 flex items-center justify-center">
                <span className="text-white font-serif text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  {img.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
