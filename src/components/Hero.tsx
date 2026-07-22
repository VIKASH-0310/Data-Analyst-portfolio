"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowDown, Mail, Download } from "lucide-react";

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Simplified scroll-driven transforms — no blur filters
  const springConfig = { stiffness: 80, damping: 25, restDelta: 0.01 };
  const heroScale = useSpring(
    useTransform(scrollYProgress, [0, 0.8], [1, 0.92]),
    springConfig
  );
  const heroOpacity = useSpring(
    useTransform(scrollYProgress, [0, 0.6], [1, 0]),
    springConfig
  );
  const heroY = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -60]),
    springConfig
  );

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between px-6 md:px-12 py-24 overflow-hidden bg-pure-black select-none"
    >
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-accent-orange/10 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none -z-10" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none -z-20" />

      <motion.div
        style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
        className="flex-1 flex flex-col justify-center max-w-5xl mx-auto w-full will-change-transform"
      >
        {/* Subtitle Accent */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
          className="inline-flex items-center gap-2 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-accent-orange animate-pulse" />
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-accent-orange">
            Available for Opportunities
          </span>
        </motion.div>

        {/* Name Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
          className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight text-white mb-6"
        >
          VIKASH M
        </motion.h1>

        {/* Role Subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
          className="text-2xl sm:text-4xl md:text-5xl font-semibold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white via-[#FF8A3D] to-accent-orange leading-normal inline-block pb-1"
        >
          Data Analyst
        </motion.h2>

        {/* Profile Summary Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
          className="text-base sm:text-lg md:text-xl text-text-muted max-w-2xl leading-relaxed mb-12"
        >
          Results-driven Data Analyst with a B.Tech in AI & Data Science and hands-on experience in Python, SQL, Power BI, and exploratory data analysis. Verified proficiency in transforming raw data into meaningful decision-making tools.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="/api/resume"
            download="Vikash_M_Data_Analyst_Resume.pdf"
            className="orange-gradient-bg hover:opacity-95 text-white px-8 py-4 rounded-full font-medium flex items-center justify-center gap-2.5 shadow-[0_4px_20px_0_rgba(255,106,0,0.3)] transition-all duration-300 hover:scale-[1.02]"
          >
            <Download className="w-5 h-5" />
            Download Resume
          </a>

          <a
            href="#contact"
            onClick={handleContactClick}
            className="bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] text-white px-8 py-4 rounded-full font-medium flex items-center justify-center gap-2.5 transition-all duration-300 hover:scale-[1.02] backdrop-blur-md"
          >
            <Mail className="w-5 h-5 text-accent-orange" />
            Contact Me
          </a>
        </motion.div>
      </motion.div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="w-full flex justify-center pb-4"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-text-muted cursor-pointer"
          onClick={() => {
            const aboutSection = document.getElementById("about");
            if (aboutSection) {
              window.scrollTo({
                top: aboutSection.offsetTop - 80,
                behavior: "smooth",
              });
            }
          }}
        >
          <span className="text-xs uppercase tracking-widest font-medium">Scroll Down</span>
          <ArrowDown className="w-4 h-4 text-accent-orange" />
        </motion.div>
      </motion.div>
    </section>
  );
}
