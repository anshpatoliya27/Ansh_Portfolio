"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { FiPlay, FiVolume2, FiVolumeX } from "react-icons/fi";

interface VideoDemoProps {
  videoSrc?: string | null;
  posterSrc: string;
  title?: string;
  aspect?: "video" | "16:10";
  className?: string;
}

export default function VideoDemo({
  videoSrc,
  posterSrc,
  title = "Video Demonstration",
  aspect = "16:10",
  className = "",
}: VideoDemoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);

  // Autoplay on viewport visibility via IntersectionObserver
  useEffect(() => {
    if (!videoSrc || hasError) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          videoRef.current
            ?.play()
            .then(() => setIsPlaying(true))
            .catch(() => {
              // Browser autoplay policy prevented playback
              setIsPlaying(false);
            });
        } else {
          videoRef.current?.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.45 }
    );

    const currentContainer = containerRef.current;
    if (currentContainer) {
      observer.observe(currentContainer);
    }

    return () => {
      if (currentContainer) {
        observer.unobserve(currentContainer);
      }
    };
  }, [videoSrc, hasError]);

  const togglePlay = () => {
    if (!videoRef.current || !videoSrc) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleMouseEnter = () => {
    if (videoSrc && videoRef.current && !isPlaying) {
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const aspectClass = aspect === "16:10" ? "aspect-[16/10]" : "aspect-video";

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onClick={videoSrc ? togglePlay : undefined}
      className={`relative w-full rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0E0D1A] group shadow-2xl transition-all duration-300 ${
        videoSrc ? "cursor-pointer hover:border-[#7C5CFF]/60" : ""
      } ${className}`}
    >
      <div className={`relative w-full ${aspectClass}`}>
        {/* Poster / Fallback Image */}
        <Image
          src={posterSrc}
          alt={`${title} Preview Poster`}
          fill
          sizes="(max-width: 1200px) 100vw, 1152px"
          className={`object-cover object-top transition-opacity duration-500 ${
            isPlaying && isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        />

        {/* HTML5 Video Element if source exists and no load error */}
        {videoSrc && !hasError && (
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            muted={isMuted}
            loop
            playsInline
            onLoadedData={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              isPlaying && isLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Video Overlay / Control Bar */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4 sm:p-6 pointer-events-none">
          {/* Top Info Bar */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#141324]/85 border border-white/[0.1] text-white backdrop-blur-md">
              {videoSrc ? (isPlaying ? "LIVE PLAYBACK" : "HOVER / CLICK TO PLAY") : "DEMO PREVIEW"}
            </span>

            {videoSrc && !hasError && (
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="pointer-events-auto p-2 rounded-lg bg-[#141324]/85 border border-white/[0.1] text-white hover:bg-[#7C5CFF] transition-colors cursor-pointer"
              >
                {isMuted ? <FiVolumeX size={15} /> : <FiVolume2 size={15} />}
              </button>
            )}
          </div>

          {/* Center Play Button (Visible when paused or before play) */}
          {videoSrc && !hasError && !isPlaying && (
            <div className="self-center p-4 rounded-full bg-[#7C5CFF]/90 text-white shadow-[0_0_30px_rgba(124,92,255,0.7)] group-hover:scale-110 transition-transform">
              <FiPlay size={26} className="translate-x-0.5" />
            </div>
          )}

          {/* Bottom Caption */}
          <div className="flex items-center justify-between text-xs font-mono text-[#C8C8DC]">
            <span>{title}</span>
            {videoSrc && isPlaying && (
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                PLAYING (LOOP)
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
