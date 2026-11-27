import React from "react";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  target,
  rel,
  onClick,
  type = "button",
  disabled = false,
  icon,
  className = "",
}: ButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return "bg-[#7C5CFF] text-white hover:bg-[#6F4BFF] shadow-[0_0_20px_-3px_rgba(124,92,255,0.45)] hover:shadow-[0_0_25px_rgba(124,92,255,0.65)] border border-[#9E86FF]/30";
      case "secondary":
        return "bg-[#151424] text-[#F4F4F8] hover:text-white border border-white/[0.12] hover:border-[#7C5CFF]/50 hover:bg-[#1C1A30]";
      case "ghost":
        return "text-[#B0B0C4] hover:text-white hover:bg-white/[0.06] border border-transparent";
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case "sm":
        return "px-3.5 py-1.5 text-xs rounded-lg gap-1.5";
      case "lg":
        return "px-7 py-3.5 text-base rounded-full gap-2.5";
      default:
        return "px-5 py-2.5 text-sm rounded-full gap-2";
    }
  };

  const baseStyles = `inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0F] ${getVariantStyles()} ${getSizeStyles()} ${className}`;

  if (href) {
    if (href.startsWith("#") || href.startsWith("/")) {
      return (
        <Link href={href} className={baseStyles} target={target}>
          <span>{children}</span>
          {icon}
        </Link>
      );
    }
    return (
      <a href={href} target={target || "_blank"} rel={rel || "noreferrer"} className={baseStyles}>
        <span>{children}</span>
        {icon}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseStyles}>
      <span>{children}</span>
      {icon}
    </button>
  );
}
