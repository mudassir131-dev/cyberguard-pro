"use client";

import { CountUp } from "@/components/ui/CountUp";

export function LiveCounters() {
  return (
    <section className="py-16 bg-surface-2 border-b border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-center divide-y md:divide-y-0 md:divide-x divide-border">
          <div className="flex-1 py-6 md:py-0 text-center">
            <CountUp to={2847291} className="text-4xl md:text-5xl lg:text-6xl text-accent" />
            <div className="mt-3 font-mono text-sm text-text-body uppercase tracking-widest">Links Scanned Today</div>
          </div>
          <div className="flex-1 py-6 md:py-0 text-center">
            <CountUp to={498201} className="text-4xl md:text-5xl lg:text-6xl text-danger" />
            <div className="mt-3 font-mono text-sm text-text-body uppercase tracking-widest">Active Threats Detected</div>
          </div>
          <div className="flex-1 py-6 md:py-0 text-center">
            <div className="font-mono font-bold text-4xl md:text-5xl lg:text-6xl text-text-bright">
              <CountUp to={99} suffix=".7%" duration={1500} />
            </div>
            <div className="mt-3 font-mono text-sm text-text-body uppercase tracking-widest">Detection Accuracy</div>
          </div>
        </div>
      </div>
    </section>
  );
}
