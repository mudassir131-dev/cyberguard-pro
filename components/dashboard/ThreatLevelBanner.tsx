"use client";

import { AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

export function ThreatLevelBanner() {
  // Hardcoded for now based on requirements
  const level = "ELEVATED";
  const message = "Multiple phishing campaigns detected targeting your sector today.";

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#ffa04015] border border-[#ffa04040] rounded-md p-4 mb-8 flex items-start sm:items-center gap-4"
    >
      <div className="shrink-0 text-warn mt-0.5 sm:mt-0">
        <AlertTriangle size={24} />
      </div>
      <div className="flex-1">
        <h3 className="text-warn font-display font-bold text-sm uppercase tracking-wider mb-1">
          ⚠ {level} THREAT LEVEL
        </h3>
        <p className="text-text-bright font-body text-sm">
          {message}
        </p>
      </div>
      <div className="hidden sm:block shrink-0">
        <button className="text-xs font-mono text-warn border border-warn/30 hover:bg-warn/10 px-3 py-1.5 rounded transition-colors uppercase tracking-widest">
          View Details
        </button>
      </div>
    </motion.div>
  );
}
