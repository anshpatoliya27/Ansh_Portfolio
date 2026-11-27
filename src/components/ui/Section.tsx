"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  variant?: "default" | "surface" | "glow-indigo" | "glow-cyan" | "grid";
  containerClassName?: string;
  className?: string;
  children: React.ReactNode;
}

export default function Section({
  id,
  eyebrow,
  title,
  description,
  variant = "default",
  containerClassName = "",
  className = "",
  children,
}: SectionProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "surface":
        return "bg-[#100F1A]/70 border-y border-white/[0.04]";
      case "glow-indigo":
        return "bg-[#0A0A0F] bg-glow-indigo relative";
      case "glow-cyan":
        return "bg-[#0A0A0F] bg-glow-cyan relative";
      case "grid":
        return "bg-[#0A0A0F] bg-grid-subtle relative";
      default:
        return "bg-[#0A0A0F]";
    }
  };

  return (
    <section id={id} className={`py-24 sm:py-28 w-full ${getVariantStyles()} ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={`max-w-6xl mx-auto px-6 ${containerClassName}`}
      >
        {(eyebrow || title || description) && (
          <div className="max-w-3xl mb-14 sm:mb-16">
            {eyebrow && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C5CFF]/10 border border-[#7C5CFF]/20 text-[#A78BFA] text-xs font-mono uppercase tracking-widest mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C5CFF] animate-pulse"></span>
                <span>{eyebrow}</span>
              </div>
            )}
            {title && (
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight font-space-grotesk mb-4 leading-[1.12]">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-base sm:text-lg text-[#B0B0C4] font-light leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </motion.div>
    </section>
  );
}
