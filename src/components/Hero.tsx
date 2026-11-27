"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiTrendingUp, FiCpu, FiCheckCircle } from "react-icons/fi";
import { SiPython, SiPytorch, SiTensorflow, SiNextdotjs, SiFastapi, SiPostgresql } from "react-icons/si";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const proofMetrics = [
  { value: "10+", label: "Shipped Projects", sub: "Web & AI systems" },
  { value: "5", label: "Live Deployments", sub: "Active custom domains" },
  { value: "~95%", label: "Model Accuracy", sub: "Fruit Freshness CNN" },
];

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="relative pt-24 sm:pt-28 md:pt-36 lg:pt-40 pb-16 md:pb-24 bg-[#0A0A0F] overflow-hidden">
      {/* Moving Ambient Gradient Mesh / Glow */}
      <motion.div
        animate={{
          x: [0, 35, -25, 0],
          y: [0, -20, 15, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-32 left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#7C5CFF]/20 via-[#22D3EE]/15 to-transparent blur-[120px] pointer-events-none -z-0"
      />
      <div className="absolute inset-0 bg-glow-indigo opacity-70 pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center mb-16">
          
          {/* Left Column: Text & Actions */}
          <div className="lg:col-span-7">
            {/* Status Eyebrow with Pulsing Green Dot */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>AI Engineer · Open to full-time roles</span>
            </div>

            {/* Concrete H1 (max 2 lines) */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-space-grotesk leading-[1.08] mb-4">
              I build AI products <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] via-[#7C5CFF] to-[#22D3EE]">
                that ship.
              </span>
            </h1>

            {/* Subtext: ONE sentence, max 25 words naming real things */}
            <p className="text-base sm:text-lg text-[#B0B0C4] font-light leading-relaxed max-w-xl mb-6">
              Architecting production Generative AI agents, computer vision pipelines, and full-stack software systems deployed to active users.
            </p>

            {/* Row of 6 Tech Icon Chips */}
            <div className="flex flex-wrap items-center gap-2 mb-8">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141324] border border-white/[0.08] text-xs font-mono text-[#D4D4E5] hover:border-[#7C5CFF]/40 transition-colors">
                <SiPython className="text-[#3776AB]" size={14} />
                <span>Python</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141324] border border-white/[0.08] text-xs font-mono text-[#D4D4E5] hover:border-[#7C5CFF]/40 transition-colors">
                <SiPytorch className="text-[#EE4C2C]" size={14} />
                <span>PyTorch</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141324] border border-white/[0.08] text-xs font-mono text-[#D4D4E5] hover:border-[#7C5CFF]/40 transition-colors">
                <SiTensorflow className="text-[#FF6F00]" size={14} />
                <span>TensorFlow</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141324] border border-white/[0.08] text-xs font-mono text-[#D4D4E5] hover:border-[#7C5CFF]/40 transition-colors">
                <SiNextdotjs className="text-white" size={14} />
                <span>Next.js</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141324] border border-white/[0.08] text-xs font-mono text-[#D4D4E5] hover:border-[#7C5CFF]/40 transition-colors">
                <SiFastapi className="text-[#009688]" size={14} />
                <span>FastAPI</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141324] border border-white/[0.08] text-xs font-mono text-[#D4D4E5] hover:border-[#7C5CFF]/40 transition-colors">
                <SiPostgresql className="text-[#4169E1]" size={14} />
                <span>PostgreSQL</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <Button href="#projects" variant="primary" size="md" icon={<FiArrowRight size={15} />}>
                View Projects
              </Button>

              <Button
                href="/resume.pdf"
                target="_blank"
                variant="secondary"
                size="md"
                icon={<FiDownload size={15} />}
              >
                Download Resume
              </Button>

              {/* Ghost Social Icon Buttons */}
              <div className="flex items-center gap-2 pl-1">
                <a
                  href="https://github.com/anshpatoliya27"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile @anshpatoliya27"
                  className="w-10 h-10 rounded-full bg-[#141324] border border-white/[0.1] hover:border-[#7C5CFF]/50 hover:text-white text-[#B0B0C4] flex items-center justify-center transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0F]"
                >
                  <FiGithub size={17} />
                </a>

                <a
                  href="https://www.linkedin.com/in/ansh-patoliya-755345359/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile - Ansh Patoliya"
                  className="w-10 h-10 rounded-full bg-[#141324] border border-white/[0.1] hover:border-[#22D3EE]/50 hover:text-white text-[#B0B0C4] flex items-center justify-center transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0F]"
                >
                  <FiLinkedin size={17} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Portrait with Floating Cards */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-72 h-80 sm:w-80 sm:h-96 md:w-88 md:h-[400px]">
              
              {/* Soft Ambient Accent Glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#7C5CFF]/25 via-transparent to-[#22D3EE]/20 blur-2xl -z-10" />

              {/* Main Rounded Portrait Frame */}
              <div className="w-full h-full rounded-3xl border border-white/[0.12] bg-[#121124] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.7)] flex flex-col items-center justify-center relative">
                {!imgError ? (
                  <Image
                    src="/images/profile.jpg"
                    alt="Portrait of Ansh Patoliya, AI Engineer and Software Builder"
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover object-center"
                    onError={() => setImgError(true)}
                    priority
                  />
                ) : null}

                {/* Placeholder gradient avatar with initials */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#181630] via-[#121122] to-[#0D1526] p-6 text-center">
                  <div className="w-24 h-24 rounded-2xl bg-[#7C5CFF]/20 border border-[#7C5CFF]/40 flex items-center justify-center text-white font-mono font-bold text-3xl shadow-[0_0_30px_rgba(124,92,255,0.35)] mb-4">
                    AP
                  </div>
                  <h3 className="text-xl font-bold text-white font-space-grotesk">
                    Ansh Patoliya
                  </h3>
                  <p className="text-xs font-mono text-[#22D3EE] mt-1">
                    AI Engineer & Software Builder
                  </p>
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                    <FiCheckCircle size={12} />
                    <span>Adani University CSE (AI & ML)</span>
                  </div>
                </div>
              </div>

              {/* Floating Card 1: StockMind (Top-Right) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 sm:-right-8 z-20"
              >
                <div className="px-3.5 py-2.5 rounded-xl bg-[#141326]/95 border border-[#7C5CFF]/40 backdrop-blur-md shadow-[0_10px_25px_-5px_rgba(124,92,255,0.3)] flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#1F1C38] border border-[#7C5CFF]/30 flex items-center justify-center text-[#A78BFA] shrink-0">
                    <FiTrendingUp size={15} />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white font-space-grotesk">StockMind</span>
                      <span className="text-xs font-mono text-emerald-400 bg-emerald-500/15 px-1.5 py-0.5 rounded">Multi-Agent</span>
                    </div>
                    <p className="text-xs font-mono text-[#B0B0C4]">GenAI Stock Forecast</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Card 2: Vision Control (Bottom-Left) */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="absolute -bottom-4 -left-4 sm:-left-8 z-20"
              >
                <div className="px-3.5 py-2.5 rounded-xl bg-[#121626]/95 border border-[#22D3EE]/40 backdrop-blur-md shadow-[0_10px_25px_-5px_rgba(34,211,238,0.25)] flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#142333] border border-[#22D3EE]/30 flex items-center justify-center text-[#22D3EE] shrink-0">
                    <FiCpu size={15} />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white font-space-grotesk">Vision Control</span>
                      <span className="text-xs font-mono text-[#22D3EE] bg-[#22D3EE]/15 px-1.5 py-0.5 rounded">&lt;15ms</span>
                    </div>
                    <p className="text-xs font-mono text-[#B0B0C4]">Touchless Gesture OS</p>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>

        </div>

        {/* 3 Consistent Honest Proof Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-10 border-t border-white/[0.06]">
          {proofMetrics.map((stat, i) => (
            <Card key={i} className="p-6" accent={i === 1 ? "cyan" : "indigo"}>
              <div className="flex items-baseline gap-2 mb-1">
                <AnimatedCounter
                  value={stat.value}
                  className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-space-grotesk"
                />
                <span className="text-xs font-mono text-[#7C5CFF]">verified</span>
              </div>
              <p className="text-sm font-medium text-[#F4F4F8]">
                {stat.label}
              </p>
              <p className="text-xs text-[#8E8EA8] mt-1 font-mono">
                {stat.sub}
              </p>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}
