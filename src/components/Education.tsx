"use client";

import { FiMapPin } from "react-icons/fi";

export default function Education() {
  return (
    <section id="education" className="py-24 bg-black border-t border-white/[0.08]">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-12">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
            Academic Training
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Education & Background
          </h2>
        </div>

        {/* Education Card */}
        <div className="apple-card p-8 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1">
                Undergraduate Degree
              </span>
              <h3 className="text-2xl font-bold text-white">
                Adani University
              </h3>
              <p className="text-xs font-mono text-zinc-400 flex items-center gap-1 mt-1">
                <FiMapPin size={13} /> Ahmedabad, Gujarat, India
              </p>
            </div>

            <div className="flex flex-col items-start sm:items-end">
              <span className="px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-white text-xs font-mono">
                4th Year Undergraduate
              </span>
              <span className="text-xs font-mono text-zinc-400 mt-2">
                CGPA: <strong className="text-white">7.30</strong> / 10.0
              </span>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-zinc-950 border border-white/[0.04] space-y-2">
            <h4 className="text-sm font-bold text-white">
              B.Tech in Computer Science & Engineering
            </h4>
            <p className="text-xs font-mono text-zinc-400">
              Specialization: Artificial Intelligence & Machine Learning
            </p>
            <p className="text-xs text-zinc-400 font-light leading-relaxed pt-1">
              Rigorous coursework in Neural Networks, Machine Learning Theory, Data Structures & Algorithms, Operating Systems, Database Management Systems, and Distributed Computing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
