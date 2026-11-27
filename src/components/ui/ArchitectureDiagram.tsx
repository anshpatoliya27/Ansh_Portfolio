import React from "react";

interface ArchitectureDiagramProps {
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative">
        {steps.map((stepText, idx) => {
          const stepNum = String(idx + 1).padStart(2, "0");
          const hasColon = stepText.includes(":");
          const title = hasColon ? stepText.split(":")[0].trim() : `Stage ${stepNum}`;
          const description = hasColon
            ? stepText.split(":").slice(1).join(":").trim()
            : stepText;

          const isLast = idx === steps.length - 1;

          return (
            <div key={idx} className="relative flex items-stretch group">
              <div className="w-full flex flex-col justify-between p-5 rounded-xl bg-[#111114] border border-zinc-800 hover:border-zinc-600 transition-colors">
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-mono text-zinc-300 bg-zinc-900 border border-zinc-800">
                      {stepNum}
                    </span>
                    <span className="text-xs font-mono text-zinc-500">
                      {isLast ? "OUTPUT" : "PIPELINE"}
                    </span>
                  </div>

                  {/* Step Content */}
                  <div>
                    {hasColon && (
                      <h4 className="text-sm font-semibold font-space-grotesk text-zinc-100 mb-1 tracking-tight">
                        {title}
                      </h4>
                    )}
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>

                {/* Flow Indicator */}
                <div className="pt-3 mt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>STEP {stepNum}</span>
                  {!isLast ? (
                    <span className="text-zinc-300 flex items-center gap-1">
                      NEXT
                      <svg
                        className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform"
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
                    <span className="text-zinc-200">END</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
