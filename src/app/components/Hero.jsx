"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Hero() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById("hero");
      if (!heroSection) return;

      const heroHeight = heroSection.offsetHeight;
      const scrollY = window.scrollY;

      const progress = Math.min(scrollY / (heroHeight * 0.5), 1);
      setScrollProgress(progress);

      const globalOverlay = document.getElementById("global-overlay");
      if (globalOverlay) {
        if (scrollY < heroHeight) {
          const opacity = Math.min(scrollY / (heroHeight * 0.7), 0.85);
          globalOverlay.style.background = `rgba(0, 0, 0, ${opacity})`;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="hero" className="min-h-screen relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute bottom-10 left-6 md:left-10 bebas-neue-font z-10"
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-7xl md:text-8xl text-white tracking-tight mb-4"
        >
          DAVID
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col"
        >
          <h2 className="text-10xl md:text-[13rem] text-white leading-[0.7]">
            DEVELOPER
          </h2>
          <h2 className="text-10xl md:text-[13rem] text-white leading-[0.7]">
            DESIGNER
          </h2>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute bottom-10 right-6 md:right-10 text-right max-w-lg z-10"
      >
        <div>
          <p className="text-white/90 text-2xl md:text-3xl leading-tight font-light tracking-tight brutalist-text">
            3 YEARS OF EXPERIENCE IN ANALYSIS AND
          </p>
          <p className="text-white/90 text-2xl md:text-3xl leading-tight font-light tracking-tight brutalist-text mt-3">
            DEVELOPMENT WITH GOOD KNOWLEDGE OF DATA MANAGEMENT
          </p>
          <p className="text-white/90 text-2xl md:text-3xl leading-tight font-light tracking-tight brutalist-text mt-3">
            WITH GREAT CHARACTER, WITH INITIATIVE AND ALWAYS
          </p>
          <p className="text-white/90 text-2xl md:text-3xl leading-tight font-light tracking-tight brutalist-text mt-3">
            WANTING TO LEARN MORE EVERY DAY
          </p>

          <div className="mt-8 pt-6 border-t border-white/20">
            <p className="text-white/90 text-xl md:text-2xl leading-tight font-light tracking-tight brutalist-text">
              I AM FASCINATED BY SAUSAGES
            </p>
            <p className="text-white/90 text-xl md:text-2xl leading-tight font-light tracking-tight brutalist-text mt-2">
              AND MUSIC MOTIVATES ME EVEN MORE
            </p>
          </div>

          <div className="mt-8">
            <a
              href="#contact"
              className="inline-block border border-white text-white px-8 py-4 text-base font-light tracking-widest brutalist-text hover:bg-white hover:text-black transition-all duration-300"
            >
              CONTACT ME
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
