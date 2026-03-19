"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const socialLinks = [
  { name: "Facebook", href: "https://facebook.com/nowsaymedia" },
  { name: "Instagram", href: "https://instagram.com/nowsaymedia" },
  { name: "X", href: "https://x.com/nowsaymedia" },
  { name: "Vimeo", href: "https://vimeo.com/nowsaymedia" },
  { name: "YouTube", href: "https://youtube.com/@nowsaymedia" },
];

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer ref={ref} className="relative py-16 border-t border-nowsay-smoke/30">
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xl font-display font-bold tracking-wider text-nowsay-white/60">
              NOWSAY
            </span>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex items-center gap-8"
          >
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-nowsay-white/30 hover:text-nowsay-gold text-xs font-mono tracking-wider uppercase transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <p className="text-nowsay-white/20 text-xs font-mono tracking-wider">
              © {new Date().getFullYear()} Nowsay Media
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
