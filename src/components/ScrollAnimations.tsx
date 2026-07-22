"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";

// Lighter spring config — less stiffness = fewer repaints
const smoothSpring = { stiffness: 80, damping: 25, restDelta: 0.01 };

/**
 * Parallax wrapper — children move at a different rate than scroll.
 */
export function Parallax({
  children,
  offset = 60,
  className = "",
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useSpring(
    useTransform(scrollYProgress, [0, 1], [offset, -offset]),
    smoothSpring
  );

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Fade-scale reveal — fades in and scales from 0.95 → 1 as it enters viewport.
 * Removed expensive blur filter for GPU-friendly opacity + transform only.
 */
export function FadeScaleReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Horizontal slide reveal — slides from left or right as element scrolls in.
 * Uses viewport-triggered animation instead of continuous scroll tracking.
 */
export function SlideReveal({
  children,
  className = "",
  direction = "left",
}: {
  children: React.ReactNode;
  className?: string;
  direction?: "left" | "right";
}) {
  const xStart = direction === "left" ? -60 : 60;

  return (
    <motion.div
      initial={{ opacity: 0, x: xStart }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Stagger container for children that animate in sequence on scroll.
 */
export function StaggerReveal({
  children,
  className = "",
  staggerDelay = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: staggerDelay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const staggerChildVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

/**
 * Text reveal — each word fades in as you scroll.
 * Removed per-word blur filter which was extremely expensive on mobile.
 */
export function TextReveal({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.3"],
  });

  const words = text.split(" ");

  return (
    <div ref={ref} className={className}>
      <span className="flex flex-wrap gap-x-[0.3em]">
        {words.map((word, i) => {
          const start = i / words.length;
          const end = Math.min(start + 1 / words.length + 0.15, 1);
          return (
            <WordReveal
              key={`${word}-${i}`}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
            />
          );
        })}
      </span>
    </div>
  );
}

function WordReveal({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className="inline-block"
    >
      {word}
    </motion.span>
  );
}

/**
 * Scale-on-scroll hero — element scales down slightly as you scroll past.
 * Simplified to reduce per-frame calculations.
 */
export function HeroScaleDown({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useSpring(
    useTransform(scrollYProgress, [0, 1], [1, 0.92]),
    smoothSpring
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.8], [1, 0]),
    smoothSpring
  );

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity }}
      className={`${className} will-change-transform origin-center`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Progress line — a horizontal line that grows with scroll progress.
 */
export function ScrollProgressLine({ className = "" }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 40,
    restDelta: 0.01,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "left" }}
      className={`fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#FF6A00] to-[#FF3C00] z-[100] ${className}`}
    />
  );
}
