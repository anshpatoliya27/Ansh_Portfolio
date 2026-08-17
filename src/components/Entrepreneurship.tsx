"use client";

import { motion } from "framer-motion";
import { FiTrendingUp, FiExternalLink, FiCompass, FiRepeat, FiCheck, FiTarget } from "react-icons/fi";

const ventureCards = [
  {
    title: "SitePeak",
    tag: "Web & AI Solutions",
    url: "https://sitepeak.in",
    urlLabel: "sitepeak.in",
    status: "Active Initiative",
    problem: "Small businesses struggle to establish high-converting web presences with integrated AI tools and search rankings.",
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
    problem: "Dining establishments waste thousands reprinting static paper menus and lack easy ways to publish dynamic, searchable digital menus.",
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
    <section id="entrepreneurship" className="py-28 relative overflow-hidden">
      {/* Glow Nodes */}
      <div className="absolute top-[30%] left-[-10%] w-[500px] h-[500px] bg-brand-cyan/10 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-purple/10 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-brand-emerald mb-4 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(0,255,157,0.1)]">
              <FiTrendingUp size={13} className="text-brand-emerald" />
              ENTREPRENEURIAL JOURNEY // PRODUCT LAB
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-space-grotesk text-white tracking-tight mb-4">
              Building, Experimenting & <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald via-brand-cyan to-white">Failing Forward</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
              Entrepreneurship is how I learn. I continuously build prototypes, test SaaS hypotheses, launch live experiments, and iterate based on real feedback.
            </p>
          </motion.div>
        </div>

        {/* 4 Venture Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {ventureCards.map((venture, i) => (
            <motion.div
              key={venture.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-3xl p-8 flex flex-col justify-between hover:border-white/20 transition-all duration-300 relative overflow-hidden group"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-brand-cyan">
                    {venture.tag}
                  </span>
                  
                  {venture.url ? (
                    <a
                      href={venture.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-mono font-bold text-brand-emerald hover:text-white flex items-center gap-1 transition-colors"
                    >
                      {venture.urlLabel} <FiExternalLink size={12} />
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-gray-500">
                      {venture.status}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold font-space-grotesk text-white mb-6 group-hover:text-brand-cyan transition-colors">
                  {venture.title}
                </h3>

                {/* 4 Core Questions */}
                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
                    <p className="font-mono text-gray-400 text-[11px] uppercase tracking-wider flex items-center gap-1.5 text-brand-cyan">
                      <FiTarget size={12} /> What Problem Did I See?
                    </p>
                    <p className="text-gray-300 font-light">{venture.problem}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
                    <p className="font-mono text-gray-400 text-[11px] uppercase tracking-wider flex items-center gap-1.5 text-brand-purple">
                      <FiCompass size={12} /> What Did I Build?
                    </p>
                    <p className="text-gray-300 font-light">{venture.whatIBuilt}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-brand-emerald/[0.03] border border-brand-emerald/15 space-y-1">
                    <p className="font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5 text-brand-emerald font-bold">
                      <FiCheck size={12} /> What Did I Learn?
                    </p>
                    <p className="text-gray-200 font-light">{venture.whatILearned}</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-gray-400">
                <span className="text-gray-500">Next Horizon:</span>
                <span className="text-gray-300 text-right">{venture.nextStep}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Philosophy Callout Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="glass-panel-glow rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden"
        >
          <div className="max-w-3xl mx-auto space-y-4">
            <h3 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-white">
              Not Afraid to Build, Test, Fail, and Iterate
            </h3>
            <p className="text-gray-300 text-sm sm:text-base font-light leading-relaxed">
              Every prototype and experiment deepens my technical architecture capability. Building software that interacts with the market forces engineering discipline far beyond textbook exercises.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-4 font-mono text-xs text-brand-cyan">
              <span className="px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/20">#FearlessExecution</span>
              <span className="px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple">#SaaSThinking</span>
              <span className="px-3 py-1 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald">#ContinuousIteration</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
