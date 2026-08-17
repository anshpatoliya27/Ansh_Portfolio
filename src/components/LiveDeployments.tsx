"use client";

import { motion } from "framer-motion";
import { FiExternalLink, FiGlobe, FiCheckCircle } from "react-icons/fi";

const liveDeployments = [
  {
    name: "PaperTradex",
    url: "https://papertradex.online",
    domain: "papertradex.online",
    desc: "Real-time simulated equities paper trading platform with portfolio margin tracking and trade ledger.",
    type: "Fintech Web App",
    color: "brand-emerald",
  },
  {
    name: "RiseLoop",
    url: "https://riseloop.site",
    domain: "riseloop.site",
    desc: "Minimalist habit formation and consistency tracking application designed around friction reduction.",
    type: "Consumer Productivity",
    color: "amber-400",
  },
  {
    name: "SitePeak",
    url: "https://sitepeak.in",
    domain: "sitepeak.in",
    desc: "Entrepreneurial web development, AI workflow automation, and digital solutions initiative.",
    type: "Business Platform",
    color: "brand-cyan",
  },
  {
    name: "GreenLab Diamonds",
    url: "https://greenlab.diamonds",
    domain: "greenlab.diamonds",
    desc: "High-end digital brand presentation and educational product platform for sustainable diamonds.",
    type: "Luxury E-Commerce",
    color: "brand-purple",
  },
  {
    name: "Kekiz by Khushi",
    url: "https://kekizbykhushi.online",
    domain: "kekizbykhushi.online",
    desc: "Custom digital catalog and ordering experience for a bespoke artisan bakery brand.",
    type: "Commercial Web App",
    color: "pink-500",
  },
];

export default function LiveDeployments() {
  return (
    <section className="py-24 relative overflow-hidden">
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
              PRODUCTION DEPLOYMENTS // LIVE URLS
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold font-space-grotesk text-white tracking-tight mb-4">
              Live On The <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald via-brand-cyan to-white">Web</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto font-light">
              Real software accessible worldwide. Explore live deployments, responsive interfaces, and production environments.
            </p>
          </motion.div>
        </div>

        {/* Live Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {liveDeployments.map((item, idx) => (
            <motion.a
              key={item.domain}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-card rounded-3xl p-7 flex flex-col justify-between hover:border-brand-cyan/40 transition-all duration-300 group relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand-emerald animate-pulse"></span>
                    <span className="text-xs font-mono text-brand-emerald font-semibold uppercase">
                      Live Production
                    </span>
                  </div>
                  <FiExternalLink className="text-gray-500 group-hover:text-brand-cyan transition-colors" size={16} />
                </div>

                <h3 className="text-xl font-bold font-space-grotesk text-white mb-1 group-hover:text-brand-cyan transition-colors">
                  {item.name}
                </h3>

                <p className="text-xs font-mono text-brand-cyan/80 mb-3">
                  {item.domain}
                </p>

                <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-[11px] font-mono text-gray-500 uppercase">{item.type}</span>
                <span className="text-xs font-mono font-bold text-white group-hover:text-brand-cyan flex items-center gap-1">
                  Visit Site →
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
