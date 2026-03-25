import { motion, useInView, animate } from "motion/react";
import { MessageCircle } from "lucide-react";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({
  from,
  to,
  suffix = "",
}: {
  from: number;
  to: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(from);

  useEffect(() => {
    if (isInView) {
      const controls = animate(from, to, {
        duration: 2,
        ease: "easeOut",
        onUpdate(value) {
          setDisplayValue(Math.round(value));
        },
      });
      return () => controls.stop();
    }
  }, [from, to, isInView]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] md:h-screen md:min-h-[600px] flex flex-col overflow-hidden"
    >
      {/* Background Image & Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80"
          alt="Interior reformado de alta gama"
          width="1920"
          height="1080"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex-1 flex flex-col justify-center pt-32 pb-12 md:pt-20 md:pb-0">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-6"
          >
            ✦ Empresa líder en reformas en Asturias
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-[80px] leading-[1.1] text-white font-serif mb-6"
          >
            Tu hogar, <br />
            transformado.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-white/70 font-light mb-10 max-w-2xl leading-relaxed"
          >
            Reformas integrales, fachadas, baños, cocinas e instalaciones en
            Oviedo y Asturias. Presupuesto sin compromiso.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="https://wa.me/34629953068"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient text-white px-8 py-4 rounded-full text-lg font-medium shadow-xl shadow-elec-blue/20 hover:scale-105 transition-transform duration-300 flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              Solicitar presupuesto
            </a>
            <a
              href="#galeria"
              className="px-8 py-4 rounded-full text-lg font-medium text-white border border-white/30 hover:bg-white/10 transition-colors duration-300 flex items-center justify-center"
            >
              Ver nuestros trabajos
            </a>
          </motion.div>
        </div>
      </div>

      {/* Stats Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="relative md:absolute bottom-0 left-0 right-0 border-t border-white/10 bg-corp-blue/30 backdrop-blur-sm z-10 mt-auto md:mt-0"
      >
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-white/90 text-sm md:text-base font-medium flex items-center gap-3">
            <span className="text-elec-blue text-2xl font-serif">
              <AnimatedCounter from={0} to={500} suffix="+" />
            </span>{" "}
            Proyectos realizados
          </div>
          <div className="hidden md:block w-px h-8 bg-white/20" />
          <div className="text-white/90 text-sm md:text-base font-medium flex items-center gap-3">
            <span className="text-elec-blue text-2xl font-serif">
              <AnimatedCounter from={0} to={15} suffix="+" />
            </span>{" "}
            Años de experiencia
          </div>
          <div className="hidden md:block w-px h-8 bg-white/20" />
          <div className="text-white/90 text-sm md:text-base font-medium flex items-center gap-3">
            <span className="text-elec-blue text-2xl font-serif">
              <AnimatedCounter from={0} to={100} suffix="%" />
            </span>{" "}
            Garantía de calidad
          </div>
        </div>
      </motion.div>
    </section>
  );
}
