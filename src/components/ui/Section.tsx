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
  const surfaceStyle =
    variant === "surface"
      ? "bg-[#0D0D10] border-y border-zinc-900"
      : "bg-[#09090B]";

  return (
    <section id={id} className={`py-20 sm:py-24 w-full ${surfaceStyle} ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`max-w-7xl xl:max-w-[1380px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 ${containerClassName}`}
      >
        {(eyebrow || title || description) && (
          <div className="max-w-3xl mb-12 sm:mb-14">
            {eyebrow && (
              <p className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2.5">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-zinc-50 tracking-tight font-space-grotesk mb-3 leading-[1.15]">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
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
