"use client";

import { motion } from "framer-motion";
import { FiCpu, FiLayers, FiCode, FiZap, FiTrendingUp, FiArrowRight } from "react-icons/fi";

const trajectoryStages = [
  {
    step: "01",
    phase: "Machine Learning",
    badge: "Foundations",
    icon: <FiCpu className="text-brand-cyan" size={20} />,
    title: "Computer Vision & Classification",
    desc: "Trained Convolutional Neural Networks for fruit freshness classification (~95% validation accuracy), mastering preprocessing, feature extraction, and model export (.keras).",
    color: "from-brand-cyan/20 to-transparent",
    border: "hover:border-brand-cyan/40",
  },
  {
    step: "02",
    phase: "Generative AI",
    badge: "Language Models",
    icon: <FiLayers className="text-brand-purple" size={20} />,
    title: "LLMs, RAG & Embeddings",
    desc: "Engineered prompt pipelines, integrated vector databases, and developed semantic retrieval systems using Groq, Gemini, and OpenAI APIs.",
    color: "from-brand-purple/20 to-transparent",
    border: "hover:border-brand-purple/40",
  },
  {
    step: "03",
    phase: "AI Engineering",
    badge: "System Integration",
    icon: <FiCode className="text-brand-emerald" size={20} />,
    title: "Production APIs & Databases",
    desc: "Bridged standalone machine learning models with high-concurrency Node/Flask backends, PostgreSQL/MongoDB schemas, and responsive React user interfaces.",
    color: "from-brand-emerald/20 to-transparent",
    border: "hover:border-brand-emerald/40",
  },
  {
    step: "04",
    phase: "Agentic AI",
    badge: "Autonomous Systems",
    icon: <FiZap className="text-pink-500" size={20} />,
    title: "LangGraph & AI Agent Networks",
    desc: "Designing multi-step reasoning agents, function-calling workflows, and stateful graph architectures that execute complex automated objectives.",
    color: "from-pink-500/20 to-transparent",
    border: "hover:border-pink-500/40",
  },
  {
    step: "05",
    phase: "Entrepreneurship",
    badge: "Shipped Products",
    icon: <FiTrendingUp className="text-amber-400" size={20} />,
    title: "SaaS & Real-World Products",
    desc: "Launching and testing live products including SitePeak, Qrunch, RiseLoop, and PaperTradex — understanding user needs, distribution, and real-world value.",
    color: "from-amber-400/20 to-transparent",
    border: "hover:border-amber-400/40",
  },
];

export default function Trajectory() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-brand-purple mb-4 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(138,43,226,0.1)]">
              <span className="w-2 h-2 rounded-full bg-brand-purple animate-pulse"></span>
              SELECTED TRAJECTORY // CAREER PROGRESSION
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-space-grotesk text-white tracking-tight mb-4">
              The Evolution of a <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-cyan to-white">Builder</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto font-light">
              From training individual neural networks to orchestrating autonomous agent networks and shipping live software products.
            </p>
          </motion.div>
        </div>

        {/* 5 Stages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {trajectoryStages.map((stage, idx) => (
            <motion.div
              key={stage.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`glass-card rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${stage.border}`}
            >
              <div>
                {/* Step + Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-gray-500 group-hover:text-white transition-colors">
                    {stage.step}
                  </span>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-300">
                    {stage.badge}
                  </span>
                </div>

                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {stage.icon}
                </div>

                <span className="text-xs font-mono text-brand-cyan uppercase tracking-wider block mb-1">
                  {stage.phase}
                </span>

                <h3 className="text-base font-bold font-space-grotesk text-white mb-3 group-hover:text-white transition-colors">
                  {stage.title}
                </h3>

                <p className="text-xs text-gray-400 leading-relaxed font-light mb-4">
                  {stage.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.05] flex items-center justify-between text-[11px] font-mono text-gray-500">
                <span>Phase {stage.step}</span>
                <FiArrowRight className="group-hover:translate-x-1 transition-transform text-brand-cyan" size={13} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
