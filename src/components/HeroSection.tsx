"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden">
      {/* Video Background with cinematic fallback */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <div className="absolute inset-0 bg-nowsay-black">
          {/* Cinematic gradient background (always visible) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 30% 50%, rgba(200,164,94,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(40,35,25,1) 0%, rgba(10,10,10,1) 70%)",
            }}
          />
          {/* Video overlay */}
          <iframe
            src="https://player.vimeo.com/video/1109413902?h=bd4c361b90&background=1&autoplay=1&loop=1&muted=1&quality=1080p"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] min-w-full min-h-full"
            style={{ aspectRatio: "16/9" }}
            allow="autoplay; fullscreen"
            frameBorder="0"
            title="Nowsay showreel"
          />
        </div>
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-nowsay-black/60 via-nowsay-black/30 to-nowsay-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-nowsay-black/50 via-transparent to-nowsay-black/50" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col justify-end pb-24 md:pb-32 px-8 md:px-16 max-w-[1440px] mx-auto"
      >
        {/* Top line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "60px" }}
          transition={{ duration: 1.5, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="h-px bg-nowsay-gold mb-8"
        />

        <div className="overflow-hidden">
          <motion.p
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="text-nowsay-gold font-mono text-xs md:text-sm tracking-[0.3em] uppercase mb-4"
          >
            Award-Winning Video Production — Charlotte, NC
          </motion.p>
        </div>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.95] mb-6"
          >
            We Don&apos;t Make
            <br />
            <span className="text-gold-gradient">Videos.</span>
            <br />
            We Tell <span className="italic font-normal">Stories.</span>
          </motion.h1>
        </div>

        <div className="overflow-hidden">
          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-nowsay-white/60 font-body text-base md:text-lg max-w-xl leading-relaxed mb-10"
          >
            From Fortune 500 brands to local legends — we craft visual stories
            that move audiences, build brands, and drive results.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-nowsay-gold text-nowsay-black font-body text-sm tracking-widest uppercase font-semibold hover:bg-nowsay-warm transition-all duration-500"
          >
            View Our Work
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-4 border border-nowsay-white/20 text-nowsay-white font-body text-sm tracking-widest uppercase hover:border-nowsay-gold/50 hover:text-nowsay-gold transition-all duration-500"
          >
            Start a Project
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-nowsay-white/30 text-xs tracking-[0.3em] uppercase font-mono">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-nowsay-gold/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
