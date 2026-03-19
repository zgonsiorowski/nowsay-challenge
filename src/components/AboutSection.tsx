"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-50px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  const stats = [
    { value: "500+", label: "Projects Delivered" },
    { value: "12+", label: "Years in Production" },
    { value: "50+", label: "National Brands" },
    { value: "∞", label: "Stories Untold" },
  ];

  return (
    <section id="about" ref={sectionRef} className="relative py-24 md:py-40 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Left — Content */}
          <div ref={headerRef}>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-nowsay-gold font-mono text-xs tracking-[0.4em] uppercase block mb-4"
            >
              About Nowsay
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-nowsay-white leading-tight mb-8"
            >
              Charlotte&apos;s
              <br />
              <span className="italic font-normal text-nowsay-white/70">
                Creative Engine
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="space-y-6"
            >
              <p className="text-nowsay-white/60 font-body text-base md:text-lg leading-relaxed">
                Nowsay is an award-winning video production company based in Charlotte, North Carolina — available nationwide. We believe every brand has a story worth telling, and every story deserves to be told with cinematic craft.
              </p>
              <p className="text-nowsay-white/60 font-body text-base md:text-lg leading-relaxed">
                From Fortune 500 giants like Coca-Cola and Toyota to local businesses building their first brand film, we bring the same obsessive attention to detail, the same cinema-grade production values, and the same creative ambition to every project.
              </p>
              <p className="text-nowsay-white/40 font-body text-base leading-relaxed">
                Our team combines veteran cinematographers, editors, motion designers, and strategists who live and breathe visual storytelling. We don&apos;t just point cameras — we craft experiences that move audiences and grow brands.
              </p>
            </motion.div>

            {/* Values */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={headerInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mt-12 grid grid-cols-2 gap-6"
            >
              {["Cinematic Quality", "Strategic Thinking", "Obsessive Detail", "Genuine Partnership"].map(
                (value, i) => (
                  <div key={value} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-nowsay-gold rounded-full" />
                    <span className="text-nowsay-white/50 font-mono text-xs tracking-wider uppercase">
                      {value}
                    </span>
                  </div>
                )
              )}
            </motion.div>
          </div>

          {/* Right — Visual element */}
          <motion.div style={{ y: imageY }} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              {/* Embedded showreel as visual */}
              <div className="absolute inset-0 bg-nowsay-charcoal">
                <iframe
                  src="https://player.vimeo.com/video/1053521218?h=8ad0fb6ff8&background=1&autoplay=1&loop=1&muted=1"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full"
                  style={{ width: "177.78%", height: "177.78%" }}
                  allow="autoplay"
                  frameBorder="0"
                  title="About visual"
                  loading="lazy"
                />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-nowsay-black/60 via-transparent to-nowsay-black/20" />
              {/* Border accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-nowsay-gold/40" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-nowsay-gold/40" />
            </div>

            {/* Floating label */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={headerInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute -bottom-6 -left-6 md:-left-12 bg-nowsay-black border border-nowsay-gold/20 px-6 py-4"
            >
              <p className="text-nowsay-gold font-mono text-xs tracking-[0.3em] uppercase">
                Est. Charlotte, NC
              </p>
              <p className="text-nowsay-white/60 font-body text-sm mt-1">
                Available Nationwide
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <div ref={statsRef} className="mt-32 md:mt-40">
          <div className="hr-cinematic h-px mb-16" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="text-center"
              >
                <p className="text-3xl md:text-5xl font-display font-bold text-nowsay-gold mb-2">
                  {stat.value}
                </p>
                <p className="text-nowsay-white/30 font-mono text-xs tracking-[0.2em] uppercase">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
