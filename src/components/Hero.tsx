"use client";

import { FiArrowRight, FiDownload, FiGithub, FiCheckCircle } from "react-icons/fi";
import Link from "next/link";

const stats = [
  { value: "10+", label: "Shipped Projects", sub: "Production apps & prototypes" },
  { value: "~95%", label: "Model Accuracy", sub: "Fruit Freshness CNN validation" },
  { value: "Team Lead", label: "ResolveX Hackathon", sub: "Tark Shaastra · Lakshya 2.0" },
  { value: "4th Year", label: "B.Tech CSE (AI & ML)", sub: "Adani University, Gujarat" },
];

export default function Hero() {
  return (
    <section id="home" className="relative pt-36 pb-20 md:pt-44 md:pb-28 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Ethos Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-zinc-300 text-xs font-mono mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
          <span>AI ENGINEER & SOFTWARE BUILDER</span>
        </div>

        {/* Apple-Style Bold Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white max-w-4xl leading-[1.08] mb-6">
          I don&apos;t just learn AI. <br />
          <span className="text-zinc-400">I build with it.</span>
        </h1>

        {/* Narrative Subtitle */}
        <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl font-light leading-relaxed mb-10">
          I am <strong className="text-white font-medium">Ansh Patoliya</strong>. I architect and ship AI-powered applications, machine learning systems, and full-stack software — actively taking ideas from research and architecture to deployed products.
        </p>

        {/* Minimalist Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 mb-20">
          <Link
            href="#projects"
            className="px-6 py-3 rounded-full bg-white text-black font-medium text-sm hover:bg-zinc-200 transition-all flex items-center gap-2"
          >
            <span>View Projects</span>
            <FiArrowRight size={14} />
          </Link>

          <a
            href="https://github.com/anshpatoliya27"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-full bg-zinc-900 border border-white/10 text-white font-medium text-sm hover:bg-zinc-800 transition-all flex items-center gap-2"
          >
            <FiGithub size={15} />
            <span>GitHub</span>
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            className="px-4 py-3 text-zinc-400 hover:text-white font-medium text-sm transition-colors flex items-center gap-1.5"
          >
            <FiDownload size={14} />
            <span>Resume PDF</span>
          </a>
        </div>

        {/* 4 Clean Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 border-t border-white/[0.08]">
          {stats.map((stat, i) => (
            <div key={i} className="p-5 rounded-2xl bg-zinc-950 border border-white/[0.06]">
              <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-space-grotesk mb-1">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-medium text-zinc-300">
                {stat.label}
              </p>
              <p className="text-[11px] text-zinc-500 mt-0.5 font-mono">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
