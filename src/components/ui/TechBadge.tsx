import React from "react";

interface TechBadgeProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "cyan";
  className?: string;
}

export default function TechBadge({
  children,
  variant = "default",
  className = "",
}: TechBadgeProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return "text-[#C4B5FD] bg-[#7C5CFF]/15 border-[#7C5CFF]/30";
      case "cyan":
        return "text-[#67E8F9] bg-[#22D3EE]/15 border-[#22D3EE]/30";
      default:
        return "text-[#D8D8E5] bg-white/[0.04] border-white/[0.08]";
    }
  };

  return (
    <span
      className={`inline-flex items-center text-xs font-mono px-2.5 py-1 rounded-lg border transition-colors ${getVariantStyles()} ${className}`}
    >
      {children}
    </span>
  );
}
