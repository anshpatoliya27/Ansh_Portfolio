"use client";

import { FiCpu, FiLayers, FiCode, FiDatabase } from "react-icons/fi";

const skillSections = [
  {
    category: "AI & Machine Learning",
    icon: <FiCpu size={18} className="text-zinc-300" />,
    description: "Deep neural networks, computer vision classification pipelines, and evaluation metrics.",
    skills: [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "Computer Vision",
      "Classification & Regression",
      "Model Training & Validation",
    ],
  },
  {
    category: "Generative AI & Agents",
    icon: <FiLayers size={18} className="text-zinc-300" />,
    description: "LLM orchestration, semantic retrieval (RAG), vector embeddings, and agent reasoning graphs.",
    skills: [
      "LLM Applications",
      "Prompt Engineering",
      "RAG Systems",
      "Vector Databases",
      "Embeddings",
      "AI Agents",
      "LangChain",
      "LangGraph",
      "Gemini AI",
      "Groq API",
    ],
  },
  {
    category: "Software Engineering & APIs",
    icon: <FiCode size={18} className="text-zinc-300" />,
    description: "Full-stack web architectures, asynchronous backends, reactive UIs, and robust REST APIs.",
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
    icon: <FiDatabase size={18} className="text-zinc-300" />,
    description: "Data schemas, document stores, containerization, and production cloud deployments.",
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
    ],
  },
];

const workflows = [
  { tool: "Cursor", role: "AI-assisted IDE for rapid semantic exploration and refactoring." },
  { tool: "Claude Code", role: "Agentic terminal execution and multi-file architecture editing." },
  { tool: "Antigravity", role: "Next-generation autonomous agentic pair programming." },
  { tool: "Agentic Coding", role: "Accelerating prototyping speed from days to hours without sacrificing fundamentals." },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-black border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
            Technical Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Technologies & Capabilities
          </h2>
          <p className="text-base text-zinc-400 font-light leading-relaxed">
            Organized across machine learning, generative AI, full-stack software development, and modern agentic coding workflows.
          </p>
        </div>

        {/* 4 Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {skillSections.map((sec) => (
            <div
              key={sec.category}
              className="apple-card p-8 flex flex-col justify-between hover:border-zinc-700 transition-colors"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center">
                    {sec.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {sec.category}
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 font-light leading-relaxed mb-6">
                  {sec.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {sec.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 text-xs font-mono border border-white/[0.04]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Workflows Box */}
        <div className="apple-card p-8 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-md">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1">
                Development Acceleration
              </span>
              <h3 className="text-xl font-bold text-white mb-2">
                Agentic Workflows & AI Tooling
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                I actively use modern AI development tools not as crutches, but as force multipliers to accelerate research, prototyping, and shipping speed.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
              {workflows.map((item) => (
                <div
                  key={item.tool}
                  className="p-4 rounded-xl bg-zinc-950 border border-white/[0.04] space-y-1"
                >
                  <span className="font-bold text-white text-xs block">
                    {item.tool}
                  </span>
                  <p className="text-[11px] font-mono text-zinc-400 leading-snug">
                    {item.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
