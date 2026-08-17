"use client";

import { FiBriefcase, FiCalendar, FiCheckCircle } from "react-icons/fi";

const highlights = [
  "Collaborated within an engineering team adhering to modern Git workflows and agile sprints.",
  "Worked on full-stack web architectures and backend API services for client applications.",
  "Explored AI integrations and automation scripts within existing web infrastructures.",
  "Gained industry exposure to software development lifecycles, environment configurations, and deployment pipelines.",
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-black border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
            Industry Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Professional Experience
          </h2>
          <p className="text-base text-zinc-400 font-light leading-relaxed">
            Applying academic theory and personal project experimentation to industry engineering standards and collaborative environments.
          </p>
        </div>

        {/* Experience Card */}
        <div className="apple-card p-8 sm:p-10 max-w-4xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
            <div>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1">
                Software Engineering Intern
              </span>
              <h3 className="text-2xl font-bold text-white">
                Kitaracloud Techlabs
              </h3>
              <p className="text-xs font-mono text-zinc-500 mt-1">
                Ahmedabad, Gujarat
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
              <FiCalendar size={14} />
              <span>22 June 2026 – 5 August 2026</span>
            </div>
          </div>

          <div className="pt-6 space-y-6">
            <h4 className="text-xs font-bold font-mono text-zinc-400 uppercase tracking-wider">
              Responsibilities & Industry Exposure
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3.5 rounded-xl bg-zinc-950 border border-white/[0.04]">
                  <FiCheckCircle className="text-zinc-500 shrink-0 mt-0.5" size={14} />
                  <span className="text-xs text-zinc-300 font-light leading-relaxed">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {["Full-Stack Engineering", "API Integration", "AI Workflows", "Git & CI/CD", "Agile Sprints"].map((t) => (
                <span key={t} className="px-2.5 py-0.5 rounded bg-zinc-900 text-zinc-400 text-xs font-mono">
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
