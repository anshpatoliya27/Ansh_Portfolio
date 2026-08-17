"use client";

import { motion } from "framer-motion";
import { FiGithub, FiGitBranch, FiStar, FiActivity, FiExternalLink } from "react-icons/fi";

export default function GitHubStats() {
  const username = "anshpatoliya27";

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white mb-4 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(255,255,255,0.05)]">
              <FiGithub size={14} className="text-brand-cyan" />
              TELEMETRY // OPEN SOURCE
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold font-space-grotesk text-white tracking-tight mb-4">
              GitHub <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-white to-brand-purple">Activity & Metrics</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto font-light">
              Continuous iteration, public machine learning repositories, and open source development log.
            </p>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FiActivity className="text-brand-cyan" size={18} />
                <span className="font-space-grotesk font-bold text-white text-lg">Activity Radar</span>
              </div>
              <a
                href={`https://github.com/${username}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-mono text-gray-400 hover:text-brand-cyan flex items-center gap-1 transition-colors"
              >
                @{username} <FiExternalLink size={12} />
              </a>
            </div>

            <div className="rounded-2xl bg-[#06060c] p-4 border border-white/[0.06] flex items-center justify-center min-h-[160px]">
              <img
                src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=transparent&hide_border=true&title_color=00f0ff&text_color=9ca3af&icon_color=8a2be2&bg_color=00000000`}
                alt="GitHub Stats"
                className="w-full h-auto object-contain max-h-[190px]"
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FiGitBranch className="text-brand-purple" size={18} />
                <span className="font-space-grotesk font-bold text-white text-lg">Top Languages</span>
              </div>
              <span className="text-xs font-mono text-brand-purple font-semibold">Distribution</span>
            </div>

            <div className="rounded-2xl bg-[#06060c] p-4 border border-white/[0.06] flex items-center justify-center min-h-[160px]">
              <img
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=transparent&hide_border=true&title_color=8a2be2&text_color=9ca3af&bg_color=00000000`}
                alt="Top Languages"
                className="w-full h-auto object-contain max-h-[190px]"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
