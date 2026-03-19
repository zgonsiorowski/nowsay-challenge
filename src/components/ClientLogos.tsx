"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { clientLogos } from "@/lib/data";

export default function ClientLogos() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      {/* Subtle divider */}
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <p className="text-nowsay-white/30 font-mono text-xs tracking-[0.4em] uppercase">
            Brands We&apos;ve Worked With
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 md:gap-x-20">
          {clientLogos.map((client, i) => (
            <motion.div
              key={client}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group"
            >
              <span className="text-nowsay-white/20 group-hover:text-nowsay-gold/60 text-sm md:text-base font-display tracking-wider transition-colors duration-500 cursor-default">
                {client}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Cinematic line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.8, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-24 hr-cinematic h-px origin-left"
        />
      </div>
    </section>
  );
}
