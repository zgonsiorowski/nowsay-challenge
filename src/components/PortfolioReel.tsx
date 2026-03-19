"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { portfolioProjects } from "@/lib/data";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof portfolioProjects)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const [isHovered, setIsHovered] = useState(false);

  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 1,
        delay: 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative flex flex-col ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      } gap-8 md:gap-16 items-center mb-32 md:mb-48`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Video */}
      <div className="relative w-full md:w-3/5 group">
        <motion.div
          animate={isHovered ? { scale: 1.02 } : { scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-video overflow-hidden"
        >
          {/* Gold border accent */}
          <div className="absolute inset-0 border border-nowsay-gold/10 z-10 pointer-events-none" />

          <iframe
            src={`https://player.vimeo.com/video/${project.vimeoId}?h=${project.unlisted_hash}&background=1&autoplay=0&loop=1&muted=1`}
            className="absolute inset-0 w-full h-full"
            allow="autoplay; fullscreen"
            frameBorder="0"
            title={project.title}
            loading="lazy"
          />

          {/* Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-nowsay-black/40 via-transparent to-nowsay-black/20 pointer-events-none" />
        </motion.div>

        {/* Project number */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className={`absolute -bottom-4 ${
            isEven ? "-left-2 md:-left-6" : "-right-2 md:-right-6"
          } text-7xl md:text-9xl font-display font-bold text-nowsay-gold/[0.07] select-none`}
        >
          {String(index + 1).padStart(2, "0")}
        </motion.span>
      </div>

      {/* Info */}
      <div className={`w-full md:w-2/5 ${isEven ? "md:pl-4" : "md:pr-4"}`}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? 40 : -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-nowsay-gold font-mono text-xs tracking-[0.3em] uppercase block mb-3">
            {project.category}
          </span>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-nowsay-white mb-4 leading-tight">
            {project.title}
          </h3>
          <p className="text-nowsay-white/50 font-body text-base leading-relaxed mb-6">
            {project.description}
          </p>
          <a
            href={project.vimeoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-nowsay-gold text-sm tracking-widest uppercase font-mono hover:text-nowsay-warm transition-colors duration-300"
          >
            Watch Full Film
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function PortfolioReel() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // Show 6 featured projects
  const featured = portfolioProjects.slice(0, 6);

  return (
    <section id="work" ref={sectionRef} className="relative py-24 md:py-40">
      {/* Vertical tracking line */}
      <div className="absolute left-8 md:left-16 top-0 bottom-0 w-px bg-nowsay-smoke">
        <motion.div
          style={{ height: lineHeight }}
          className="w-full bg-gradient-to-b from-nowsay-gold via-nowsay-gold/50 to-transparent"
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        {/* Section Header */}
        <div ref={headerRef} className="mb-24 md:mb-40 pl-8 md:pl-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-nowsay-gold font-mono text-xs tracking-[0.4em] uppercase block mb-4"
          >
            Selected Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-nowsay-white leading-tight"
          >
            Stories We&apos;ve
            <br />
            <span className="italic font-normal text-nowsay-white/70">
              Brought to Life
            </span>
          </motion.h2>
        </div>

        {/* Projects */}
        <div className="pl-8 md:pl-16">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-3 text-nowsay-gold font-mono text-sm tracking-[0.3em] uppercase hover:text-nowsay-warm transition-colors duration-300 group"
          >
            <span className="w-12 h-px bg-nowsay-gold/40 group-hover:w-20 transition-all duration-500" />
            See More Projects
            <span className="w-12 h-px bg-nowsay-gold/40 group-hover:w-20 transition-all duration-500" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
