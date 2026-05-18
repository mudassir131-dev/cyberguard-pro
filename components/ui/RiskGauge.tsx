"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { cn } from "@/lib/utils";

interface RiskGaugeProps {
  score: number; // 0 to 100
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function RiskGauge({ score, size = "md", className }: RiskGaugeProps) {
  const motionScore = useMotionValue(0);
  
  useEffect(() => {
    const controls = animate(motionScore, score, { duration: 1.2, ease: "easeOut" });
    return controls.stop;
  }, [score, motionScore]);

  const sizes = {
    sm: { width: 100, height: 60, stroke: 8, fontSize: "text-2xl" },
    md: { width: 160, height: 90, stroke: 12, fontSize: "text-4xl" },
    lg: { width: 240, height: 130, stroke: 16, fontSize: "text-6xl" },
  };

  const currentSize = sizes[size];
  const radius = (currentSize.width - currentSize.stroke * 2) / 2;
  const circumference = Math.PI * radius;
  
  const strokeDashoffset = useTransform(motionScore, [0, 100], [circumference, 0]);
  const roundedScore = useTransform(motionScore, (v) => Math.round(v));
  
  const getColor = (val: number) => {
    if (val <= 30) return "#00ffa3"; // accent
    if (val <= 60) return "#ffa040"; // warn
    return "#ff3055"; // danger
  };

  const color = getColor(score);

  return (
    <div className={cn("flex flex-col items-center justify-center relative", className)}>
      <svg
        width={currentSize.width}
        height={currentSize.height}
        viewBox={`0 0 ${currentSize.width} ${currentSize.height}`}
        className="overflow-visible"
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Background Arc */}
        <path
          d={`M ${currentSize.stroke} ${currentSize.height - currentSize.stroke} A ${radius} ${radius} 0 0 1 ${currentSize.width - currentSize.stroke} ${currentSize.height - currentSize.stroke}`}
          fill="none"
          stroke="#1c1c38"
          strokeWidth={currentSize.stroke}
          strokeLinecap="round"
        />
        
        {/* Foreground Arc */}
        <motion.path
          d={`M ${currentSize.stroke} ${currentSize.height - currentSize.stroke} A ${radius} ${radius} 0 0 1 ${currentSize.width - currentSize.stroke} ${currentSize.height - currentSize.stroke}`}
          fill="none"
          stroke={color}
          strokeWidth={currentSize.stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{ strokeDashoffset }}
          filter="url(#glow)"
        />
      </svg>
      
      <div className="absolute flex flex-col items-center justify-end h-full pb-1">
        <motion.span 
          className={cn("font-mono font-bold leading-none", currentSize.fontSize)}
          style={{ color }}
        >
          {roundedScore}
        </motion.span>
        <span className="text-[10px] text-text-dim font-mono tracking-widest uppercase mt-1">
          Risk Score
        </span>
      </div>
    </div>
  );
}
