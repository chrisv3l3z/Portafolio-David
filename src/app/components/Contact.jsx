"use client";
import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { useEffect, useState } from "react";

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById("contact");
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  const email = "cristianvelez0212@gmail.com";
  const phone = "+57 300 393 5794";
  const whatsappLink = `https://wa.me/${phone.replace(
    /\D/g,
    ""
  )}?text=${encodeURIComponent(
    "Hola David, vi tu portafolio y me gustaría contactarte..."
  )}`;

  return (
    <section
      id="contact"
      className={`section fade-section ${isVisible ? "visible" : ""}`}
    >
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-7xl md:text-8xl font-normal text-white mb-8 brutalist-text"
        >
          Contact
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-neutral-300 mb-12 max-w-3xl mx-auto leading-relaxed brutalist-text"
        >
          ¿Tienes un proyecto en mente? Estoy disponible para colaborar y crear
          soluciones digitales extraordinarias.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto"
        >
          <a
            href={`mailto:${email}`}
            className="bg-black/30 backdrop-blur-sm p-8 rounded-2xl hover-lift text-center group border border-white/10 hover:border-white/20 transition-all duration-300"
          >
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-white/10 rounded-full group-hover:bg-white/20 transition-colors">
                <Mail size={24} className="text-white" />
              </div>
            </div>
            <h3 className="font-medium text-white mb-3 text-lg">Email</h3>
            <p className="text-neutral-300 text-sm group-hover:text-white transition-colors">
              {email}
            </p>
            <p className="text-neutral-400 text-xs mt-3 group-hover:text-neutral-300 transition-colors">
              Respuesta en 24 horas
            </p>
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black/30 backdrop-blur-sm p-8 rounded-2xl hover-lift text-center group border border-white/10 hover:border-white/20 transition-all duration-300"
          >
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-green-500/20 rounded-full group-hover:bg-green-500/30 transition-colors">
                <Phone size={24} className="text-green-400" />
              </div>
            </div>
            <h3 className="font-medium text-white mb-3 text-lg">WhatsApp</h3>
            <p className="text-neutral-300 text-sm group-hover:text-white transition-colors">
              {phone}
            </p>
            <p className="text-neutral-400 text-xs mt-3 group-hover:text-neutral-300 transition-colors">
              Respuesta inmediata
            </p>
          </a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16 pt-8 border-t border-white/10"
        >
          <p className="text-neutral-400 text-sm">
            Siempre disponible para nuevos desafíos y colaboraciones
          </p>
        </motion.div>
      </div>
    </section>
  );
}
