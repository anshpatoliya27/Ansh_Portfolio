"use client";

import { motion } from "framer-motion";
import { FiDownload, FiFileText, FiExternalLink } from "react-icons/fi";

export default function Resume() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative glass-panel-glow rounded-3xl p-8 sm:p-14 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10"
        >
          {/* Subtle Ambient Highlights */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-cyan/20 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-brand-purple/20 blur-[120px] rounded-full pointer-events-none" />

          {/* Left Content */}
          <div className="relative z-10 flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white mb-4 text-xs font-mono tracking-widest uppercase">
              <FiFileText size={13} className="text-brand-cyan" />
              SPECIFICATION // CURRICULUM VITAE
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-space-grotesk text-white tracking-tight mb-4">
              Download Full <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-white to-brand-purple">Resume</span>
            </h2>
            
            <p className="text-gray-400 text-sm sm:text-base max-w-lg font-light leading-relaxed">
              Explore complete technical credentials, academic timeline, project benchmarks, and engineering leadership history in PDF format.
            </p>
          </div>

          {/* Right Action Buttons */}
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
            <a
              href="/resume.pdf"
              download
              className="group px-8 py-4 bg-white text-black font-space-grotesk font-bold text-sm rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_25px_rgba(255,255,255,0.3)] hover:shadow-[0_0_35px_rgba(0,240,255,0.6)] flex items-center justify-center gap-2.5"
            >
              <FiDownload size={17} className="group-hover:-translate-y-0.5 transition-transform" />
              <span>Download PDF</span>
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-4 bg-white/[0.04] hover:bg-white/10 text-white font-space-grotesk font-semibold text-sm rounded-xl border border-white/15 hover:border-brand-purple/50 transition-all duration-300 flex items-center justify-center gap-2 text-center"
            >
              <span>View Online</span>
              <FiExternalLink size={15} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
