"use client";

import { FiExternalLink } from "react-icons/fi";

const liveSites = [
  {
    name: "PaperTradex",
    url: "https://papertradex.online",
    domain: "papertradex.online",
    desc: "Real-time simulated equities paper trading platform with portfolio margin tracking and trade ledger.",
    type: "Fintech Web App",
  },
  {
    name: "RiseLoop",
    url: "https://riseloop.site",
    domain: "riseloop.site",
    desc: "Minimalist habit formation and consistency tracking application designed around friction reduction.",
    type: "Consumer Productivity",
  },
  {
    name: "SitePeak",
    url: "https://sitepeak.in",
    domain: "sitepeak.in",
    desc: "Entrepreneurial web development, AI workflow automation, and digital solutions initiative.",
    type: "Business Platform",
  },
  {
    name: "GreenLab Diamonds",
    url: "https://greenlab.diamonds",
    domain: "greenlab.diamonds",
    desc: "High-end digital brand presentation and educational product platform for sustainable diamonds.",
    type: "Luxury E-Commerce",
  },
  {
    name: "Kekiz by Khushi",
    url: "https://kekizbykhushi.online",
    domain: "kekizbykhushi.online",
    desc: "Custom digital catalog and ordering experience for a bespoke artisan bakery brand.",
    type: "Commercial Web App",
  },
];

export default function LiveDeployments() {
  return (
    <section className="py-24 bg-black border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-2">
            Live Deployments
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Production Software on the Web
          </h2>
          <p className="text-base text-zinc-400 font-light leading-relaxed">
            Real software accessible worldwide. Explore live deployments, responsive interfaces, and production environments.
          </p>
        </div>

        {/* Live Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {liveSites.map((item) => (
            <a
              key={item.domain}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="apple-card p-6 flex flex-col justify-between hover:border-zinc-700 transition-colors group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono text-zinc-400">
                    {item.type}
                  </span>
                  <FiExternalLink className="text-zinc-500 group-hover:text-white transition-colors" size={14} />
                </div>

                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-zinc-300 transition-colors">
                  {item.name}
                </h3>

                <p className="text-xs font-mono text-zinc-400 mb-3">
                  {item.domain}
                </p>

                <p className="text-xs text-zinc-400 font-light leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-zinc-400 group-hover:text-white transition-colors">
                <span>Visit Site</span>
                <span>→</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
