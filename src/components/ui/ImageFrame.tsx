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
    <div className={`rounded-xl border border-zinc-800 bg-[#111114] overflow-hidden ${className}`}>
      {/* Minimal Hairline Frame Bar */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#16161A] border-b border-zinc-800/80 select-none text-xs">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-zinc-700 inline-block"></span>
          <span className="w-2 h-2 rounded-full bg-zinc-700 inline-block"></span>
          <span className="w-2 h-2 rounded-full bg-zinc-700 inline-block"></span>
        </div>

        {url ? (
          <div className="text-zinc-400 font-mono text-xs max-w-[240px] truncate">
            {url}
          </div>
        ) : (
          <span className="text-zinc-400 font-mono text-xs">{title}</span>
        )}

        <div className="w-8"></div>
      </div>

      {/* Frame Canvas / Content */}
      <div className={`relative w-full overflow-hidden bg-[#09090B] ${getAspectClass()}`}>
        {children}
      </div>
    </div>
  );
}
