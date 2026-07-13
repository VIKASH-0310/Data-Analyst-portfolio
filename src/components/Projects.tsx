"use client";

import { motion } from "framer-motion";
import { FolderGit2, Calendar, Target } from "lucide-react";
import { SlideReveal, StaggerReveal, staggerChildVariants } from "./ScrollAnimations";

interface Project {
  title: string;
  category: string;
  date: string;
  technologies: string[];
  features: string[];
}

const projects: Project[] = [
  {
    title: "Sales Performance Dashboard",
    category: "Data Analytics & BI",
    date: "Nov 2025 – Dec 2025",
    technologies: ["Power BI", "Excel", "DAX"],
    features: [
      "Designed an interactive dashboard tracking KPIs (revenue, regional sales, YoY growth) across 5,000+ transaction records.",
      "Applied DAX measures to surface trends; dashboard adopted as a weekly tool, optimizing operational decision speed.",
    ],
  },
  {
    title: "AI-Powered Waste Sorting",
    category: "Deep Learning - CNN",
    date: "Nov 2025 – Dec 2025",
    technologies: ["CNN (Keras/TensorFlow)", "Python", "EDA", "Data Augmentation"],
    features: [
      "Trained and fine-tuned a CNN model achieving 92% classification accuracy across recyclable and non-recyclable categories.",
      "Performed EDA to identify class imbalance; applied data augmentation techniques to maximize model generalization.",
    ],
  },
  {
    title: "Phishing URL Detection",
    category: "Systems & Security",
    date: "Jan 2026 – Mar 2026",
    technologies: ["Go", "Pattern-Matching Heuristics"],
    features: [
      "Implemented a pattern-matching heuristic engine in Go that classifies malicious URLs in real time with <50 ms response time.",
      "Designed edge-case handling logic that reduced false positives by 25% across a test dataset of 2,000 URLs.",
    ],
  },
  {
    title: "Face Recognition System",
    category: "Computer Vision",
    date: "Aug 2025 – Oct 2025",
    technologies: ["Python", "OpenCV"],
    features: [
      "Built a real-time face recognition system processing with 95%+ detection accuracy under varying conditions.",
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-24 px-6 md:px-12 bg-secondary-bg overflow-hidden border-t border-white/[0.03]"
    >
      <div className="absolute right-[-10%] top-[40%] w-[350px] h-[350px] bg-accent-orange/[0.02] rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <SlideReveal direction="left" className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-accent-orange font-semibold mb-4 block">
                04 // Showcase
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
                Technical Projects
              </h2>
              <div className="h-[2px] w-12 bg-accent-orange mt-6" />
            </div>
            <span className="text-sm text-text-muted font-mono self-start sm:self-auto">
              Total Projects: {projects.length}
            </span>
          </div>
        </SlideReveal>

        {/* Projects Grid */}
        <StaggerReveal
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          staggerDelay={0.1}
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={staggerChildVariants}
              whileHover={{
                y: -6,
                boxShadow: "0 15px 35px -10px rgba(255, 106, 0, 0.1)",
                borderColor: "rgba(255, 106, 0, 0.2)",
              }}
              className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 group border border-white/[0.05]"
            >
              <div>
                {/* Header info */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-text-muted">
                    <Calendar className="w-3.5 h-3.5 text-accent-orange" />
                    <span className="text-xs font-medium tracking-wider">{project.date}</span>
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full bg-white/[0.04] text-white/80 font-mono border border-white/[0.05]">
                    {project.category}
                  </span>
                </div>

                {/* Title */}
                <div className="flex items-start gap-3 mb-4">
                  <FolderGit2 className="w-5 h-5 text-accent-orange mt-1.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-accent-orange transition-colors">
                    {project.title}
                  </h3>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] sm:text-xs font-mono px-2 py-0.5 rounded bg-accent-orange/10 text-accent-orange border border-accent-orange/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Features list */}
                <div className="space-y-3.5">
                  {project.features.map((feature, featureIdx) => (
                    <div
                      key={featureIdx}
                      className="flex items-start gap-2.5"
                    >
                      <Target className="w-4 h-4 text-accent-orange/70 mt-1 flex-shrink-0" />
                      <p className="text-sm text-text-muted leading-relaxed">
                        {feature}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
