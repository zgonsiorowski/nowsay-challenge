"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="relative py-32 md:py-48 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-nowsay-black via-nowsay-dark to-nowsay-black" />

      {/* Anamorphic light streak */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-nowsay-gold/10 to-transparent -translate-y-1/2" />

      <div ref={ref} className="relative max-w-[1440px] mx-auto px-8 md:px-16 text-center">
        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-nowsay-gold font-mono text-xs tracking-[0.4em] uppercase block mb-6"
        >
          Ready to Create?
        </motion.span>

        {/* Main heading */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-nowsay-white leading-[0.95] mb-8"
        >
          Let&apos;s Create
          <br />
          Something{" "}
          <span className="text-gold-gradient italic font-normal">
            Incredible
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-nowsay-white/50 font-body text-lg md:text-xl max-w-2xl mx-auto mb-14 leading-relaxed"
        >
          Every great project starts with a conversation. Tell us about your
          vision, and we&apos;ll show you what&apos;s possible.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20"
        >
          <a
            href="tel:+18337040420"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-nowsay-gold text-nowsay-black font-body text-sm tracking-widest uppercase font-semibold hover:bg-nowsay-warm transition-all duration-500"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
              />
            </svg>
            Schedule a Call
          </a>
          <a
            href="mailto:contact@nowsay.com"
            className="inline-flex items-center gap-3 px-10 py-5 border border-nowsay-white/20 text-nowsay-white font-body text-sm tracking-widest uppercase hover:border-nowsay-gold/50 hover:text-nowsay-gold transition-all duration-500"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
              />
            </svg>
            Send an Email
          </a>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="space-y-3"
        >
          <p className="text-nowsay-white/30 font-mono text-sm">
            <a href="tel:+18337040420" className="hover:text-nowsay-gold transition-colors duration-300">
              +1 (833) 704-0420
            </a>
            <span className="mx-4 text-nowsay-gold/20">|</span>
            <a href="mailto:contact@nowsay.com" className="hover:text-nowsay-gold transition-colors duration-300">
              contact@nowsay.com
            </a>
          </p>
          <p className="text-nowsay-white/20 font-body text-xs tracking-wider">
            Charlotte, NC — Available Nationwide
          </p>
        </motion.div>
      </div>
    </section>
  );
}
