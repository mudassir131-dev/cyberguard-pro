"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, ShieldCheck, ChevronDown, ChevronUp, FileSearch, Bug } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { TerminalText } from "@/components/ui/TerminalText";
import { Progress } from "@/components/ui/Progress";
import { cn } from "@/lib/utils";

interface HashResultProps {
  hash: string;
}

export function HashResult({ hash }: HashResultProps) {
  const [expanded, setExpanded] = useState(false);
  
  // Mock detection
  const isMalware = hash.startsWith("a") || hash.startsWith("1");
  const detected = isMalware ? 58 : 0;
  const total = 72;
  
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      
      <Card className="flex flex-col md:flex-row overflow-hidden border-l-4" style={{ borderLeftColor: isMalware ? "#ff3055" : "#00ffa3" }}>
        <div className="p-6 bg-surface-2/30 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-border min-w-[200px]">
          <div className="text-4xl font-mono font-bold mb-2 text-center flex items-baseline justify-center gap-1">
            <span className={isMalware ? "text-danger" : "text-accent"}>{detected}</span>
            <span className="text-xl text-text-dim">/ {total}</span>
          </div>
          <div className="text-xs font-mono text-text-dim uppercase tracking-widest">Engines Detected</div>
        </div>
        
        <div className="flex-1 p-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            {isMalware ? <ShieldAlert className="text-danger" size={28} /> : <ShieldCheck className="text-accent" size={28} />}
            <h2 className={cn("font-display font-bold text-2xl tracking-wide", isMalware ? "text-danger" : "text-accent")}>
              {isMalware ? "MALWARE DETECTED" : "CLEAN"}
            </h2>
          </div>
          
          <div className="bg-[#04040a] p-3 rounded border border-border font-mono text-sm text-text-bright break-all">
            {hash}
          </div>
        </div>
      </Card>

      {isMalware && (
        <Card className="p-6 border-danger/30">
          <h3 className="font-display font-semibold text-text-bright mb-4 flex items-center gap-2">
            <Bug size={20} className="text-danger" /> Threat Details
          </h3>
          
          <div className="space-y-4">
            <div>
              <div className="text-xs font-mono text-text-dim uppercase tracking-widest mb-1">Malware Family</div>
              <div className="font-mono text-danger text-lg font-bold">Trojan.GenericKD.461234</div>
            </div>
            
            <div>
               <div className="text-xs font-mono text-text-dim uppercase tracking-widest mb-2">Tags</div>
               <div className="flex flex-wrap gap-2">
                 <Badge variant="dangerous">ransomware</Badge>
                 <Badge variant="dangerous">dropper</Badge>
                 <Badge variant="suspicious">infostealer</Badge>
               </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <div>
                <div className="text-xs font-mono text-text-dim uppercase tracking-widest mb-1">First Seen</div>
                <div className="font-body text-text-bright text-sm">Oct 12, 2023</div>
              </div>
              <div>
                <div className="text-xs font-mono text-text-dim uppercase tracking-widest mb-1">Last Seen</div>
                <div className="font-body text-text-bright text-sm">Today</div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {isMalware && (
        <Card className="p-6">
           <h3 className="font-display font-semibold text-accent flex items-center gap-2 mb-4">
              <FileSearch size={18} /> AI ANALYSIS
            </h3>
            <div className="bg-[#04040a] p-4 rounded border border-border font-mono text-sm leading-relaxed text-text-bright border-l-2 border-l-danger">
              <TerminalText 
                text="This file is identified as a known ransomware dropper. Upon execution, it attempts to disable local Windows Defender services and contacts a Command & Control (C2) server to download the secondary encryption payload. It actively attempts to evade sandbox environments by checking for virtualization artifacts before executing."
              />
            </div>
        </Card>
      )}

      <Card className="overflow-hidden">
        <button 
          onClick={() => setExpanded(!expanded)}
          className="w-full p-4 flex items-center justify-between hover:bg-surface-2 transition-colors border-b border-border"
        >
          <div className="flex items-center gap-3">
            <ShieldCheck size={20} className="text-text-dim" />
            <h3 className="font-display font-semibold text-text-bright">ENGINE BREAKDOWN</h3>
            <span className="font-mono text-xs text-text-dim ml-2">({total} checked)</span>
          </div>
          {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        
        {expanded && (
          <div className="p-0 overflow-x-auto max-h-[400px] overflow-y-auto hide-scrollbar">
            <table className="w-full text-left border-collapse font-mono text-sm">
              <thead className="bg-surface-2/50 sticky top-0">
                <tr>
                  <th className="px-6 py-3 font-medium text-text-dim">Engine</th>
                  <th className="px-6 py-3 font-medium text-text-dim">Detection</th>
                  <th className="px-6 py-3 font-medium text-text-dim hidden sm:table-cell">Version</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 15 }).map((_, i) => {
                  const engineFlagged = isMalware && i % 2 === 0;
                  return (
                    <tr key={i} className={cn("border-b border-border last:border-b-0", engineFlagged ? "bg-danger/5" : "bg-surface-1")}>
                      <td className="px-6 py-3 text-text-bright">AV Engine {i+1}</td>
                      <td className="px-6 py-3">
                        {engineFlagged
                          ? <span className="text-danger">Trojan.Win32.Generic</span>
                          : <span className="text-accent">Undetected</span>
                        }
                      </td>
                      <td className="px-6 py-3 text-text-dim hidden sm:table-cell">v{Math.floor(Math.random() * 10)}.0</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </motion.div>
  );
}
