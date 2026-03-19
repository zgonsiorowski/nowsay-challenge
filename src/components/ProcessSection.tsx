"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { processSteps } from "@/lib/data";

function ProcessStep({
  step,
  index,
}: {
  step: (typeof processSteps)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -60 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative flex gap-8 md:gap-16 items-start group"
    >
      {/* Step Number */}
      <div className="flex-shrink-0 relative">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-16 h-16 md:w-20 md:h-20 border border-nowsay-gold/30 flex items-center justify-center relative"
        >
          <span className="text-nowsay-gold font-display text-2xl md:text-3xl font-bold">
            {step.number}
          </span>
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-nowsay-gold" />
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-nowsay-gold" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-nowsay-gold" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-nowsay-gold" />
        </motion.div>
        {/* Connecting line */}
        {index < processSteps.length - 1 && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="absolute top-full left-1/2 -translate-x-1/2 w-px h-24 md:h-32 bg-gradient-to-b from-nowsay-gold/30 to-transparent origin-top"
          />
        )}
      </div>

      {/* Content */}
      <div className="pb-24 md:pb-32">
        <h3 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-nowsay-white mb-4 group-hover:text-nowsay-gold transition-colors duration-500">
          {step.title}
        </h3>
        <p className="text-nowsay-white/50 font-body text-base md:text-lg leading-relaxed mb-4 max-w-xl">
          {step.description}
        </p>
        <p className="text-nowsay-gold/60 font-mono text-xs tracking-wider italic">
          {step.detail}
        </p>
      </div>
    </motion.div>
  );
}

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section id="process" ref={sectionRef} className="relative py-24 md:py-40 overflow-hidden">
      {/* Subtle background texture */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 opacity-[0.02]"
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(200, 164, 94, 0.5) 2px,
              rgba(200, 164, 94, 0.5) 3px
            )`,
            backgroundSize: "100% 60px",
          }}
        />
      </motion.div>

      <div className="relative max-w-[1440px] mx-auto px-8 md:px-16">
        {/* Section Header */}
        <div ref={headerRef} className="mb-20 md:mb-32 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-nowsay-gold font-mono text-xs tracking-[0.4em] uppercase block mb-4"
          >
            How We Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-nowsay-white leading-tight"
          >
            Three Steps to
            <br />
            <span className="italic font-normal text-nowsay-white/70">
              Extraordinary
            </span>
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="max-w-3xl mx-auto">
          {processSteps.map((step, i) => (
            <ProcessStep key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
