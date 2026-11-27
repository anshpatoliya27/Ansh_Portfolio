"use client";

import React, { useEffect, useRef } from "react";
import { useInView, animate } from "framer-motion";

interface AnimatedCounterProps {
  value: string;
  className?: string;
  duration?: number;
}

export default function AnimatedCounter({
  value,
  className = "",
  duration = 1.2,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  // Parse prefix, number, and suffix (e.g. ">90%", "4+", "85ms", "2.1k")
  const match = value.match(/^([^0-9.]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);

  const prefix = match ? match[1] : "";
  const numericVal = match ? parseFloat(match[2]) : NaN;
  const suffix = match ? match[3] : "";
  const isDecimal = match ? match[2].includes(".") : false;
  const decimals = isDecimal && match ? match[2].split(".")[1].length : 0;

  useEffect(() => {
    if (isNaN(numericVal) || !isInView || !ref.current) return;

    // Respect user's motion preference
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const node = ref.current;
    const controls = animate(0, numericVal, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        if (node) {
          node.textContent = `${prefix}${latest.toFixed(decimals)}${suffix}`;
        }
      },
    });

    return () => controls.stop();
  }, [isInView, numericVal, duration, decimals, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
