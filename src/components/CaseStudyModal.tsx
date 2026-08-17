"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiExternalLink, FiGithub, FiCheckCircle } from "react-icons/fi";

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
          initial={{ opacity: 0, scale: 0.97, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-3xl max-h-[85vh] bg-zinc-950 border border-white/[0.12] rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10"
        >
          {/* Header */}
          <div className="p-6 sm:p-8 bg-zinc-900/90 border-b border-white/[0.08] flex items-start justify-between gap-4 sticky top-0 z-20 backdrop-blur-lg">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                  {caseStudy.category}
                </span>
                {caseStudy.role && (
                  <span className="text-xs font-mono text-zinc-400">
                    // Role: {caseStudy.role}
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {caseStudy.title}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                {caseStudy.tagline}
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
              aria-label="Close case study"
            >
              <FiX size={18} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-sm leading-relaxed">
            
            {/* Quick Actions & Stack */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-zinc-900/50 border border-white/[0.06]">
              <div className="flex flex-wrap gap-1.5">
                {caseStudy.techStack.map((tech) => (
                  <span key={tech} className="px-2.5 py-0.5 rounded bg-zinc-800 text-zinc-300 text-xs font-mono">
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
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 text-white hover:bg-zinc-700 text-xs font-mono transition-colors"
                  >
                    <FiGithub size={13} /> Source Code
                  </a>
                )}
                {caseStudy.liveUrl && (
                  <a
                    href={caseStudy.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-black hover:bg-zinc-200 text-xs font-medium transition-colors"
                  >
                    <FiExternalLink size={13} /> Live Product
                  </a>
                )}
              </div>
            </div>

            {/* Problem & Why Built */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-zinc-900/40 border border-white/[0.06] space-y-2">
                <h3 className="text-xs font-bold font-mono text-zinc-400 uppercase tracking-wider">
                  The Problem
                </h3>
                <p className="text-zinc-300 text-xs sm:text-sm font-light leading-relaxed">{caseStudy.problem}</p>
              </div>

              <div className="p-5 rounded-xl bg-zinc-900/40 border border-white/[0.06] space-y-2">
                <h3 className="text-xs font-bold font-mono text-zinc-400 uppercase tracking-wider">
                  Why I Built It
                </h3>
                <p className="text-zinc-300 text-xs sm:text-sm font-light leading-relaxed">{caseStudy.whyBuilt}</p>
              </div>
            </div>

            {/* Solution & Architecture */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold font-mono text-zinc-400 uppercase tracking-wider">
                Solution & Architecture Flow
              </h3>
              <p className="text-zinc-300 text-sm font-light">{caseStudy.solution}</p>

              <div className="space-y-2 pt-2">
                {caseStudy.architecture.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-zinc-900/40 border border-white/[0.04] text-xs font-mono text-zinc-300">
                    <span className="text-zinc-500 font-bold">{idx + 1}.</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI/ML Details */}
            {caseStudy.aiMlComponent && (
              <div className="p-5 rounded-xl bg-zinc-900/40 border border-white/[0.06] space-y-2">
                <h3 className="text-xs font-bold font-mono text-zinc-400 uppercase tracking-wider">
                  Deep Learning & AI Integration
                </h3>
                <p className="text-zinc-300 text-xs sm:text-sm font-light leading-relaxed">{caseStudy.aiMlComponent}</p>
              </div>
            )}

            {/* Contributions */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold font-mono text-zinc-400 uppercase tracking-wider">
                My Hands-On Contributions
              </h3>
              <ul className="space-y-2">
                {caseStudy.contributions.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                    <FiCheckCircle className="text-zinc-400 shrink-0 mt-0.5" size={14} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenges & Learnings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-zinc-900/40 border border-white/[0.06] space-y-2">
                <h3 className="text-xs font-bold font-mono text-zinc-400 uppercase tracking-wider">
                  Technical Challenges
                </h3>
                <ul className="space-y-1 text-xs text-zinc-400">
                  {caseStudy.challenges.map((ch, idx) => (
                    <li key={idx}>• {ch}</li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-zinc-900/40 border border-white/[0.06] space-y-2">
                <h3 className="text-xs font-bold font-mono text-zinc-400 uppercase tracking-wider">
                  Key Learnings
                </h3>
                <p className="text-zinc-300 text-xs font-light leading-relaxed">{caseStudy.learnings}</p>
              </div>
            </div>

            {/* Results */}
            <div className="p-5 rounded-xl bg-zinc-900/60 border border-white/[0.08] space-y-3">
              <h3 className="text-xs font-bold font-mono text-zinc-400 uppercase tracking-wider">
                Measurable Results & Outcomes
              </h3>
              <div className="flex flex-wrap gap-2">
                {caseStudy.results.map((res, idx) => (
                  <span key={idx} className="px-3 py-1 rounded bg-zinc-800 text-zinc-200 text-xs font-mono">
                    {res}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
