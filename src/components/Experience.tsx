"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { SlideReveal, FadeScaleReveal } from "./ScrollAnimations";

interface Internship {
  role: string;
  company: string;
  period: string;
  points: string[];
}

const internships: Internship[] = [
  {
    role: "Data Science Intern",
    company: "Uletkz Solution",
    period: "June 2025 – July 2025",
    points: [
      "Executed end-to-end workflows on datasets of 10,000+ records, covering data collection, cleaning, and EDA using Python.",
      "Built and evaluated 3+ predictive models using Scikit-learn, achieving improved accuracy via hyperparameter tuning.",
      "Conducted statistical analysis and hypothesis testing to identify key business drivers, reducing reporting turnaround by ~20%.",
    ],
  },
  {
    role: "Software Development Intern",
    company: "MSME",
    period: "July 2024 – August 2024",
    points: [
      "Developed 5+ C++ mini-projects demonstrating Object-Oriented Programming, data structures, and algorithmic problem-solving.",
      "Collaborated in a professional environment, following industry code review and documentation best practices.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 px-6 md:px-12 bg-pure-black overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <SlideReveal direction="left" className="mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-accent-orange font-semibold mb-4 block">
            03 // Timeline
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Professional Internships
          </h2>
          <div className="h-[2px] w-12 bg-accent-orange mt-6" />
        </SlideReveal>

        {/* Experience Timeline */}
        <div className="relative pl-6 md:pl-8 border-l border-white/[0.08] ml-4 md:ml-6 space-y-12">
          {internships.map((internship, index) => (
            <FadeScaleReveal key={`${internship.role}-${index}`}>
              <div className="relative">
                {/* Timeline dot */}
                <div className="absolute left-[-31px] md:left-[-39px] top-1.5 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-[#050505] border-2 border-accent-orange flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent-orange" />
                  </div>
                </div>

                {/* Card Container */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Date/Company block */}
                  <div className="lg:col-span-4 space-y-1">
                    <span className="text-xs font-semibold tracking-wider text-accent-orange uppercase block">
                      {internship.period}
                    </span>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {internship.company}
                    </h3>
                  </div>

                  {/* Content block */}
                  <div className="lg:col-span-8 glass-card rounded-2xl p-6 sm:p-8 hover:border-white/[0.12] transition-colors duration-300">
                    <div className="flex items-center gap-2 mb-4">
                      <Briefcase className="w-4 h-4 text-accent-orange" />
                      <h4 className="text-lg font-semibold text-white">
                        {internship.role}
                      </h4>
                    </div>

                    <ul className="space-y-3.5 list-none pl-0">
                      {internship.points.map((point, ptIdx) => (
                        <li key={ptIdx} className="text-sm sm:text-base text-text-muted leading-relaxed flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-orange mt-2 flex-shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </FadeScaleReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
