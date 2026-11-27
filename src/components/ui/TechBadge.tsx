import React from "react";

interface TechBadgeProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "cyan";
  className?: string;
}

export default function TechBadge({
  children,
  className = "",
}: TechBadgeProps) {
  return (
    <span
      className={`inline-flex items-center text-xs font-mono px-2.5 py-1 rounded-md border text-zinc-300 bg-zinc-900/80 border-zinc-800 ${className}`}
    >
      {children}
    </span>
  );
}
