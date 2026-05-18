"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RadarLoaderProps {
  text?: string;
  className?: string;
}

export function RadarLoader({ text = "SCANNING...", className }: RadarLoaderProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-6", className)}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-32 h-32 rounded-full overflow-hidden border border-border"
      >
        {/* Grid Background */}
        <div className="absolute inset-0 bg-[#00ffa305]" />
        
        {/* Crosshairs */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-border" />
        <div className="absolute left-1/2 top-0 h-full w-[1px] bg-border" />
        
        {/* Concentric Circles */}
        <div className="absolute inset-4 rounded-full border border-border" />
        <div className="absolute inset-8 rounded-full border border-border" />
        <div className="absolute inset-12 rounded-full border border-border" />
        
        {/* Radar Sweep */}
        <div className="absolute inset-0 animate-radarSweep origin-center">
          <div className="absolute top-0 right-1/2 w-1/2 h-1/2 origin-bottom-right shadow-[-10px_0_15px_rgba(0,255,163,0.3)] bg-gradient-to-l from-accent/40 to-transparent border-r-[2px] border-accent" />
          {/* Pulsing tip */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_#00ffa3] animate-pulse" />
        </div>
      </motion.div>
      
      <div className="font-mono text-accent text-sm tracking-widest flex items-center gap-1">
        <span>{text}</span>
        <span className="w-2 h-4 bg-accent animate-blink inline-block" />
      </div>
    </div>
  );
}
