"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiTerminal, FiZap, FiActivity, FiLayers } from "react-icons/fi";
import Link from "next/link";
import HolographicCore from "./canvas/HolographicCore";

const roles = [
  "AI & Deep Learning Engineer",
  "Generative AI Architect",
  "Full Stack Systems Developer",
  "Computer Vision Specialist",
];

const metrics = [
  { value: "15+", label: "Deployed Systems", icon: <FiLayers className="text-brand-cyan" /> },
  { value: "99.2%", label: "Model Accuracy", icon: <FiActivity className="text-brand-purple" /> },
  { value: "Top 10%", label: "Global Hackathons", icon: <FiZap className="text-brand-emerald" /> },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typeSpeed = isDeleting ? 30 : 75;
    const delay =
      isDeleting && text === ""
        ? 350
        : !isDeleting && text === currentRole
        ? 2200
        : typeSpeed;

    const timeout = setTimeout(() => {
      setText((prev) => {
        if (isDeleting) return currentRole.substring(0, prev.length - 1);
        return currentRole.substring(0, prev.length + 1);
      });

      if (!isDeleting && text === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      {/* Radial Gradient Glows */}
      <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-brand-cyan/15 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] bg-brand-purple/15 blur-[160px] rounded-full pointer-events-none" />

      {/* Cyber Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_60%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Text & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
            
            {/* System Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-brand-cyan mb-6 text-xs font-mono tracking-widest uppercase shadow-[0_0_20px_rgba(0,240,255,0.15)] backdrop-blur-md"
            >
              <FiTerminal size={14} className="text-brand-cyan animate-pulse" />
              <span>SYSTEM INITIALIZED // NEXT-GEN AI ARCHITECT</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-space-grotesk tracking-tight text-white mb-4 leading-[0.95]"
            >
              ANSH <br className="hidden sm:inline" />
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-white to-brand-purple">
                PATOLIYA
              </span>
            </motion.h1>

            {/* Dynamic Typing Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="h-10 md:h-12 mb-6 flex items-center"
            >
              <div className="text-xl sm:text-2xl md:text-3xl text-gray-300 font-mono flex items-center gap-2">
                <span className="text-brand-cyan font-bold">&gt;</span>
                <span className="text-white font-medium">{text}</span>
                <span className="w-[3px] h-[1.1em] bg-brand-cyan animate-pulse inline-block"></span>
              </div>
            </motion.div>

            {/* Short Narrative */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-base sm:text-lg text-gray-400 max-w-xl mb-10 leading-relaxed font-light text-balance"
            >
              Pioneering intelligent systems where advanced deep learning architectures—CNNs, LLMs, and Multi-Agent networks—converge with modern full-stack web engineering.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 w-full sm:w-auto mb-12"
            >
              <Link
                href="#projects"
                className="group relative px-7 py-3.5 bg-white text-black font-space-grotesk font-bold text-sm tracking-wide rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_25px_rgba(255,255,255,0.3)] hover:shadow-[0_0_35px_rgba(0,240,255,0.6)] flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <span>Explore Modules</span>
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
              </Link>

              <Link
                href="#contact"
                className="px-7 py-3.5 bg-white/[0.04] hover:bg-white/10 text-white font-space-grotesk font-semibold text-sm tracking-wide rounded-xl border border-white/15 hover:border-brand-purple/50 transition-all duration-300 backdrop-blur-sm w-full sm:w-auto text-center"
              >
                Initialize Transmission
              </Link>

              <a
                href="/resume.pdf"
                target="_blank"
                className="px-4 py-3.5 text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-mono"
              >
                <FiDownload size={15} className="text-brand-cyan" />
                <span>Resume_DL</span>
              </a>
            </motion.div>

            {/* Metric Counters Chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="grid grid-cols-3 gap-3 sm:gap-6 pt-6 border-t border-white/10 w-full max-w-lg"
            >
              {metrics.map((metric, i) => (
                <div key={i} className="flex flex-col items-center lg:items-start">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-gray-400 mb-1">
                    {metric.icon}
                    <span className="hidden sm:inline">{metric.label}</span>
                  </div>
                  <span className="text-2xl sm:text-3xl font-bold font-space-grotesk text-white tracking-tight">
                    {metric.value}
                  </span>
                  <span className="text-[10px] font-mono text-gray-500 sm:hidden">{metric.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: 3D Holographic Cyber Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative w-full h-[400px] sm:h-[500px] flex items-center justify-center"
          >
            <HolographicCore />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
