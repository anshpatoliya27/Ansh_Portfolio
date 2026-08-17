"use client";

import { FiAward, FiUsers, FiCpu, FiDatabase } from "react-icons/fi";

export default function Hackathons() {
  return (
    <section id="hackathons" className="py-24 bg-black border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
            Competitive Engineering
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Hackathons & High-Velocity Sprints
          </h2>
          <p className="text-base text-zinc-400 font-light leading-relaxed">
            Under strict time limits, hackathons prove technical decision-making, team leadership, and the ability to turn complex AI architectures into working systems.
          </p>
        </div>

        {/* Featured Hackathon Card */}
        <div className="apple-card p-8 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-zinc-300 text-xs font-mono">
                  18–19 April 2026
                </span>
                <span className="px-3 py-1 rounded-full bg-white text-black text-xs font-medium">
                  Team Leader
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  Tark Shaastra · Lakshya 2.0 Hackathon
                </h3>
                <p className="text-xs font-mono text-zinc-400">
                  LD Engineering College, Ahmedabad
                </p>
              </div>

              <div className="p-5 rounded-xl bg-zinc-950 border border-white/[0.06] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-500">Delivered Product:</span>
                  <span className="text-sm font-bold text-white">ResolveX</span>
                </div>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  An AI-Powered Complaint Classification & Resolution Recommendation Engine delivering automated triage and contextual resolution drafts.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {["React", "Flask", "PostgreSQL", "ML", "Groq API", "Gemini AI"].map((t) => (
                  <span key={t} className="px-2.5 py-0.5 rounded bg-zinc-900 text-zinc-400 text-xs font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right */}
            <div className="lg:col-span-7 space-y-5 lg:pl-8 lg:border-l lg:border-white/[0.08]">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Key Contributions & Execution
              </h4>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-zinc-950 border border-white/[0.04] flex items-start gap-3">
                  <FiUsers className="text-zinc-400 shrink-0 mt-0.5" size={16} />
                  <div>
                    <h5 className="text-xs font-bold text-white">Team Leadership & Scoping</h5>
                    <p className="text-xs text-zinc-400 font-light mt-0.5 leading-relaxed">
                      Led the team through problem framing, architecture modularization, task delegation, and timeline management under continuous hackathon sprint conditions.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-950 border border-white/[0.04] flex items-start gap-3">
                  <FiCpu className="text-zinc-400 shrink-0 mt-0.5" size={16} />
                  <div>
                    <h5 className="text-xs font-bold text-white">Hybrid AI Architecture</h5>
                    <p className="text-xs text-zinc-400 font-light mt-0.5 leading-relaxed">
                      Paired classical ML classifiers with Groq ultra-low latency LLaMA inference and Google Gemini AI for contextual resolution synthesis, achieving sub-second responses.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-950 border border-white/[0.04] flex items-start gap-3">
                  <FiDatabase className="text-zinc-400 shrink-0 mt-0.5" size={16} />
                  <div>
                    <h5 className="text-xs font-bold text-white">Full-Stack Data Persistence</h5>
                    <p className="text-xs text-zinc-400 font-light mt-0.5 leading-relaxed">
                      Integrated a normalized PostgreSQL relational database with Flask to provide complete audit logging, department routing tables, and agent resolution histories.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
