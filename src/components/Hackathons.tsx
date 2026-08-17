"use client";

import { motion } from "framer-motion";
import { FiAward, FiClock, FiUsers, FiCpu, FiCode, FiDatabase, FiCheckCircle } from "react-icons/fi";

export default function Hackathons() {
  return (
    <section id="hackathons" className="py-28 relative overflow-hidden">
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
              <FiAward size={13} className="text-brand-purple" />
              COMPETITIVE SPRINT // HACKATHONS
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-space-grotesk text-white tracking-tight mb-4">
              High-Velocity <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-cyan to-white">Execution</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto font-light">
              Under strict time constraints, hackathons prove technical decision-making, team leadership, and the ability to turn complex AI architectures into working systems.
            </p>
          </motion.div>
        </div>

        {/* Featured Hackathon Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="glass-panel-glow rounded-3xl p-8 sm:p-12 relative overflow-hidden"
        >
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-purple/15 blur-[120px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
            
            {/* Left Col: Event Details & Role */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-mono">
                  18–19 April 2026
                </span>
                <span className="px-3 py-1 rounded-full bg-brand-emerald/10 border border-brand-emerald/30 text-brand-emerald text-xs font-mono font-bold">
                  Role: Team Leader
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-white mb-1">
                  Tark Shaastra · Lakshya 2.0 Hackathon
                </h3>
                <p className="text-sm font-mono text-gray-400">
                  Venue: LD Engineering College, Ahmedabad
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-400">Delivered Project:</span>
                  <span className="text-sm font-space-grotesk font-bold text-white">ResolveX</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                  An AI-Powered Complaint Classification & Resolution Recommendation Engine delivering automated triage and contextual resolution drafts.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {["React", "Flask", "PostgreSQL", "Machine Learning", "Groq API", "Gemini AI"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-md bg-white/[0.04] text-gray-300 text-xs font-mono border border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Col: Leadership, Architecture & Contributions */}
            <div className="lg:col-span-7 space-y-6 lg:pl-6 lg:border-l lg:border-white/10">
              <h4 className="text-lg font-bold font-space-grotesk text-white uppercase tracking-wide">
                Key Contributions & Execution Highlights
              </h4>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                  <FiUsers className="text-brand-cyan shrink-0 mt-1" size={18} />
                  <div>
                    <h5 className="text-sm font-bold font-space-grotesk text-white">Team Leadership & Scoping</h5>
                    <p className="text-xs sm:text-sm text-gray-400 font-light mt-0.5">
                      Led the team through initial problem framing, architecture modularization, task delegation, and timeline management under continuous hackathon sprint conditions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                  <FiCpu className="text-brand-purple shrink-0 mt-1" size={18} />
                  <div>
                    <h5 className="text-sm font-bold font-space-grotesk text-white">Hybrid AI Architecture</h5>
                    <p className="text-xs sm:text-sm text-gray-400 font-light mt-0.5">
                      Paired classical ML classifiers with Groq ultra-low latency LLaMA inference and Google Gemini AI for contextual resolution synthesis, achieving sub-second responses.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                  <FiDatabase className="text-brand-emerald shrink-0 mt-1" size={18} />
                  <div>
                    <h5 className="text-sm font-bold font-space-grotesk text-white">Full-Stack Data Persistence</h5>
                    <p className="text-xs sm:text-sm text-gray-400 font-light mt-0.5">
                      Integrated a normalized PostgreSQL relational database with Flask to provide complete audit logging, department routing tables, and agent resolution histories.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-brand-purple/[0.05] border border-brand-purple/20 text-xs font-mono text-gray-300">
                ⚡ Proven Capability: Fast technical decision-making, pressure resilience, and shipping functional AI prototypes from scratch in 36 hours.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
