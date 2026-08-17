"use client";

import { FiCpu, FiLayers, FiCode, FiZap, FiTrendingUp } from "react-icons/fi";

const stages = [
  {
    step: "01",
    phase: "Machine Learning",
    badge: "Foundations",
    icon: <FiCpu className="text-zinc-300" size={18} />,
    title: "Computer Vision & Classification",
    desc: "Trained deep Convolutional Neural Networks (CNNs) for fruit freshness classification (~95% validation accuracy), mastering preprocessing, model serialization, and evaluation metrics.",
  },
  {
    step: "02",
    phase: "Generative AI",
    badge: "Language Models",
    icon: <FiLayers className="text-zinc-300" size={18} />,
    title: "LLMs, RAG & Embeddings",
    desc: "Engineered prompt pipelines, integrated vector databases, and built semantic retrieval systems utilizing Groq and Gemini AI APIs for fast contextual generation.",
  },
  {
    step: "03",
    phase: "AI Engineering",
    badge: "System Integration",
    icon: <FiCode className="text-zinc-300" size={18} />,
    title: "APIs, Databases & Full Stack",
    desc: "Connected machine learning components with production Node/Express and Flask backends, PostgreSQL and MongoDB schemas, and responsive React interfaces.",
  },
  {
    step: "04",
    phase: "Agentic Systems",
    badge: "Autonomous Agents",
    icon: <FiZap className="text-zinc-300" size={18} />,
    title: "LangGraph & Autonomous Workflows",
    desc: "Designing stateful multi-step agent reasoning graphs, tool calling, and automated workflows that autonomously accomplish multi-part objectives.",
  },
  {
    step: "05",
    phase: "Product Building",
    badge: "Shipped Software",
    icon: <FiTrendingUp className="text-zinc-300" size={18} />,
    title: "SaaS & Live Deployments",
    desc: "Building and testing live products including SitePeak, Qrunch, RiseLoop, and PaperTradex — understanding customer friction, distribution, and real-world value.",
  },
];

export default function Trajectory() {
  return (
    <section className="py-24 bg-black border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
            Selected Trajectory
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            The Evolution of a Builder
          </h2>
          <p className="text-base text-zinc-400 font-light leading-relaxed">
            From training standalone neural networks to orchestrating agentic graphs and shipping live software products.
          </p>
        </div>

        {/* 5 Stages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {stages.map((s) => (
            <div
              key={s.step}
              className="apple-card p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-zinc-500 font-bold">
                    {s.step}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400 px-2 py-0.5 rounded bg-zinc-900 border border-white/[0.06]">
                    {s.badge}
                  </span>
                </div>

                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center mb-4">
                  {s.icon}
                </div>

                <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-1">
                  {s.phase}
                </span>

                <h3 className="text-sm font-bold text-white mb-2">
                  {s.title}
                </h3>

                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  {s.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-white/[0.06] text-[11px] font-mono text-zinc-500">
                Phase {s.step}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
