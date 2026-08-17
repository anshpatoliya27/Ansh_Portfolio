"use client";

import { motion } from "framer-motion";
import { FiCpu, FiCode, FiDatabase, FiTool } from "react-icons/fi";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    icon: <FiCpu className="text-brand-cyan" size={20} />,
    color: "from-brand-cyan to-blue-500",
    skills: [
      { name: "Python", level: 95 },
      { name: "TensorFlow & Keras", level: 90 },
      { name: "PyTorch & Torchvision", level: 85 },
      { name: "CNNs & Computer Vision", level: 90 },
      { name: "Scikit-Learn & ML Pipelines", level: 92 },
      { name: "LangChain & LLM Agents", level: 88 },
    ],
  },
  {
    title: "Full Stack & Frontend",
    icon: <FiCode className="text-brand-purple" size={20} />,
    color: "from-brand-purple to-pink-500",
    skills: [
      { name: "React & React 19", level: 95 },
      { name: "Next.js (App Router & Turbopack)", level: 92 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS & Modern UI", level: 95 },
      { name: "Three.js & WebGL Shaders", level: 82 },
      { name: "Framer Motion", level: 88 },
    ],
  },
  {
    title: "Backend & Systems",
    icon: <FiDatabase className="text-brand-emerald" size={20} />,
    color: "from-brand-emerald to-cyan-500",
    skills: [
      { name: "Node.js & Express", level: 92 },
      { name: "REST APIs & WebSockets", level: 95 },
      { name: "MongoDB & Mongoose", level: 88 },
      { name: "PostgreSQL & Prisma", level: 85 },
      { name: "Python FastAPI", level: 84 },
      { name: "Vector Databases (Pinecone/Chroma)", level: 82 },
    ],
  },
  {
    title: "DevOps & Engineering Tools",
    icon: <FiTool className="text-pink-500" size={20} />,
    color: "from-pink-500 to-amber-500",
    skills: [
      { name: "Git & Version Control", level: 95 },
      { name: "Docker & Containerization", level: 82 },
      { name: "Linux Systems & Bash", level: 88 },
      { name: "Cloud Deployments (Vercel/AWS)", level: 85 },
      { name: "Postman API Testing", level: 90 },
      { name: "Figma UI/UX Design", level: 78 },
    ],
  },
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
              TECHNICAL ARSENAL // PROFICIENCIES
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-space-grotesk text-white tracking-tight mb-4">
              Mastered <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-cyan to-white">Technologies</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto font-light">
              Comprehensive capabilities spanning neural network training, modern interface architectures, and high-concurrency cloud backends.
            </p>
          </motion.div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-3xl p-8 hover:border-white/20 transition-all duration-500"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-8 pb-4 border-b border-white/[0.06]">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
                  {category.icon}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-space-grotesk text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills Bars */}
              <div className="space-y-6">
                {category.skills.map((skill, j) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-300 font-mono">
                        {skill.name}
                      </span>
                      <span className="text-xs font-mono text-gray-500 font-bold">
                        {skill.level}%
                      </span>
                    </div>
                    
                    <div className="h-2 w-full bg-white/[0.04] rounded-full overflow-hidden border border-white/[0.05]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + j * 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full shadow-[0_0_10px_rgba(0,240,255,0.4)]`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
