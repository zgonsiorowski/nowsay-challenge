"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { testimonials, portfolioProjects } from "@/lib/data";

function TestimonialBlock({
  testimonial,
  index,
}: {
  testimonial: (typeof testimonials)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  const project = testimonial.projectId
    ? portfolioProjects.find((p) => p.id === testimonial.projectId)
    : null;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <motion.div
      ref={ref}
      className="relative min-h-[70vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background video for projects with matching video */}
      {project && (
        <div className="absolute inset-0 opacity-20">
          <iframe
            src={`https://player.vimeo.com/video/${project.vimeoId}?h=${project.unlisted_hash}&background=1&autoplay=1&loop=1&muted=1`}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] min-w-full min-h-full"
            style={{ aspectRatio: "16/9" }}
            allow="autoplay"
            frameBorder="0"
            title={`${testimonial.company} background`}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-nowsay-black/70" />
        </div>
      )}

      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-nowsay-black via-transparent to-nowsay-black" />

      <motion.div
        style={{ y }}
        className="relative z-10 max-w-4xl mx-auto px-8 md:px-16 text-center"
      >
        {/* Quote mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <span className="text-nowsay-gold/20 font-display text-[120px] md:text-[180px] leading-none select-none">
            &ldquo;
          </span>
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl md:text-3xl lg:text-4xl font-display text-nowsay-white leading-relaxed mb-10 -mt-20 md:-mt-32"
        >
          {testimonial.quote}
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="w-12 h-px bg-nowsay-gold/40 mx-auto mb-6" />
          <p className="text-nowsay-gold font-mono text-xs tracking-[0.3em] uppercase mb-1">
            {testimonial.author}
          </p>
          <p className="text-nowsay-white/40 font-body text-sm">
            {testimonial.company}
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section className="relative">
      {/* Section intro */}
      <div ref={headerRef} className="py-20 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-nowsay-gold font-mono text-xs tracking-[0.4em] uppercase block mb-4"
        >
          Client Stories
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-6xl font-display font-bold text-nowsay-white"
        >
          In Their <span className="italic font-normal text-nowsay-white/70">Words</span>
        </motion.h2>
      </div>

      {/* Full-viewport testimonials */}
      {testimonials.map((testimonial, i) => (
        <TestimonialBlock key={i} testimonial={testimonial} index={i} />
      ))}
    </section>
  );
}
