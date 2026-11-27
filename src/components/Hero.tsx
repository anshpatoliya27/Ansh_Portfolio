"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";
import { SiPython, SiPytorch, SiTensorflow, SiNextdotjs, SiFastapi, SiPostgresql } from "react-icons/si";
import Button from "@/components/ui/Button";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const proofMetrics = [
  { value: "10+", label: "Shipped Systems", sub: "Web & AI applications" },
  { value: "5", label: "Live Deployments", sub: "Active custom domains" },
  { value: "~95%", label: "Validation Accuracy", sub: "Fruit Freshness CNN" },
];

const heroShowcase = [
  {
    id: "stockmind",
    slug: "stockmind-ai",
    name: "StockMind AI",
    tag: "Multi-Agent GenAI",
    metric: "3.9M+ market rows · 5-agent LangGraph",
    image: "/projects/stockmind-ai/cover.webp",
    alt: "StockMind AI equity forecasting and candlestick chart interface",
  },
  {
    id: "vision-control",
    slug: "vision-control",
    name: "Vision Control",
    tag: "Computer Vision",
    metric: "<15ms latency · 21-point 3D hand tracking",
    image: "/projects/vision-control/cover.webp",
    alt: "Vision Control real-time MediaPipe hand gesture desktop control",
  },
  {
    id: "riseloop",
    slug: "riseloop",
    name: "RiseLoop",
    tag: "Live SaaS",
    metric: "riseloop.site · 7-day habit analytics",
    image: "/projects/riseloop/cover.webp",
    alt: "RiseLoop habit tracker and daily performance dashboard",
  },
];

export default function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = heroShowcase[activeIdx];

  return (
    <section id="home" className="relative pt-28 sm:pt-32 md:pt-36 pb-16 md:pb-20 bg-[#09090B]">
      <div className="max-w-7xl xl:max-w-[1380px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* 2-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center mb-16">
          
          {/* Left Column: Crisp Editorial Typography & Actions */}
          <div className="lg:col-span-6 xl:col-span-6">
            {/* Minimal Status Line (No pill border or glow) */}
            <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
              <span>AI Engineer · Open to full-time roles</span>
            </div>

            {/* Clean Editorial H1 (No gradient text) */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] font-bold tracking-tight text-zinc-50 font-space-grotesk leading-[1.08] mb-5">
              I build AI products{" "}
              <span className="text-zinc-400">that ship.</span>
            </h1>

            {/* Single-Sentence Subtext */}
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl mb-7">
              Architecting production Generative AI agents, computer vision pipelines, and full-stack software systems deployed to active users.
            </p>

            {/* Clean Inline Stack Strip */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-xs font-mono text-zinc-400 mb-8 pb-7 border-b border-zinc-800/80">
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <SiPython size={13} className="text-zinc-400" />
                Python
              </span>
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <SiPytorch size={13} className="text-zinc-400" />
                PyTorch
              </span>
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <SiTensorflow size={13} className="text-zinc-400" />
                TensorFlow
              </span>
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <SiNextdotjs size={13} className="text-zinc-400" />
                Next.js
              </span>
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <SiFastapi size={13} className="text-zinc-400" />
                FastAPI
              </span>
              <span className="inline-flex items-center gap-1.5 text-zinc-300">
                <SiPostgresql size={13} className="text-zinc-400" />
                PostgreSQL
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <Button href="#projects" variant="primary" size="md" icon={<FiArrowRight size={15} />}>
                View Projects
              </Button>

              <Button
                href="/resume.pdf"
                target="_blank"
                variant="secondary"
                size="md"
                icon={<FiArrowUpRight size={15} />}
              >
                Resume
              </Button>

              <div className="flex items-center gap-2 ml-1">
                <a
                  href="https://github.com/anshpatoliya27"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile @anshpatoliya27"
                  className="w-10 h-10 rounded-lg bg-[#111114] border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-100 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
                >
                  <FiGithub size={16} />
                </a>

                <a
                  href="https://www.linkedin.com/in/ansh-patoliya-755345359/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile - Ansh Patoliya"
                  className="w-10 h-10 rounded-lg bg-[#111114] border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-100 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
                >
                  <FiLinkedin size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Interactive Product Showcase (Real Screenshots, Zero Fake Avatars/Glows) */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="rounded-xl border border-zinc-800 bg-[#111114] overflow-hidden">
              {/* Top Switcher Bar */}
              <div className="flex items-center justify-between gap-2 px-3 py-2.5 bg-[#16161A] border-b border-zinc-800 overflow-x-auto scrollbar-none">
                <div className="flex items-center gap-1">
                  {heroShowcase.map((item, idx) => {
                    const isSelected = idx === activeIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={`px-3 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 ${
                          isSelected
                            ? "bg-zinc-800 text-zinc-100 font-medium"
                            : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
                <span className="hidden sm:inline-block text-xs font-mono text-zinc-400 px-2">
                  {current.tag}
                </span>
              </div>

              {/* Main Preview Image */}
              <Link
                href={`/projects/${current.slug}`}
                className="block relative aspect-[16/10] w-full bg-[#09090B] overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-zinc-400"
              >
                <Image
                  src={current.image}
                  alt={current.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </Link>

              {/* Clean Footer Strip */}
              <div className="px-4 py-3 bg-[#111114] border-t border-zinc-800 flex items-center justify-between gap-4">
                <span className="text-xs font-mono text-zinc-400 truncate">
                  {current.metric}
                </span>
                <Link
                  href={`/projects/${current.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-mono text-zinc-200 hover:text-white shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded px-1"
                >
                  <span>Case Study</span>
                  <FiArrowRight size={12} />
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* Clean Hairline-Separated Proof Strip (No glowing boxes or "verified" tags) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-b border-zinc-800/80 divide-y sm:divide-y-0 sm:divide-x divide-zinc-800/80">
          {proofMetrics.map((stat, i) => (
            <div key={i} className="py-6 sm:py-7 sm:px-8 first:sm:pl-0 last:sm:pr-0">
              <AnimatedCounter
                value={stat.value}
                className="text-3xl sm:text-4xl font-bold text-zinc-50 tracking-tight font-space-grotesk block mb-1"
              />
              <p className="text-sm font-medium text-zinc-200">
                {stat.label}
              </p>
              <p className="text-xs text-zinc-400 mt-0.5 font-mono">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
