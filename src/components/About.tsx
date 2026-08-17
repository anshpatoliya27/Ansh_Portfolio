"use client";

import { motion } from "framer-motion";
import { FiCpu, FiLayers, FiCode, FiTrendingUp, FiTarget, FiCheckCircle } from "react-icons/fi";

const aboutPillars = [
  {
    title: "AI & Machine Learning",
    badge: "Computer Vision & ML",
    icon: <FiCpu size={24} className="text-brand-cyan" />,
    desc: "Hands-on experience developing Convolutional Neural Networks, data augmentation pipelines, model evaluation, and integrating trained weights into production APIs.",
    tags: ["TensorFlow", "Keras", "Scikit-Learn", "OpenCV", "Python"],
    glow: "from-brand-cyan/20 to-transparent",
    border: "hover:border-brand-cyan/40",
  },
  {
    title: "Generative AI & Agents",
    badge: "LLMs & RAG",
    icon: <FiLayers size={24} className="text-brand-purple" />,
    desc: "Architecting autonomous agent workflows, semantic retrieval-augmented generation (RAG), vector database integrations, and high-speed LLM inference (Groq/Gemini).",
    tags: ["LangChain", "LangGraph", "Groq API", "Gemini AI", "Vector DBs"],
    glow: "from-brand-purple/20 to-transparent",
    border: "hover:border-brand-purple/40",
  },
  {
    title: "Full-Stack Software",
    badge: "Systems & APIs",
    icon: <FiCode size={24} className="text-brand-emerald" />,
    desc: "Building end-to-end applications across the complete software stack: responsive React/Next.js frontends, scalable Node/Express/Flask backends, and databases.",
    tags: ["React", "Next.js", "Node.js", "Flask", "PostgreSQL", "MongoDB"],
    glow: "from-brand-emerald/20 to-transparent",
    border: "hover:border-brand-emerald/40",
  },
  {
    title: "Product & SaaS Explorer",
    badge: "Entrepreneurship",
    icon: <FiTrendingUp size={24} className="text-pink-500" />,
    desc: "Continuously experimenting with SaaS prototypes, restaurant tools, habit trackers, and business websites — focused on building software people actually use.",
    tags: ["SitePeak", "Qrunch", "RiseLoop", "PaperTradex", "SaaS Thinking"],
    glow: "from-pink-500/20 to-transparent",
    border: "hover:border-pink-500/40",
  },
];

export default function About() {
  return (
    <section id="about" className="py-28 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-cyan/10 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-brand-purple/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-brand-purple mb-4 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(138,43,226,0.1)]">
              <span className="w-2 h-2 rounded-full bg-brand-purple animate-pulse"></span>
              IDENTITY // WHO I AM
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-space-grotesk text-white tracking-tight leading-tight">
              An AI Engineer Who <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-white to-brand-purple">Builds, Ships & Solves</span> Real Problems
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-md text-gray-300 text-sm sm:text-base font-light leading-relaxed space-y-3"
          >
            <p>
              I am completing my 4th year in <strong>B.Tech Computer Science Engineering (AI & ML) at Adani University</strong>.
            </p>
            <p className="text-gray-400">
              Rather than staying purely in theoretical research, my focus is bridging machine learning algorithms with complete full-stack architectures and shipping usable products.
            </p>
          </motion.div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {aboutPillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`glass-card rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${pillar.border}`}
            >
              {/* Hover Radial Gradient */}
              <div
                className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl ${pillar.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-full blur-2xl pointer-events-none`}
              />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner">
                    {pillar.icon}
                  </div>
                  <span className="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-gray-300">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold font-space-grotesk text-white mb-3 group-hover:text-brand-cyan transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-gray-400 text-xs sm:text-sm sm:leading-relaxed font-light mb-6">
                  {pillar.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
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
