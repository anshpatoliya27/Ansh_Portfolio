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
        return "bg-zinc-100 text-zinc-950 hover:bg-white border border-zinc-200 font-semibold";
      case "secondary":
        return "bg-[#111114] text-zinc-200 hover:text-white border border-zinc-800 hover:border-zinc-600 hover:bg-zinc-900";
      case "ghost":
        return "text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent";
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case "sm":
        return "px-3.5 py-1.5 text-xs rounded-lg gap-1.5";
      case "lg":
        return "px-6 py-3 text-base rounded-lg gap-2.5";
      default:
        return "px-4 py-2.5 text-sm rounded-lg gap-2";
    }
  };

  const baseStyles = `inline-flex items-center justify-center font-medium transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] ${getVariantStyles()} ${getSizeStyles()} ${className}`;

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
