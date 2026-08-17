"use client";

import { motion } from "framer-motion";
import { FiCpu, FiDatabase, FiLayers, FiCode, FiActivity, FiShield } from "react-icons/fi";

const domainCards = [
  {
    title: "AI & Computer Vision",
    icon: <FiCpu size={24} className="text-brand-cyan" />,
    badge: "Deep Learning",
    description: "Designing Convolutional Neural Networks (CNNs) and computer vision pipelines for real-time item classification, detection, and quality estimation.",
    tags: ["TensorFlow", "PyTorch", "OpenCV", "CNN", "Keras"],
    glow: "from-brand-cyan/20 to-transparent",
    borderGlow: "hover:border-brand-cyan/40",
  },
  {
    title: "Generative AI & LLMs",
    icon: <FiLayers size={24} className="text-brand-purple" />,
    badge: "Autonomous Agents",
    description: "Architecting multi-step autonomous agent workflows, semantic retrieval-augmented generation (RAG), and customized prompt orchestration.",
    tags: ["LangChain", "OpenAI", "RAG", "Embeddings", "Hugging Face"],
    glow: "from-brand-purple/20 to-transparent",
    borderGlow: "hover:border-brand-purple/40",
  },
  {
    title: "Full Stack Engineering",
    icon: <FiCode size={24} className="text-brand-emerald" />,
    badge: "Next.js & React",
    description: "Crafting blazing fast, responsive web applications utilizing Next.js, React, TypeScript, and modern state architectures.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js"],
    glow: "from-brand-emerald/20 to-transparent",
    borderGlow: "hover:border-brand-emerald/40",
  },
  {
    title: "Backend & Cloud Architecture",
    icon: <FiDatabase size={24} className="text-pink-500" />,
    badge: "Distributed Systems",
    description: "Deploying scalable RESTful APIs, microservices, and database schemas with optimal throughput and resilient security.",
    tags: ["Node.js", "Express", "MongoDB", "PostgreSQL", "Docker"],
    glow: "from-pink-500/20 to-transparent",
    borderGlow: "hover:border-pink-500/40",
  },
];

export default function About() {
  return (
    <section id="about" className="py-28 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-cyan/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-brand-purple/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-brand-purple mb-4 text-xs font-mono tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-brand-purple animate-pulse"></span>
              CORE ARCHITECTURE // PHILOSOPHY
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-space-grotesk text-white tracking-tight leading-tight">
              Synthesizing Machine Intelligence with <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-white to-brand-purple">Spatial Craft</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-400 text-sm sm:text-base max-w-md font-light leading-relaxed"
          >
            I engineer production systems that turn complex mathematical and algorithmic models into ultra-responsive, beautiful consumer software.
          </motion.p>
        </div>

        {/* 4 Domain Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {domainCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative rounded-2xl glass-card p-8 overflow-hidden transition-all duration-500 ${card.borderGlow}`}
            >
              {/* Corner Glow Overlay */}
              <div
                className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl ${card.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-full blur-2xl pointer-events-none`}
              />

              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-gray-300">
                  {card.badge}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-space-grotesk text-white mb-3 group-hover:text-brand-cyan transition-colors">
                {card.title}
              </h3>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6 font-light">
                {card.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                {card.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.03] text-gray-300 border border-white/[0.06] group-hover:border-white/15 transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
