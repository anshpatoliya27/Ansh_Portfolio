"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiExternalLink, FiGithub, FiCpu, FiLayers, FiCheckCircle, FiArrowRight } from "react-icons/fi";

export interface CaseStudyData {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: string;
  role: string;
  date?: string;
  problem: string;
  whyBuilt: string;
  solution: string;
  architecture: string[];
  aiMlComponent?: string;
  techStack: string[];
  contributions: string[];
  challenges: string[];
  results: string[];
  learnings: string;
  futureRoadmap: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
}

interface CaseStudyModalProps {
  caseStudy: CaseStudyData | null;
  onClose: () => void;
}

export default function CaseStudyModal({ caseStudy, onClose }: CaseStudyModalProps) {
  if (!caseStudy) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-[#090914] border border-white/15 rounded-3xl shadow-[0_0_60px_rgba(0,240,255,0.15)] overflow-hidden flex flex-col z-10"
        >
          {/* Header */}
          <div className="p-6 sm:p-8 bg-[#0d0d1e]/90 border-b border-white/10 flex items-start justify-between gap-4 sticky top-0 z-20 backdrop-blur-xl">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan uppercase tracking-wider">
                  {caseStudy.category}
                </span>
                {caseStudy.date && (
                  <span className="text-xs font-mono text-gray-400">
                    {caseStudy.date}
                  </span>
                )}
                {caseStudy.role && (
                  <span className="text-xs font-mono text-brand-emerald font-semibold">
                    // Role: {caseStudy.role}
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-space-grotesk text-white tracking-tight">
                {caseStudy.title}
              </h2>
              <p className="text-sm font-mono text-gray-400 mt-1">
                {caseStudy.tagline}
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close modal"
            >
              <FiX size={20} />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-sm sm:text-base leading-relaxed">
            
            {/* Quick Links Bar */}
            <div className="flex flex-wrap gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {caseStudy.techStack.map((tech) => (
                  <span key={tech} className="px-2.5 py-1 rounded-md bg-white/5 text-gray-300 text-xs font-mono border border-white/10">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                {caseStudy.githubUrl && (
                  <a
                    href={caseStudy.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/30 text-xs font-mono transition-all"
                  >
                    <FiGithub size={14} /> GitHub Code
                  </a>
                )}
                {caseStudy.liveUrl && (
                  <a
                    href={caseStudy.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-cyan text-black hover:bg-white text-xs font-mono font-bold transition-all shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                  >
                    <FiExternalLink size={14} /> Live Deployment
                  </a>
                )}
              </div>
            </div>

            {/* Problem & Why Built */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                <h3 className="text-base font-bold font-space-grotesk text-brand-cyan flex items-center gap-2 uppercase tracking-wide">
                  <span className="w-1.5 h-4 bg-brand-cyan rounded-full"></span>
                  The Problem
                </h3>
                <p className="text-gray-300 text-sm">{caseStudy.problem}</p>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                <h3 className="text-base font-bold font-space-grotesk text-brand-purple flex items-center gap-2 uppercase tracking-wide">
                  <span className="w-1.5 h-4 bg-brand-purple rounded-full"></span>
                  Why I Built It
                </h3>
                <p className="text-gray-300 text-sm">{caseStudy.whyBuilt}</p>
              </div>
            </div>

            {/* Solution & Architecture */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold font-space-grotesk text-white flex items-center gap-2 uppercase tracking-wide">
                <FiLayers className="text-brand-emerald" /> The Solution & Architecture
              </h3>
              <p className="text-gray-300">{caseStudy.solution}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {caseStudy.architecture.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-xs font-mono text-gray-300">
                    <span className="text-brand-emerald font-bold">{idx + 1}.</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI/ML Component if applicable */}
            {caseStudy.aiMlComponent && (
              <div className="p-6 rounded-2xl bg-brand-cyan/[0.04] border border-brand-cyan/20 space-y-2">
                <h3 className="text-base font-bold font-space-grotesk text-brand-cyan flex items-center gap-2 uppercase tracking-wide">
                  <FiCpu size={18} /> Deep Learning / AI Component
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">{caseStudy.aiMlComponent}</p>
              </div>
            )}

            {/* Role & Contributions */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold font-space-grotesk text-white uppercase tracking-wide">
                My Hands-on Contributions
              </h3>
              <ul className="space-y-2">
                {caseStudy.contributions.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-300">
                    <FiCheckCircle className="text-brand-emerald shrink-0 mt-1" size={15} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenges & Learnings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                <h3 className="text-base font-bold font-space-grotesk text-white uppercase tracking-wide">
                  Technical Challenges
                </h3>
                <ul className="space-y-1.5 text-xs text-gray-400 font-mono">
                  {caseStudy.challenges.map((ch, idx) => (
                    <li key={idx}>• {ch}</li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
                <h3 className="text-base font-bold font-space-grotesk text-white uppercase tracking-wide">
                  Key Learnings
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm">{caseStudy.learnings}</p>
              </div>
            </div>

            {/* Results & Future Roadmap */}
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
              <div>
                <h3 className="text-base font-bold font-space-grotesk text-white mb-2 uppercase tracking-wide">
                  Measurable Results
                </h3>
                <div className="flex flex-wrap gap-3">
                  {caseStudy.results.map((res, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-lg bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald text-xs font-mono">
                      ⚡ {res}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <h4 className="text-xs font-mono uppercase text-gray-400 mb-2">Next Iteration Roadmap:</h4>
                <div className="flex flex-wrap gap-2 text-xs font-mono text-gray-300">
                  {caseStudy.futureRoadmap.map((road, idx) => (
                    <span key={idx} className="flex items-center gap-1">
                      <FiArrowRight className="text-brand-cyan" /> {road}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
