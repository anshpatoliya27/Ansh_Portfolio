"use client";

import { motion } from "framer-motion";
import { FiCpu, FiCode, FiLayers, FiTrendingUp, FiCheckSquare, FiZap, FiArrowRight } from "react-icons/fi";

const lifecycleSteps = [
  { step: "01", name: "Idea", desc: "Identify pain points, opportunities, or AI leverage." },
  { step: "02", name: "Research", desc: "Evaluate architectures, papers, models, & libraries." },
  { step: "03", name: "Architecture", desc: "Design data flow, schemas, API contracts, & ML pipelines." },
  { step: "04", name: "Build", desc: "Code models, backend endpoints, and fluid user interfaces." },
  { step: "05", name: "Test", desc: "Validate accuracy, edge cases, latency, & ergonomics." },
  { step: "06", name: "Deploy", desc: "Ship to production infrastructure (Vercel, Render, Cloud)." },
  { step: "07", name: "Improve", desc: "Gather real feedback, inspect telemetry, and iterate." },
];

const fullStackPipeline = [
  { label: "Frontend", sub: "React / Vite / Next.js", color: "border-brand-cyan text-brand-cyan" },
  { label: "Backend / API", sub: "Node.js / Express / Flask", color: "border-brand-purple text-brand-purple" },
  { label: "AI / ML Engine", sub: "TensorFlow / LLMs / Groq", color: "border-brand-emerald text-brand-emerald" },
  { label: "Database", sub: "PostgreSQL / MongoDB / Vectors", color: "border-pink-500 text-pink-500" },
  { label: "Deployment", sub: "Docker / Vercel / Cloud", color: "border-amber-500 text-amber-500" },
  { label: "User Product", sub: "Real Problem Solved", color: "border-white text-white" },
];

const mindsetPillars = [
  {
    title: "Engineering Mindset",
    icon: <FiCode className="text-brand-cyan" size={22} />,
    desc: "Writing clean, maintainable, typed, and scalable code that handles real-world complexity.",
  },
  {
    title: "AI & ML Mindset",
    icon: <FiCpu className="text-brand-purple" size={22} />,
    desc: "Understanding mathematical representations, embeddings, neural loss, and prompt orchestration.",
  },
  {
    title: "Product Mindset",
    icon: <FiLayers className="text-brand-emerald" size={22} />,
    desc: "Focusing on what users actually need, streamlining workflows, and removing friction.",
  },
  {
    title: "Entrepreneur Mindset",
    icon: <FiTrendingUp className="text-pink-500" size={22} />,
    desc: "Experimenting with SaaS economics, market validation, positioning, and digital distribution.",
  },
  {
    title: "Execution Velocity",
    icon: <FiZap className="text-amber-400" size={22} />,
    desc: "Moving rapidly from conceptual sketch to deployed prototype without getting stuck in theory.",
  },
  {
    title: "Project-Driven Learning",
    icon: <FiCheckSquare className="text-blue-400" size={22} />,
    desc: "Mastering technologies when they solve a concrete obstacle in an active product build.",
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-brand-cyan mb-4 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(0,240,255,0.1)]">
              <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse"></span>
              ENGINEERING PHILOSOPHY // HOW I BUILD
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-space-grotesk text-white tracking-tight mb-4">
              I Don&apos;t Just Learn AI. <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-white to-brand-purple">
                I Build With It.
              </span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
              True engineering mastery comes from taking an idea from raw concept through data pipelines, model weights, backend APIs, and deploying it into the hands of real users.
            </p>
          </motion.div>
        </div>

        {/* The Lifecycle Flow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 p-8 rounded-3xl glass-panel relative overflow-hidden"
        >
          <h3 className="text-lg font-bold font-space-grotesk text-white mb-2 uppercase tracking-wide flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-emerald"></span>
            The 7-Step Product Lifecycle
          </h3>
          <p className="text-gray-400 text-xs sm:text-sm font-mono mb-8">
            How every system is conceived, architected, and continuously refined.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
            {lifecycleSteps.map((item, idx) => (
              <div
                key={item.step}
                className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-brand-cyan/30 transition-colors flex flex-col justify-between group"
              >
                <div>
                  <span className="text-xs font-mono text-brand-cyan font-bold block mb-1">
                    {item.step}
                  </span>
                  <h4 className="text-base font-bold font-space-grotesk text-white group-hover:text-brand-cyan transition-colors mb-2">
                    {item.name}
                  </h4>
                </div>
                <p className="text-[11px] font-mono text-gray-400 leading-snug">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Complete Full-Stack Architecture Chain */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16 p-8 rounded-3xl glass-card relative overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg font-bold font-space-grotesk text-white uppercase tracking-wide">
                Holistic System Integration
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm font-mono mt-1">
                Connecting modern AI models into comprehensive production architectures.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-xs font-mono">
              End-to-End Delivery
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
            {fullStackPipeline.map((node, i) => (
              <div key={node.label} className="flex items-center gap-3">
                <div className={`px-4 py-3 rounded-2xl bg-[#06060e] border ${node.color} border-opacity-30 shadow-md text-center`}>
                  <p className="text-xs sm:text-sm font-space-grotesk font-bold text-white">{node.label}</p>
                  <p className="text-[10px] font-mono text-gray-400 mt-0.5">{node.sub}</p>
                </div>
                {i < fullStackPipeline.length - 1 && (
                  <FiArrowRight className="text-gray-600 hidden lg:block" size={16} />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* 6 Mindset Dimensions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mindsetPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-card rounded-2xl p-6 hover:border-white/20 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {pillar.icon}
                </div>
                <h4 className="text-base font-bold font-space-grotesk text-white group-hover:text-brand-cyan transition-colors">
                  {pillar.title}
                </h4>
              </div>
              <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
