"use client";

import { FiExternalLink } from "react-icons/fi";

const ventures = [
  {
    title: "SitePeak",
    tag: "Web & AI Solutions",
    url: "https://sitepeak.in",
    urlLabel: "sitepeak.in",
    status: "Active Initiative",
    problem: "Small businesses and startups struggle to establish high-converting web presences with integrated AI tools and search visibility.",
    whatIBuilt: "Founded a web and AI technology solutions initiative delivering client websites, AI-assisted development workflows, SEO configuration, and digital product consulting.",
    whatILearned: "Taught me the single most crucial engineering lesson: The difference between writing software vs building something people actually need and pay for.",
    nextStep: "Developing modular AI SaaS components and automated business onboarding funnels.",
  },
  {
    title: "Qrunch",
    tag: "AI Restaurant SaaS",
    url: null,
    urlLabel: "SaaS Prototype",
    status: "Product Experiment",
    problem: "Dining establishments waste money reprinting static paper menus and lack easy ways to publish dynamic, searchable digital menus.",
    whatIBuilt: "Engineered an AI-powered SaaS prototype where restaurant owners upload menu photos and AI automatically extracts dishes into structured, QR-accessible web menus.",
    whatILearned: "B2B SaaS success is 20% algorithms and 80% onboarding friction reduction. Restaurant owners need a sub-2-minute zero-headache setup.",
    nextStep: "Refining OCR edge cases and preparing table ordering integration.",
  },
  {
    title: "RiseLoop",
    tag: "Habit & Consistency",
    url: "https://riseloop.site",
    urlLabel: "riseloop.site",
    status: "Live Product",
    problem: "Over-engineered productivity apps with endless forms cause high 14-day user churn.",
    whatIBuilt: "Built and launched a minimal, distraction-free habit tracking web application featuring single-tap check-ins and streak momentum dynamics.",
    whatILearned: "Gained real product insights into user habit formation loops, friction elimination, and continuous live maintenance.",
    nextStep: "Exploring AI habit consistency insights and weekly summary reports.",
  },
  {
    title: "PaperTradex",
    tag: "Fintech Simulator",
    url: "https://papertradex.online",
    urlLabel: "papertradex.online",
    status: "Live Product",
    problem: "Novice traders lack realistic, zero-risk environments to test trading strategies without risking real capital.",
    whatIBuilt: "Architected a live paper-trading web terminal with simulated order execution, real-time PnL calculations, and trade ledgers.",
    whatILearned: "Deepened mastery over state management, low-latency client calculations, and financial data structures.",
    nextStep: "Adding live WebSocket market data streams and option simulation.",
  },
];

export default function Entrepreneurship() {
  return (
    <section id="entrepreneurship" className="py-24 bg-black border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
            Entrepreneurial Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Building, Experimenting & Failing Forward
          </h2>
          <p className="text-base text-zinc-400 font-light leading-relaxed">
            Entrepreneurship is part of how I learn. I continuously build prototypes, test SaaS hypotheses, launch live experiments, and iterate based on real feedback.
          </p>
        </div>

        {/* 4 Venture Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {ventures.map((v) => (
            <div
              key={v.title}
              className="apple-card p-8 flex flex-col justify-between hover:border-zinc-700 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-zinc-400 px-2.5 py-0.5 rounded bg-zinc-900 border border-white/[0.06]">
                    {v.tag}
                  </span>
                  
                  {v.url ? (
                    <a
                      href={v.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono text-white hover:text-zinc-300 flex items-center gap-1 transition-colors"
                    >
                      {v.urlLabel} <FiExternalLink size={12} />
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-zinc-500">
                      {v.status}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white mb-6">
                  {v.title}
                </h3>

                {/* 3 Questions */}
                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="p-4 rounded-xl bg-zinc-950 border border-white/[0.04] space-y-1">
                    <p className="font-mono text-zinc-500 text-[10px] uppercase tracking-wider">
                      The Problem Observed
                    </p>
                    <p className="text-zinc-300 font-light leading-relaxed">{v.problem}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-950 border border-white/[0.04] space-y-1">
                    <p className="font-mono text-zinc-500 text-[10px] uppercase tracking-wider">
                      What I Built
                    </p>
                    <p className="text-zinc-300 font-light leading-relaxed">{v.whatIBuilt}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/[0.06] space-y-1">
                    <p className="font-mono text-zinc-400 text-[10px] uppercase tracking-wider font-semibold">
                      What I Learned
                    </p>
                    <p className="text-zinc-200 font-light leading-relaxed">{v.whatILearned}</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-zinc-500">
                <span>Next Horizon:</span>
                <span className="text-zinc-400">{v.nextStep}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Minimal Banner */}
        <div className="p-8 rounded-2xl bg-zinc-950 border border-white/[0.08] text-center max-w-3xl mx-auto space-y-3">
          <h3 className="text-xl font-bold text-white">
            Not afraid to build, test, fail, and iterate.
          </h3>
          <p className="text-sm text-zinc-400 font-light leading-relaxed">
            Every experiment deepens my technical architecture capability. Building software that interacts with real users forces engineering discipline far beyond textbook exercises.
          </p>
        </div>
      </div>
    </section>
  );
}
