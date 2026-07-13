"use client";

import { motion } from "framer-motion";
import { Code2, BarChart3, Brain, Database } from "lucide-react";
import { FadeScaleReveal, SlideReveal, StaggerReveal, staggerChildVariants } from "./ScrollAnimations";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages & Query",
    icon: <Code2 className="w-5 h-5 text-accent-orange" />,
    skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "SQL", "UI", "UX", "HTML", "CSS"],
  },
  {
    title: "Data Analytics & BI",
    icon: <BarChart3 className="w-5 h-5 text-accent-orange" />,
    skills: ["Exploratory Data Analysis (EDA)", "Statistical Analysis", "Hypothesis Testing", "Power BI", "Advanced Excel"],
  },
  {
    title: "Machine / Deep Learning",
    icon: <Brain className="w-5 h-5 text-accent-orange" />,
    skills: ["Scikit-learn", "CNN (Keras/TensorFlow)", "OpenCV", "Deep Learning"],
  },
  {
    title: "Databases & Tools",
    icon: <Database className="w-5 h-5 text-accent-orange" />,
    skills: ["SQL", "MongoDB", "Git", "GitHub", "Jupyter Notebook", "VS Code"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 px-6 md:px-12 bg-secondary-bg overflow-hidden border-t border-white/[0.03]"
    >
      {/* Background glow */}
      <div className="absolute left-[-5%] bottom-[-5%] w-[400px] h-[400px] bg-accent-orange/[0.03] rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <SlideReveal direction="left" className="mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-accent-orange font-semibold mb-4 block">
            02 // Capabilities
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Technical Skills
          </h2>
          <div className="h-[2px] w-12 bg-accent-orange mt-6" />
        </SlideReveal>

        {/* Skills Cards Grid */}
        <StaggerReveal
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          staggerDelay={0.12}
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={staggerChildVariants}
              whileHover={{
                y: -5,
                boxShadow: "0 10px 30px -10px rgba(255, 106, 0, 0.12)",
                borderColor: "rgba(255, 106, 0, 0.25)",
              }}
              className="glass-card rounded-2xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                    {category.icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.05] hover:border-white/[0.12] text-text-muted hover:text-white transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </span>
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
