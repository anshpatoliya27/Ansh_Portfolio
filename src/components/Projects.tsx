"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink, FiActivity, FiBarChart2, FiFilm, FiCpu, FiLayers, FiCheck } from "react-icons/fi";
import Link from "next/link";

const categories = ["All Systems", "AI & Computer Vision", "Full Stack", "Machine Learning"];

const projectList = [
  {
    title: "Fruit Freshness Classification AI",
    category: "AI & Computer Vision",
    description: "Deep Convolutional Neural Network (CNN) pipeline that performs real-time visual spoilage detection and freshness level grading with high inference speed.",
    tags: ["TensorFlow", "Keras", "OpenCV", "Python", "CNN Architecture"],
    metric: "98.7% Accuracy",
    status: "Production Ready",
    icon: <FiActivity size={22} />,
    color: "brand-cyan",
    github: "https://github.com/anshpatoliya27",
    live: "#",
    featured: true,
  },
  {
    title: "Marketing Intelligence Hub",
    category: "Full Stack",
    description: "Scalable commercial marketing and campaign tracking platform. Implements real-time WebSockets, dynamic aggregation pipelines, and interactive BI charts.",
    tags: ["React", "Next.js", "Node.js", "Express", "MongoDB", "Tailwind"],
    metric: "<50ms Latency",
    status: "Live Deployment",
    icon: <FiBarChart2 size={22} />,
    color: "brand-purple",
    github: "https://github.com/anshpatoliya27",
    live: "#",
    featured: true,
  },
  {
    title: "BoxOffice Cinematic Predictor",
    category: "Machine Learning",
    description: "Predictive machine learning pipeline estimating global box office revenue through feature engineering on cast, budget, seasonal trends, and historical metadata.",
    tags: ["Scikit-Learn", "XGBoost", "Pandas", "NumPy", "Regression"],
    metric: "R² Score 0.91",
    status: "Validated Model",
    icon: <FiFilm size={22} />,
    color: "pink-500",
    github: "https://github.com/anshpatoliya27",
    live: null,
    featured: false,
  },
  {
    title: "Jarvis Autonomous AI Agent",
    category: "AI & Computer Vision",
    description: "Context-aware AI orchestration system that scales automated multi-step semantic workflows, function calling, speech recognition, and system management.",
    tags: ["LangChain", "OpenAI API", "Python", "Vector DB", "Speech AI"],
    metric: "Autonomous",
    status: "Active Innovation",
    icon: <FiCpu size={22} />,
    color: "brand-emerald",
    github: "https://github.com/anshpatoliya27",
    live: null,
    featured: true,
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All Systems");

  const filteredProjects =
    activeCategory === "All Systems"
      ? projectList
      : projectList.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      {/* Glow Nodes */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-brand-cyan/10 blur-[170px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-brand-purple/10 blur-[170px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-brand-cyan mb-4 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(0,240,255,0.1)]">
              <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse"></span>
              DEPLOYED ARRAYS // PORTFOLIO
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-space-grotesk text-white tracking-tight mb-4">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-white to-brand-purple">Projects</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto font-light">
              Engineering breakthroughs spanning deep convolutional neural networks, real-time analytics hubs, and autonomous agent frameworks.
            </p>
          </motion.div>

          {/* Category Filter Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-wrap items-center justify-center gap-2 mt-8 p-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-white text-black font-bold shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative rounded-3xl glass-card p-8 sm:p-10 flex flex-col justify-between overflow-hidden hover:border-white/20 transition-all duration-500"
              >
                {/* Subtle Gradient Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />

                <div>
                  {/* Top Bar: Icon + Status + Links */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-inner">
                        {project.icon}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500">
                          {project.category}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs font-mono text-brand-emerald">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse"></span>
                          {project.status}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-all duration-300"
                          aria-label="GitHub Repository"
                        >
                          <FiGithub size={18} />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-gray-400 hover:text-brand-cyan hover:border-brand-cyan/40 transition-all duration-300"
                          aria-label="Live Demo"
                        >
                          <FiExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Title & Metric */}
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <h3 className="text-2xl font-bold font-space-grotesk text-white group-hover:text-brand-cyan transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <span className="inline-block px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-brand-cyan mb-4">
                    ⚡ {project.metric}
                  </span>

                  {/* Description */}
                  <p className="text-gray-400 text-sm sm:text-base font-light leading-relaxed mb-8">
                    {project.description}
                  </p>
                </div>

                {/* Tags Footer */}
                <div className="flex flex-wrap gap-2 pt-6 border-t border-white/[0.06]">
                  {project.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="px-3 py-1 rounded-lg bg-white/[0.03] text-gray-300 text-xs font-mono border border-white/[0.06] group-hover:border-white/10 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
