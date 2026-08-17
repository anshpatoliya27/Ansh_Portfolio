"use client";

import { motion } from "framer-motion";
import { FiBookOpen, FiMapPin, FiAward, FiCheckCircle } from "react-icons/fi";

export default function Education() {
  return (
    <section id="education" className="py-20 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white mb-4 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(255,255,255,0.05)]">
              <FiBookOpen size={13} className="text-brand-cyan" />
              ACADEMIC FOUNDATION // EDUCATION
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-space-grotesk text-white tracking-tight">
              Academic <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-white to-brand-purple">Background</span>
            </h2>
          </motion.div>
        </div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-8 sm:p-10 relative overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-mono text-brand-cyan uppercase tracking-wider block mb-1">
                Undergraduate Degree
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-white">
                Adani University
              </h3>
              <p className="text-sm font-mono text-gray-400 flex items-center gap-1.5 mt-1">
                <FiMapPin size={14} className="text-brand-purple" /> Ahmedabad, Gujarat, India
              </p>
            </div>

            <div className="flex flex-col items-start sm:items-end">
              <span className="px-3.5 py-1 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald text-xs font-mono font-bold">
                4th Year Undergraduate
              </span>
              <span className="text-xs font-mono text-gray-400 mt-2">
                CGPA: <strong className="text-white text-sm">7.30</strong> / 10.0
              </span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
            <h4 className="text-base font-bold font-space-grotesk text-white">
              B.Tech in Computer Science & Engineering
            </h4>
            <p className="text-xs sm:text-sm font-mono text-brand-purple">
              Specialization: Artificial Intelligence & Machine Learning
            </p>
            <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
              Rigorous coursework encompassing Discrete Mathematics, Data Structures & Algorithms, Machine Learning Theory, Neural Networks, Database Systems, Computer Networks, and Operating Systems.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
