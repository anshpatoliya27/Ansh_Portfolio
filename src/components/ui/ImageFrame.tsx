import React from "react";

interface ImageFrameProps {
  title?: string;
  url?: string;
  aspect?: "video" | "square" | "16:10" | "auto";
  className?: string;
  children: React.ReactNode;
}

export default function ImageFrame({
  title = "preview",
  url,
  aspect = "video",
  className = "",
  children,
}: ImageFrameProps) {
  const getAspectClass = () => {
    switch (aspect) {
      case "video":
        return "aspect-video";
      case "16:10":
        return "aspect-[16/10]";
      case "square":
        return "aspect-square";
      default:
        return "";
    }
  };

  return (
    <div className={`rounded-2xl border border-white/[0.1] bg-[#11101E] overflow-hidden shadow-2xl ${className}`}>
      {/* Top Browser / Window Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#171628] border-b border-white/[0.06] select-none text-xs">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/80 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/80 inline-block"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/80 inline-block"></span>
        </div>

        {url ? (
          <div className="px-3 py-0.5 rounded-md bg-[#0D0C17] border border-white/[0.06] text-[#8E8EA8] font-mono text-xs max-w-[220px] truncate">
            {url}
          </div>
        ) : (
          <span className="text-[#8E8EA8] font-mono text-xs">{title}</span>
        )}

        <div className="w-10"></div>
      </div>

      {/* Frame Canvas / Content */}
      <div className={`relative w-full overflow-hidden bg-[#0D0C17] ${getAspectClass()}`}>
        {children}
      </div>
    </div>
  );
}
