import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverGlow?: boolean;
  accent?: "indigo" | "cyan" | "none";
  className?: string;
  children: React.ReactNode;
}

export default function Card({
  hoverGlow = true,
  className = "",
  children,
  ...props
}: CardProps) {
  const hoverStyles = hoverGlow
    ? "hover:border-zinc-600 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
    : "";

  return (
    <div
      className={`bg-[#111114] border border-zinc-800/90 rounded-xl transition-all duration-200 ease-out ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
