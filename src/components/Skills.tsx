"use client";

import { motion } from "framer-motion";
import { FiCpu, FiLayers, FiCode, FiDatabase, FiZap, FiTerminal } from "react-icons/fi";

const skillSections = [
  {
    category: "AI & Machine Learning",
    icon: <FiCpu className="text-brand-cyan" size={22} />,
    color: "border-brand-cyan/30 shadow-[0_0_20px_rgba(0,240,255,0.08)]",
    description: "Mathematical modeling, deep neural networks, computer vision classification, and evaluation pipelines.",
    skills: [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "Computer Vision",
      "Classification & Regression",
      "Predictive Modeling",
      "Model Training & Validation",
    ],
  },
  {
    category: "Generative AI & Agentic Systems",
    icon: <FiLayers className="text-brand-purple" size={22} />,
    color: "border-brand-purple/30 shadow-[0_0_20px_rgba(138,43,226,0.08)]",
    description: "LLM orchestration, semantic retrieval (RAG), vector embeddings, and multi-agent autonomous graphs.",
    skills: [
      "LLM Applications",
      "Prompt Engineering",
      "RAG Systems",
      "Vector Databases",
      "Embeddings",
      "AI Agents",
      "Agentic Workflows",
      "LangChain",
      "LangGraph",
      "Gemini AI",
      "Groq API",
    ],
  },
  {
    category: "Software Engineering & APIs",
    icon: <FiCode className="text-brand-emerald" size={22} />,
    color: "border-brand-emerald/30 shadow-[0_0_20px_rgba(0,255,157,0.08)]",
    description: "Full-stack architectures, asynchronous backends, reactive user interfaces, and robust API endpoints.",
    skills: [
      "JavaScript & TypeScript",
      "React",
      "Vite",
      "Next.js",
      "Node.js",
      "Express.js",
      "Flask",
      "FastAPI",
      "RESTful APIs",
      "Tailwind CSS",
    ],
  },
  {
    category: "Databases & Cloud Infrastructure",
    icon: <FiDatabase className="text-pink-500" size={22} />,
    color: "border-pink-500/30 shadow-[0_0_20px_rgba(236,72,153,0.08)]",
    description: "Persistent storage, schema normalization, containerization, and production cloud hosting.",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Supabase",
      "Redis",
      "Git & GitHub",
      "Vercel",
      "Render",
      "Docker",
      "Cloud Deployment",
      "Environment Config",
    ],
  },
];

const aiWorkflows = [
  { tool: "Cursor", role: "AI-native IDE for rapid code exploration & semantic refactoring" },
  { tool: "Claude Code", role: "Agentic command-line terminal reasoning and multi-file code editing" },
  { tool: "Antigravity", role: "Next-gen autonomous pair programming & full-stack agentic execution" },
  { tool: "Agentic Coding", role: "Accelerating prototyping speed from days to hours without skipping fundamentals" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-brand-purple mb-4 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(138,43,226,0.1)]">
              <span className="w-2 h-2 rounded-full bg-brand-purple animate-pulse"></span>
              TECHNICAL ARSENAL // CAPABILITIES
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-space-grotesk text-white tracking-tight mb-4">
              Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-cyan to-white">Engineering Stack</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed">
              Organized logically across machine learning primitives, generative AI systems, full-stack web engineering, and modern agentic development workflows.
            </p>
          </motion.div>
        </div>

        {/* 4 Main Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {skillSections.map((sec, i) => (
            <motion.div
              key={sec.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`glass-card rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${sec.color}`}
            >
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {sec.icon}
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-space-grotesk text-white">
                      {sec.category}
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed mb-6">
                  {sec.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {sec.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-xl bg-white/[0.03] text-gray-200 text-xs font-mono border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.06] transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI Development Workflow Callout Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="glass-panel-glow rounded-3xl p-8 sm:p-12 relative overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-md">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-xs font-mono mb-4">
                <FiZap size={12} /> AI-Assisted Engineering Workflows
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-white mb-3">
                Agentic Coding & Modern AI Tooling
              </h3>
              <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
                I actively leverage modern AI development tools not as crutches, but as force multipliers to accelerate experimentation, research, and shipping velocity.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              {aiWorkflows.map((item) => (
                <div
                  key={item.tool}
                  className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 space-y-1"
                >
                  <span className="font-space-grotesk font-bold text-white text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan"></span>
                    {item.tool}
                  </span>
                  <p className="text-[11px] font-mono text-gray-400 leading-snug">
                    {item.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
