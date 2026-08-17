"use client";

import { FiCode, FiCpu, FiLayers, FiTrendingUp, FiZap, FiCheckSquare, FiArrowRight } from "react-icons/fi";

const lifecycleSteps = [
  { step: "01", name: "Idea", desc: "Identify user friction or real-world problem." },
  { step: "02", name: "Research", desc: "Evaluate architectures, papers, and models." },
  { step: "03", name: "Architecture", desc: "Define schemas, API contracts, and data flow." },
  { step: "04", name: "Build", desc: "Develop models, backend logic, and user interfaces." },
  { step: "05", name: "Test", desc: "Validate model accuracy, latency, and edge cases." },
  { step: "06", name: "Deploy", desc: "Ship to production infrastructure with CI/CD." },
  { step: "07", name: "Improve", desc: "Analyze user feedback, monitor telemetry, and iterate." },
];

const pipeline = [
  { label: "Frontend", tech: "React / Next.js / Vite" },
  { label: "Backend API", tech: "Node.js / Express / Flask" },
  { label: "AI / ML Engine", tech: "TensorFlow / LLMs / Groq" },
  { label: "Database", tech: "PostgreSQL / MongoDB" },
  { label: "Deployment", tech: "Docker / Vercel / Cloud" },
  { label: "User Product", tech: "Working Live Software" },
];

const mindset = [
  {
    title: "Engineering Mindset",
    icon: <FiCode size={18} className="text-zinc-300" />,
    desc: "Writing clean, type-safe, maintainable code structured to scale gracefully as products evolve.",
  },
  {
    title: "AI & ML Mindset",
    icon: <FiCpu size={18} className="text-zinc-300" />,
    desc: "Understanding neural layer functions, loss functions, embedding geometries, and inference constraints.",
  },
  {
    title: "Product Mindset",
    icon: <FiLayers size={18} className="text-zinc-300" />,
    desc: "Focusing on the end-user experience, ergonomics, micro-interactions, and direct problem-solving value.",
  },
  {
    title: "Entrepreneur Mindset",
    icon: <FiTrendingUp size={18} className="text-zinc-300" />,
    desc: "Testing market viability, understanding customer onboarding friction, and building what people need.",
  },
  {
    title: "Execution Velocity",
    icon: <FiZap size={18} className="text-zinc-300" />,
    desc: "Moving rapidly from initial concept to a working deployed prototype without getting trapped in analysis paralysis.",
  },
  {
    title: "Project-Driven Learning",
    icon: <FiCheckSquare size={18} className="text-zinc-300" />,
    desc: "Mastering new tools and frameworks when they directly serve an active, tangible product build.",
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-24 bg-black border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
            Engineering Approach
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            From Idea to Production: How I Build Software.
          </h2>
          <p className="text-base text-zinc-400 font-light leading-relaxed">
            I believe in the complete lifecycle of a software product. AI models alone are not products — they become valuable when integrated with reliable backends, databases, APIs, and intuitive user interfaces.
          </p>
        </div>

        {/* 7-Step Lifecycle Sequence */}
        <div className="apple-card p-8 mb-8">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 font-mono">
            The 7-Step Product Lifecycle
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
            {lifecycleSteps.map((s) => (
              <div key={s.step} className="p-4 rounded-xl bg-zinc-950 border border-white/[0.06] flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-zinc-500 font-bold block mb-1">
                    {s.step}
                  </span>
                  <h4 className="text-sm font-bold text-white mb-2">
                    {s.name}
                  </h4>
                </div>
                <p className="text-[11px] text-zinc-400 font-light leading-snug">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Full Stack Integration Chain */}
        <div className="apple-card p-8 mb-8">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 font-mono">
            End-to-End System Integration
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {pipeline.map((item, idx) => (
              <div key={item.label} className="p-4 rounded-xl bg-zinc-950 border border-white/[0.06] text-center">
                <p className="text-xs sm:text-sm font-semibold text-white mb-1">{item.label}</p>
                <p className="text-[10px] font-mono text-zinc-400">{item.tech}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 6 Mindset Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mindset.map((item, idx) => (
            <div key={idx} className="apple-card p-6 flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center">
                  {item.icon}
                </div>
                <h4 className="text-sm font-bold text-white">
                  {item.title}
                </h4>
              </div>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
