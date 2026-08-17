"use client";

import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar, FiCheckCircle, FiTerminal, FiLayers } from "react-icons/fi";

const internshipHighlights = [
  "Collaborated within an engineering environment adhering to modern Git workflows and agile sprints.",
  "Worked on full-stack web development and backend API architectures for client and product systems.",
  "Explored AI integrations and automation pipelines within existing web infrastructures.",
  "Gained industry exposure to software development lifecycles, environment configurations, and deployment pipelines.",
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-brand-cyan mb-4 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(0,240,255,0.1)]">
              <FiBriefcase size={13} className="text-brand-cyan" />
              INDUSTRY EXPOSURE // INTERNSHIP
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-space-grotesk text-white tracking-tight mb-4">
              Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-white to-brand-purple">Experience</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto font-light">
              Applying academic theory and personal project experimentation to industry engineering standards and collaborative teams.
            </p>
          </motion.div>
        </div>

        {/* Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto glass-panel-glow rounded-3xl p-8 sm:p-12 relative overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-mono">
                  Software Engineering Intern
                </span>
                <span className="text-xs font-mono text-gray-400">
                  Ahmedabad, Gujarat
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-white">
                Kitaracloud Techlabs
              </h3>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-mono text-gray-300 shrink-0">
              <FiCalendar className="text-brand-cyan" size={14} />
              <span>22 June 2026 – 5 August 2026</span>
            </div>
          </div>

          <div className="pt-8 space-y-6">
            <h4 className="text-sm font-bold font-space-grotesk text-white uppercase tracking-wider">
              Responsibilities & Industry Exposure
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {internshipHighlights.map((highlight, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-white/[0.02] border border-white/5"
                >
                  <FiCheckCircle className="text-brand-emerald shrink-0 mt-0.5" size={16} />
                  <span className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-4">
              {["Full-Stack Engineering", "API Integration", "AI Workflows", "Git & CI/CD", "Agile Collaboration"].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-lg bg-white/[0.03] text-gray-300 text-xs font-mono border border-white/[0.06]"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
