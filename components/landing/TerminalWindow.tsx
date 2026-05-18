"use client";

import { useEffect, useState } from "react";
import { TerminalText } from "@/components/ui/TerminalText";

const LOG_ENTRIES = [
  { text: "[ 14:22:31 ] Scanning https://paypa1.secure-login.xyz...", color: "text-accent-blue" },
  { text: "[ 14:22:32 ] VirusTotal: 4/72 engines flagged", color: "text-warn" },
  { text: "[ 14:22:32 ] Google Safe Browsing: MATCH FOUND", color: "text-warn" },
  { text: "[ 14:22:33 ] AI Analysis: Typosquatting detected", color: "text-text-body" },
  { text: "[ 14:22:33 ] ⚠ VERDICT: PHISHING — Risk Score: 89/100", color: "text-danger font-bold" },
  { text: "[ 14:22:35 ] Scanning +1-800-555-0192...", color: "text-accent-blue" },
  { text: "[ 14:22:36 ] Carrier: VoIP — Spam reports: 147", color: "text-warn" },
  { text: "[ 14:22:36 ] ✓ VERDICT: SPAM CALL — Score: 94/100", color: "text-danger font-bold" },
  { text: "[ 14:22:38 ] Scanning invoice_oct.pdf...", color: "text-accent-blue" },
  { text: "[ 14:22:39 ] Sandbox analysis running...", color: "text-text-body" },
  { text: "[ 14:22:40 ] No malicious macros detected", color: "text-accent" },
  { text: "[ 14:22:40 ] ✓ VERDICT: SAFE", color: "text-accent font-bold" },
];

export function TerminalWindow() {
  const [lines, setLines] = useState<{ id: string; text: string; color: string }[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (currentIndex < LOG_ENTRIES.length) {
        setLines(prev => [...prev, { id: Math.random().toString(), ...LOG_ENTRIES[currentIndex] }]);
        setCurrentIndex(prev => prev + 1);
      } else {
        // Reset and loop after a delay
        setTimeout(() => {
          setLines([]);
          setCurrentIndex(0);
        }, 3000);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="rounded-lg overflow-hidden border border-border bg-[#04040a] shadow-2xl w-full max-w-lg">
      <div className="h-8 bg-surface-1 border-b border-border flex items-center px-4 gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-danger" />
          <div className="w-3 h-3 rounded-full bg-warn" />
          <div className="w-3 h-3 rounded-full bg-accent" />
        </div>
        <div className="ml-4 font-mono text-xs text-text-dim">cyberguard@pro:~$</div>
      </div>
      <div className="p-4 h-[320px] overflow-y-auto flex flex-col justify-end font-mono text-sm leading-relaxed hide-scrollbar">
        {lines.map((line) => (
          <div key={line.id} className={line.color}>
            <TerminalText text={line.text} speed={10} />
          </div>
        ))}
      </div>
    </div>
  );
}
