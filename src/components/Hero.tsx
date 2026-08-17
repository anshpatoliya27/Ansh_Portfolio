"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiTerminal, FiZap, FiGithub, FiLayers, FiCheckCircle } from "react-icons/fi";
import Link from "next/link";
import HolographicCore from "./canvas/HolographicCore";

const roles = [
  "AI Engineer & System Builder",
  "Generative AI & Agent Architect",
  "Full-Stack Product Developer",
  "Computer Vision & ML Specialist",
];

const highlights = [
  "Building real-world AI products & full-stack software",
  "Turning ideas into deployed production systems",
  "Tark Shaastra Hackathon Team Leader (ResolveX)",
  "4th Year B.Tech CSE (AI & ML) @ Adani University",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typeSpeed = isDeleting ? 25 : 65;
    const delay =
      isDeleting && text === ""
        ? 300
        : !isDeleting && text === currentRole
        ? 2000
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
      {/* Background Radial Glows */}
      <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-brand-cyan/15 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] bg-brand-purple/15 blur-[160px] rounded-full pointer-events-none" />

      {/* Cyber Grid Mask */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_60%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Core Positioning & Messaging */}
          <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
            
            {/* Mission Statement Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-brand-cyan mb-6 text-xs font-mono tracking-widest uppercase shadow-[0_0_20px_rgba(0,240,255,0.15)] backdrop-blur-md"
            >
              <FiTerminal size={14} className="text-brand-cyan animate-pulse" />
              <span>I DON&apos;T JUST LEARN AI. I BUILD WITH IT.</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-space-grotesk tracking-tight text-white mb-4 leading-[1.05]"
            >
              AI Engineer building{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-white to-brand-purple">
                intelligent products
              </span>, AI systems, and ambitious ideas.
            </motion.h1>

            {/* Dynamic Typing Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="h-9 md:h-10 mb-6 flex items-center"
            >
              <div className="text-lg sm:text-xl md:text-2xl text-gray-300 font-mono flex items-center gap-2">
                <span className="text-brand-cyan font-bold">&gt;</span>
                <span className="text-white font-medium">{text}</span>
                <span className="w-[3px] h-[1.1em] bg-brand-cyan animate-pulse inline-block"></span>
              </div>
            </motion.div>

            {/* Supporting Pitch */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-base sm:text-lg text-gray-300 max-w-2xl mb-8 leading-relaxed font-light text-balance"
            >
              Hi, I&apos;m <strong className="text-white font-semibold">Ansh Patoliya</strong>. I build AI-powered applications across Machine Learning, Generative AI, Agentic AI, Computer Vision, backend systems, and full-stack development — while exploring entrepreneurship and turning ideas into real products.
            </motion.p>

            {/* Key Value Checklist */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-10 w-full text-xs font-mono text-gray-400"
            >
              {highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-2">
                  <FiCheckCircle className="text-brand-emerald shrink-0" size={14} />
                  <span>{h}</span>
                </div>
              ))}
            </motion.div>

            {/* Action Pathways */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 w-full sm:w-auto"
            >
              <Link
                href="#projects"
                className="group px-7 py-3.5 bg-white text-black font-space-grotesk font-bold text-sm tracking-wide rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_25px_rgba(255,255,255,0.3)] hover:shadow-[0_0_35px_rgba(0,240,255,0.6)] flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <span>View Projects</span>
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
              </Link>

              <Link
                href="#hackathons"
                className="px-6 py-3.5 bg-white/[0.04] hover:bg-white/10 text-white font-space-grotesk font-semibold text-sm tracking-wide rounded-xl border border-white/15 hover:border-brand-purple/50 transition-all duration-300 backdrop-blur-sm w-full sm:w-auto text-center"
              >
                Hackathons & Work
              </Link>

              <a
                href="https://github.com/anshpatoliya27"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3.5 bg-white/[0.03] hover:bg-white/[0.08] text-gray-300 hover:text-white font-mono text-xs rounded-xl border border-white/10 flex items-center justify-center gap-2 transition-colors"
              >
                <FiGithub size={15} />
                <span>GitHub</span>
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                className="px-4 py-3.5 text-gray-400 hover:text-brand-cyan transition-colors flex items-center gap-1.5 text-xs font-mono"
              >
                <FiDownload size={14} className="text-brand-cyan" />
                <span>Resume</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: 3D Holographic Cyber Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative w-full h-[380px] sm:h-[480px] flex items-center justify-center"
          >
            <HolographicCore />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
