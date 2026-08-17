"use client";

import { FiCpu, FiLayers, FiCode, FiTrendingUp } from "react-icons/fi";

const pillars = [
  {
    title: "AI & Machine Learning",
    badge: "Computer Vision & ML",
    icon: <FiCpu size={20} className="text-zinc-300" />,
    desc: "Hands-on experience developing Convolutional Neural Networks, image preprocessing pipelines, model evaluation, and integrating serialized weights (.keras) into production APIs.",
    skills: ["Python", "TensorFlow", "Keras", "Scikit-Learn", "OpenCV", "Classification"],
  },
  {
    title: "Generative AI & Agents",
    badge: "LLMs & RAG",
    icon: <FiLayers size={20} className="text-zinc-300" />,
    desc: "Architecting autonomous agent workflows, semantic retrieval-augmented generation (RAG), vector embeddings, and low-latency inference pipelines with Groq and Gemini AI.",
    skills: ["LangChain", "LangGraph", "Groq API", "Gemini AI", "Vector DBs", "RAG"],
  },
  {
    title: "Full-Stack Software",
    badge: "Web Systems & APIs",
    icon: <FiCode size={20} className="text-zinc-300" />,
    desc: "Building complete applications across the entire software stack: responsive React and Next.js frontends, scalable Node/Express and Flask backends, and relational/document databases.",
    skills: ["React", "Next.js", "Node.js", "Express", "Flask", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Product & SaaS",
    badge: "Entrepreneurship",
    icon: <FiTrendingUp size={20} className="text-zinc-300" />,
    desc: "Continuously experimenting with SaaS prototypes, restaurant technology, habit tracking, and commercial web applications — understanding real user needs, ergonomics, and distribution.",
    skills: ["SitePeak", "Qrunch", "RiseLoop", "PaperTradex", "SaaS Thinking"],
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-black border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
              Background & Focus
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              An aspiring AI Engineer who builds, ships, and solves real problems.
            </h2>
          </div>

          <p className="text-sm text-zinc-400 max-w-md font-light leading-relaxed">
            Currently in my 4th year completing a <strong>B.Tech in Computer Science Engineering (AI & ML) at Adani University, Ahmedabad</strong> (CGPA: 7.30). My focus is on turning machine learning models into usable, deployable software.
          </p>
        </div>

        {/* 4 Clean Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((item, i) => (
            <div
              key={i}
              className="apple-card p-8 flex flex-col justify-between hover:border-zinc-700 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-[11px] font-mono text-zinc-400 px-3 py-1 rounded-full bg-zinc-900 border border-white/[0.06]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-zinc-400 font-light leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-5 border-t border-white/[0.06]">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono text-zinc-300 px-2.5 py-1 rounded-lg bg-zinc-900 border border-white/[0.04]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
