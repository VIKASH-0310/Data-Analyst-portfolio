"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";

// Smooth spring config for Apple-like feel
const smoothSpring = { stiffness: 100, damping: 30, restDelta: 0.001 };

/**
 * Parallax wrapper — children move at a different rate than scroll.
 */
export function Parallax({
  children,
  offset = 80,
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
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Fade-scale reveal — fades in and scales from 0.92 → 1 as it enters viewport.
 * Apple uses this for product images and hero blocks.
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
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.4"],
  });
  const rawOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const rawScale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const rawY = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const rawBlur = useTransform(scrollYProgress, [0, 0.5], [8, 0]);

  const opacity = useSpring(rawOpacity, smoothSpring);
  const scale = useSpring(rawScale, smoothSpring);
  const y = useSpring(rawY, smoothSpring);

  return (
    <div ref={ref}>
      <motion.div
        style={{
          opacity,
          scale,
          y,
          filter: useTransform(rawBlur, (v) => `blur(${v}px)`),
        }}
        className={className}
        transition={{ delay }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Horizontal slide reveal — slides from left or right as element scrolls in.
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
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.35"],
  });
  const xStart = direction === "left" ? -80 : 80;
  const rawX = useTransform(scrollYProgress, [0, 1], [xStart, 0]);
  const rawOpacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  const x = useSpring(rawX, smoothSpring);
  const opacity = useSpring(rawOpacity, smoothSpring);

  return (
    <div ref={ref}>
      <motion.div style={{ x, opacity }} className={className}>
        {children}
      </motion.div>
    </div>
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
      viewport={{ once: true, margin: "-80px" }}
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
  hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/**
 * Text reveal — each word fades in from blur as you scroll.
 * Classic Apple typography effect.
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
    offset: ["start 0.85", "start 0.25"],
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
  const blur = useTransform(progress, range, [4, 0]);

  return (
    <motion.span
      style={{
        opacity,
        filter: useTransform(blur, (v) => `blur(${v}px)`),
      }}
      className="inline-block will-change-transform"
    >
      {word}
    </motion.span>
  );
}

/**
 * Scale-on-scroll hero — element scales down slightly as you scroll past.
 * Used on Apple hero sections.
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
    useTransform(scrollYProgress, [0, 1], [1, 0.88]),
    smoothSpring
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.8], [1, 0]),
    smoothSpring
  );
  const borderRadius = useTransform(scrollYProgress, [0, 0.5], [0, 24]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity, borderRadius }}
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
    stiffness: 200,
    damping: 50,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "left" }}
      className={`fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#FF6A00] to-[#FF3C00] z-[100] ${className}`}
    />
  );
}
