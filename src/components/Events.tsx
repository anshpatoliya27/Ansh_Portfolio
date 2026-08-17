"use client";

import { motion } from "framer-motion";
import { FiAward, FiCalendar, FiUsers, FiCheckCircle } from "react-icons/fi";

const timelineEvents = [
  {
    title: "Global AI Hackathon 2025",
    role: "Lead Machine Learning Engineer",
    date: "November 2025",
    badge: "Top 10% Global Finalist",
    description:
      "Spearheaded the development of a real-time multimodal accessibility agent utilizing computer vision and LLM reasoning. Ranked in the top 10% out of 500+ competing international teams.",
    icon: <FiAward size={20} className="text-brand-cyan" />,
    color: "brand-cyan",
    tags: ["Multimodal AI", "Computer Vision", "LLMs", "Hackathon"],
  },
  {
    title: "Web3 & AI Summit 2025",
    role: "Keynote Speaker & Systems Architect",
    date: "August 2025",
    badge: "Invited Speaker",
    description:
      "Delivered a technical presentation on decentralized compute frameworks and their synergies with autonomous agent orchestration to an audience of 200+ industry practitioners.",
    icon: <FiUsers size={20} className="text-brand-purple" />,
    color: "brand-purple",
    tags: ["Decentralized Compute", "Agent Networks", "Public Speaking"],
  },
  {
    title: "HackTheFuture 2024",
    role: "Full Stack Lead Developer",
    date: "March 2024",
    badge: "1st Place Sustainability Track",
    description:
      "Engineered an enterprise carbon intelligence pipeline integrating Next.js, Node.js, and a custom CNN regression model for image-based carbon footprint estimation.",
    icon: <FiCalendar size={20} className="text-brand-emerald" />,
    color: "brand-emerald",
    tags: ["Next.js", "CNN", "Sustainability", "Full Stack"],
  },
];

export default function Events() {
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
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-brand-emerald mb-4 text-xs font-mono tracking-widest uppercase shadow-[0_0_15px_rgba(0,255,157,0.1)]">
              <span className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></span>
              CHRONOLOGY // MILESTONES
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-space-grotesk text-white tracking-tight mb-4">
              Experience & <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald via-brand-cyan to-white">Timeline</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto font-light">
              Key professional milestones, competitive hackathon achievements, and speaking engagements.
            </p>
          </motion.div>
        </div>

        {/* Timeline Flow */}
        <div className="relative max-w-4xl mx-auto">
          {/* Glowing Center Line */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-brand-cyan via-brand-purple to-brand-emerald opacity-40 md:-translate-x-1/2" />

          <div className="space-y-12 relative">
            {timelineEvents.map((event, i) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Center Glowing Node */}
                <div className="absolute left-6 md:left-1/2 w-8 h-8 -translate-x-1/2 rounded-full bg-[#080814] border-2 border-brand-cyan flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.6)] z-10">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                </div>

                {/* Content Card */}
                <div
                  className={`pl-16 md:pl-0 w-full md:w-1/2 ${
                    i % 2 === 0 ? "md:pl-10 text-left" : "md:pr-10 text-left"
                  }`}
                >
                  <div className="glass-card rounded-3xl p-8 hover:border-white/25 transition-all duration-300 relative overflow-hidden group">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-brand-cyan">
                        {event.date}
                      </span>
                      <span className="text-xs font-mono text-brand-emerald font-semibold">
                        {event.badge}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold font-space-grotesk text-white mb-1 group-hover:text-brand-cyan transition-colors">
                      {event.title}
                    </h3>
                    
                    <h4 className="text-sm font-mono text-gray-400 mb-4">
                      {event.role}
                    </h4>

                    <p className="text-gray-400 text-sm leading-relaxed font-light mb-6">
                      {event.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                      {event.tags.map((t, j) => (
                        <span
                          key={j}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.03] text-gray-300 border border-white/[0.05]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
