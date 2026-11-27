import React from "react";

interface MetricPillProps {
  children: React.ReactNode;
  variant?: "primary" | "cyan" | "neutral";
  dot?: boolean;
  className?: string;
}

export default function MetricPill({
  children,
  dot = false,
  className = "",
}: MetricPillProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md border text-zinc-300 bg-zinc-900 border-zinc-800 ${className}`}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-zinc-400" />}
      <span>{children}</span>
    </span>
  );
}
