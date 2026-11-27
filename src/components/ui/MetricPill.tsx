import React from "react";

interface MetricPillProps {
  children: React.ReactNode;
  variant?: "primary" | "cyan" | "neutral";
  dot?: boolean;
  className?: string;
}

export default function MetricPill({
  children,
  variant = "neutral",
  dot = false,
  className = "",
}: MetricPillProps) {
  const getStyles = () => {
    switch (variant) {
      case "primary":
        return {
          pill: "text-[#C4B5FD] bg-[#7C5CFF]/15 border-[#7C5CFF]/30",
          dot: "bg-[#7C5CFF]",
        };
      case "cyan":
        return {
          pill: "text-[#67E8F9] bg-[#22D3EE]/15 border-[#22D3EE]/30",
          dot: "bg-[#22D3EE]",
        };
      default:
        return {
          pill: "text-[#C8C8DC] bg-white/[0.05] border-white/[0.1]",
          dot: "bg-white/60",
        };
    }
  };

  const current = getStyles();

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full border ${current.pill} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${current.dot}`} />}
      <span>{children}</span>
    </span>
  );
}
