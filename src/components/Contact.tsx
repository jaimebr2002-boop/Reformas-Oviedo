import { motion } from "motion/react";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contacto" className="py-24 md:py-32 bg-[#F5F4F1]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-elec-blue font-semibold text-sm tracking-wider uppercase mb-4 block">
            Contacto
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal">
            Hablemos de tu proyecto
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-[20px] p-8 md:p-12 shadow-xl shadow-charcoal/5 flex flex-col h-full"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 bg-elec-blue rounded-bl-lg rounded-tr-lg flex items-center justify-center">
                <div className="w-3 h-3 border-2 border-white rounded-sm" />
              </div>
              <span className="text-2xl font-serif font-bold text-corp-blue">
                Reformas Oviedo
              </span>
            </div>

            <div className="space-y-6 mb-12 flex-1">
              <div className="flex items-start gap-4">
                <MapPin className="text-elec-blue shrink-0 mt-1" />
                <p className="text-charcoal/80">
                  C/ Ildefonso Sánchez del Río, 1 Bajo
                  <br />
                  33001 Oviedo, Asturias
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-elec-blue shrink-0" />
                <div className="flex flex-col">
                  <a
                    href="tel:+34629953068"
                    className="text-charcoal/80 hover:text-elec-blue transition-colors"
                  >
                    629 95 30 68
                  </a>
                  <a
                    href="tel:+34984499309"
                    className="text-charcoal/80 hover:text-elec-blue transition-colors"
                  >
                    984 499 309
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-elec-blue shrink-0" />
                <a
                  href="mailto:reformasoviedo@reformasoviedo.com"
                  className="text-charcoal/80 hover:text-elec-blue transition-colors break-all"
                >
                  reformasoviedo@reformasoviedo.com
                </a>
              </div>
            </div>

            <a
              href="https://wa.me/34629953068"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#25D366] text-white px-6 py-4 rounded-xl text-lg font-medium shadow-lg shadow-[#25D366]/20 hover:scale-[1.02] transition-transform duration-300 flex items-center justify-center gap-2"
            >
              <MessageCircle size={24} />
              Escríbenos por WhatsApp
            </a>

            <div className="mt-8 h-48 rounded-xl overflow-hidden bg-gray-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2892.486745143314!2d-5.8454224!3d43.362148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd368c9a5b5b5b5b%3A0x5b5b5b5b5b5b5b5b!2sC.%20Ildefonso%20S%C3%A1nchez%20del%20R%C3%ADo%2C%201%2C%2033001%20Oviedo%2C%20Asturias!5e0!3m2!1ses!2ses!4v1620000000000!5m2!1ses!2ses"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-[20px] p-8 md:p-12 shadow-xl shadow-charcoal/5"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  className="peer w-full border-b-2 border-charcoal/10 bg-transparent pt-6 pb-2 text-charcoal focus:border-elec-blue focus:outline-none transition-colors"
                  placeholder=" "
                  required
                />
                <label
                  htmlFor="name"
                  className="absolute left-0 top-0 translate-y-6 text-charcoal/50 text-base transition-transform duration-300 origin-left peer-placeholder-shown:translate-y-6 peer-placeholder-shown:scale-100 peer-focus:translate-y-0 peer-focus:scale-75 peer-focus:text-elec-blue will-change-transform"
                >
                  Nombre completo
                </label>
              </div>

              <div className="relative">
                <input
                  type="tel"
                  id="phone"
                  className="peer w-full border-b-2 border-charcoal/10 bg-transparent pt-6 pb-2 text-charcoal focus:border-elec-blue focus:outline-none transition-colors"
                  placeholder=" "
                  required
                />
                <label
                  htmlFor="phone"
                  className="absolute left-0 top-0 translate-y-6 text-charcoal/50 text-base transition-transform duration-300 origin-left peer-placeholder-shown:translate-y-6 peer-placeholder-shown:scale-100 peer-focus:translate-y-0 peer-focus:scale-75 peer-focus:text-elec-blue will-change-transform"
                >
                  Teléfono
                </label>
              </div>

              <div className="relative pt-4">
                <select
                  id="service"
                  className="w-full border-b-2 border-charcoal/10 bg-transparent py-2 text-charcoal focus:border-elec-blue focus:outline-none transition-colors appearance-none"
                  required
                  defaultValue=""
                >
                  <option value="" disabled hidden>
                    Tipo de servicio
                  </option>
                  <option value="reforma-integral">Reforma Integral</option>
                  <option value="bano">Reforma de Baño</option>
                  <option value="cocina">Reforma de Cocina</option>
                  <option value="fachada">Rehabilitación de Fachada</option>
                  <option value="cubierta">Cubiertas y Tejados</option>
                  <option value="impermeabilizacion">Impermeabilización</option>
                  <option value="fontaneria">Fontanería</option>
                  <option value="electricidad">Electricidad</option>
                  <option value="desatascos">Desatascos</option>
                  <option value="otro">Otro</option>
                </select>
                <div className="absolute right-0 top-8 pointer-events-none text-charcoal/50">
                  ▼
                </div>
              </div>

              <div className="relative pt-2">
                <textarea
                  id="message"
                  rows={4}
                  className="peer w-full border-b-2 border-charcoal/10 bg-transparent pt-6 pb-2 text-charcoal focus:border-elec-blue focus:outline-none transition-colors resize-none"
                  placeholder=" "
                  required
                ></textarea>
                <label
                  htmlFor="message"
                  className="absolute left-0 top-0 translate-y-6 text-charcoal/50 text-base transition-transform duration-300 origin-left peer-placeholder-shown:translate-y-6 peer-placeholder-shown:scale-100 peer-focus:translate-y-0 peer-focus:scale-75 peer-focus:text-elec-blue will-change-transform"
                >
                  Descripción del proyecto
                </label>
              </div>

              <button
                type="submit"
                className="w-full btn-gradient text-white px-6 py-4 rounded-xl text-lg font-medium shadow-lg shadow-elec-blue/20 hover:scale-[1.02] transition-transform duration-300 mt-4"
              >
                Enviar consulta
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
