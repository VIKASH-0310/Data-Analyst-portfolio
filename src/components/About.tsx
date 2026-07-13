"use client";

import { FadeScaleReveal, SlideReveal, TextReveal, Parallax } from "./ScrollAnimations";

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-[70vh] flex items-center py-24 px-6 md:px-12 bg-pure-black overflow-hidden"
    >
      {/* Background design elements */}
      <Parallax offset={60}>
        <div className="absolute right-[-10%] top-[20%] w-[300px] h-[300px] bg-accent-orange/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      </Parallax>

      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Section title left */}
          <div className="lg:col-span-4">
            <SlideReveal direction="left" className="sticky top-28">
              <span className="text-xs uppercase tracking-[0.25em] text-accent-orange font-semibold mb-4 block">
                01 // Introduction
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
                About Me
              </h2>
              <div className="h-[2px] w-12 bg-accent-orange mt-6" />
            </SlideReveal>
          </div>

          {/* Main content right */}
          <div className="lg:col-span-8 space-y-8">
            <TextReveal
              text="I am a results-driven Data Analyst specializing in transforming complex, unstructured datasets into clear, actionable business strategies."
              className="text-xl sm:text-3xl font-light text-white leading-relaxed font-sans"
            />

            <FadeScaleReveal>
              <p className="text-base sm:text-lg text-text-muted leading-relaxed">
                With a solid educational foundation in <strong>B.Tech in Artificial Intelligence & Data Science</strong>, my expertise bridges the gap between deep technical analysis and practical decision-making tools. I leverage modern languages, database management systems, and business intelligence suites to extract insights that optimize speed and accuracy.
              </p>
            </FadeScaleReveal>

            {/* Micro Highlights Grid */}
            <FadeScaleReveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/[0.08]">
                <div>
                  <span className="text-xs uppercase tracking-widest text-accent-orange font-medium block mb-2">
                    Academic Focus
                  </span>
                  <p className="text-sm text-text-muted">
                    B.Tech in AI & Data Science (CGPA: 8.0/10) with deep training in Machine Learning, Statistical Analysis, and Database Architecture.
                  </p>
                </div>
                
                <div>
                  <span className="text-xs uppercase tracking-widest text-accent-orange font-medium block mb-2">
                    Analytical Philosophy
                  </span>
                  <p className="text-sm text-text-muted">
                    Focusing on statistical validation, hypothesis testing, predictive model optimization, and interactive, self-service dashboard delivery.
                  </p>
                </div>
              </div>
            </FadeScaleReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
