"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar } from "lucide-react";
import { SlideReveal, FadeScaleReveal, StaggerReveal, staggerChildVariants } from "./ScrollAnimations";

interface Certification {
  title: string;
  provider: string;
  year: string;
}

const certifications: Certification[] = [
  {
    title: "Data Analytics Simulation",
    provider: "Deloitte",
    year: "2025",
  },
  {
    title: "Database Fundamentals",
    provider: "MongoDB",
    year: "2025",
  },
  {
    title: "C++ Programming",
    provider: "MSME",
    year: "2024",
  },
];

export default function EducationCertifications() {
  return (
    <section
      id="education"
      className="relative py-24 px-6 md:px-12 bg-pure-black overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          
          {/* Education Column */}
          <div className="lg:col-span-6 space-y-12">
            <SlideReveal direction="left">
              <span className="text-xs uppercase tracking-[0.25em] text-accent-orange font-semibold mb-4 block">
                05 // Academic Background
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
                Education
              </h2>
              <div className="h-[2px] w-12 bg-accent-orange mt-6" />
            </SlideReveal>

            {/* Vertical timeline for education */}
            <FadeScaleReveal>
              <div className="relative pl-6 border-l border-white/[0.08] ml-2">
                <div className="relative">
                  {/* Node dot */}
                  <div className="absolute left-[-31px] top-1.5 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-[#050505] border-2 border-accent-orange flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-orange" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="text-xs font-semibold tracking-wider text-accent-orange uppercase block">
                      Graduated - 2026
                    </span>
                    
                    <div className="flex items-start gap-2.5">
                      <GraduationCap className="w-5 h-5 text-white mt-1 flex-shrink-0" />
                      <h3 className="text-xl font-bold text-white tracking-tight">
                        B.Tech in Artificial Intelligence & Data Science
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-text-muted">
                      S.A. Engineering College, Chennai
                    </p>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.05] text-xs text-white">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      CGPA: 8.0 / 10
                    </div>
                  </div>
                </div>
              </div>
            </FadeScaleReveal>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-6 space-y-12">
            <SlideReveal direction="right">
              <span className="text-xs uppercase tracking-[0.25em] text-accent-orange font-semibold mb-4 block">
                06 // Credentials
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
                Certifications
              </h2>
              <div className="h-[2px] w-12 bg-accent-orange mt-6" />
            </SlideReveal>

            <StaggerReveal className="space-y-4" staggerDelay={0.12}>
              {certifications.map((cert) => (
                <motion.div
                  key={cert.title}
                  variants={staggerChildVariants}
                  whileHover={{
                    x: 4,
                    borderColor: "rgba(255, 106, 0, 0.2)",
                    backgroundColor: "rgba(255, 255, 255, 0.02)",
                  }}
                  className="glass-card rounded-2xl p-6 border border-white/[0.05] transition-all duration-300 flex items-center justify-between"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-accent-orange">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                        {cert.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-text-muted mt-1">
                        {cert.provider}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1.5 text-text-muted text-xs font-mono bg-white/[0.03] border border-white/[0.05] px-2.5 py-1 rounded-md">
                    <Calendar className="w-3.5 h-3.5" />
                    {cert.year}
                  </div>
                </motion.div>
              ))}
            </StaggerReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
