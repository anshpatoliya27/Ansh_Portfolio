import React from "react";

export interface ArchitectureDiagramProps {
  steps: string[];
  className?: string;
}

export default function ArchitectureDiagram({
  steps,
  className = "",
}: ArchitectureDiagramProps) {
  if (!steps || steps.length === 0) return null;

  return (
    <div className={`w-full ${className}`}>
      {/* Desktop / Tablet Horizontal Flow (Scrollable or wrapped grid with SVG connectors) */}
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((stepText, idx) => {
            // Check if step has a title prefix (e.g. "Ingestion: description" or "1. Ingestion...")
            const hasColon = stepText.includes(":");
            const title = hasColon ? stepText.split(":")[0].trim() : `Step ${idx + 1}`;
            const description = hasColon
              ? stepText.split(":").slice(1).join(":").trim()
              : stepText;

            const isLast = idx === steps.length - 1;

            return (
              <div key={idx} className="relative flex flex-col">
                {/* Node Card */}
                <div className="relative z-10 flex-1 p-5 rounded-xl bg-[#121120] border border-white/[0.08] hover:border-[#7C5CFF]/45 transition-all duration-300 shadow-xl group flex flex-col justify-between">
                  <div className="space-y-3">
                    {/* Header: Step Number & Glow Dot */}
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#7C5CFF]/15 border border-[#7C5CFF]/30 text-[#C4B5FD] text-xs font-mono font-bold group-hover:scale-105 transition-transform">
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <div className="flex items-center gap-1.5 text-xs font-mono text-[#8E8EA8]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
                        <span>NODE {idx + 1}</span>
                      </div>
                    </div>

                    {/* Step Content */}
                    <div>
                      {hasColon && (
                        <h4 className="text-sm font-semibold font-space-grotesk text-white mb-1 tracking-tight">
                          {title}
                        </h4>
                      )}
                      <p className="text-xs sm:text-sm text-[#C8C8DC] font-light leading-relaxed">
                        {description}
                      </p>
                    </div>
                  </div>

                  {/* Flow Arrow Indicator inside card footer */}
                  <div className="pt-3 mt-3 border-t border-white/[0.04] flex items-center justify-between text-xs font-mono text-[#8E8EA8]">
                    <span>STATUS: ACTIVE</span>
                    {!isLast ? (
                      <span className="text-[#7C5CFF] font-medium flex items-center gap-1">
                        DISPATCH
                        <svg
                          className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </span>
                    ) : (
                      <span className="text-[#22D3EE] font-medium">TERMINAL NODE</span>
                    )}
                  </div>
                </div>

                {/* Vertical Connector on Mobile only (if not last) */}
                {!isLast && (
                  <div className="flex md:hidden justify-center my-1">
                    <svg
                      className="w-5 h-5 text-[#7C5CFF] animate-bounce"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 14l-7 7m0 0l-7-7m7 7V3"
                      />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
