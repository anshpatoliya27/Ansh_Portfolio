import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverGlow?: boolean;
  accent?: "indigo" | "cyan" | "none";
  className?: string;
  children: React.ReactNode;
}

export default function Card({
  hoverGlow = true,
  accent = "indigo",
  className = "",
  children,
  ...props
}: CardProps) {
  const getAccentStyles = () => {
    if (!hoverGlow) return "";
    const lift = "hover:-translate-y-1.5 motion-reduce:hover:translate-y-0";
    if (accent === "cyan") {
      return `${lift} hover:border-[#22D3EE]/60 hover:shadow-[0_15px_35px_-8px_rgba(34,211,238,0.25)]`;
    }
    if (accent === "indigo") {
      return `${lift} hover:border-[#7C5CFF]/60 hover:shadow-[0_15px_35px_-8px_rgba(124,92,255,0.3)]`;
    }
    return `${lift} hover:border-white/25 hover:shadow-[0_15px_30px_-10px_rgba(0,0,0,0.5)]`;
  };

  return (
    <div
      className={`bg-[#121120]/80 backdrop-blur-md border border-white/[0.08] rounded-2xl transition-all duration-300 ease-out ${getAccentStyles()} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
