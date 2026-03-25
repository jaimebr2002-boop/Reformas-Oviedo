import { motion, useInView, animate } from "motion/react";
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

export default function Stats() {
  const stats = [
    { number: 500, suffix: "+", label: "Proyectos realizados" },
    { number: 15, suffix: "+", label: "Años de experiencia" },
    { number: 100, suffix: "%", label: "Garantía de calidad" },
    { number: 100, suffix: "%", label: "Financiación disponible" },
  ];

  return (
    <section className="py-24 dark-gradient text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center"
            >
              <span className="text-5xl md:text-6xl font-serif font-bold mb-4 text-white">
                <AnimatedCounter
                  from={0}
                  to={stat.number}
                  suffix={stat.suffix}
                />
              </span>
              <span className="text-white/70 text-sm md:text-base font-medium uppercase tracking-wider">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
