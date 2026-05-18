"use client";

import { motion } from "framer-motion";
import { ShieldAlert, ShieldCheck, Info, Link as LinkIcon, Brain, RefreshCw, Copy, Share2, ChevronDown, ChevronUp } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { RiskGauge } from "@/components/ui/RiskGauge";
import { TerminalText } from "@/components/ui/TerminalText";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface PhishingResultProps {
  url: string;
  onReset: () => void;
}

export function PhishingResult({ url, onReset }: PhishingResultProps) {
  const [vtExpanded, setVtExpanded] = useState(false);
  
  // Mock data simulation based on URL content
  const isPhishing = url.includes("paypal") || url.includes("netflix");
  
  const score = isPhishing ? 89 : 12;
  const verdict = isPhishing ? "PHISHING DETECTED" : "URL IS SAFE";
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Top Banner & Risk */}
      <Card className="overflow-hidden flex flex-col md:flex-row">
        <div className={cn(
          "flex-1 p-6 flex flex-col justify-center border-l-4",
          isPhishing ? "border-danger" : "border-accent"
        )}>
          <div className="flex items-center gap-3 mb-2">
            {isPhishing ? <ShieldAlert className="text-danger" size={28} /> : <ShieldCheck className="text-accent" size={28} />}
            <h2 className={cn("font-display font-bold text-2xl tracking-wide", isPhishing ? "text-danger" : "text-accent")}>
              {verdict}
            </h2>
          </div>
          <div className="flex items-center gap-2 mt-4 font-mono bg-surface-2 p-3 rounded border border-border">
            <LinkIcon size={16} className="text-text-dim shrink-0" />
            <span className="text-text-bright truncate">{url}</span>
            <CopyButton text={url} className="ml-auto shrink-0" />
          </div>
        </div>
        <div className="p-6 bg-surface-2/30 flex items-center justify-center border-t md:border-t-0 md:border-l border-border min-w-[240px]">
          <RiskGauge score={score} size="md" />
        </div>
      </Card>

      {/* Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "SSL Status", val: isPhishing ? "No HTTPS" : "Valid Certificate", icon: <LockIcon isSafe={!isPhishing} /> },
          { label: "Domain Age", val: isPhishing ? "3 days old" : "8 years old", icon: <CalendarIcon isSafe={!isPhishing} /> },
          { label: "Blacklist Hits", val: isPhishing ? "4 / 72 engines" : "0 / 72 engines", icon: <FlagIcon isSafe={!isPhishing} /> },
          { label: "Redirects", val: isPhishing ? "3 detected" : "0 detected", icon: <RouteIcon isSafe={!isPhishing} /> },
        ].map((item, i) => (
          <Card key={i} className="p-4 flex items-center gap-4 bg-[#0d0d1c]">
            {item.icon}
            <div>
              <div className="text-xs font-mono text-text-dim uppercase tracking-widest">{item.label}</div>
              <div className="text-sm font-body font-semibold text-text-bright">{item.val}</div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Analysis */}
        <Card className="col-span-1 lg:col-span-2 p-6 flex flex-col h-full">
          <div className="flex items-center gap-2 mb-4 text-accent">
            <Brain size={20} />
            <h3 className="font-display font-semibold">AI ANALYSIS</h3>
          </div>
          <div className="flex-1 bg-[#04040a] border border-border border-l-2 border-l-accent p-4 rounded font-mono text-sm">
            <TerminalText 
              text={isPhishing 
                ? "WARNING: Domain exhibits typosquatting characteristics targeting financial institutions. \n\n- Missing valid SSL certificate.\n- Domain registered less than 1 week ago.\n- IP address associated with known botnet activity.\n- Page source contains hidden iframe elements.\n\nRECOMMENDATION: Do not enter credentials. Block domain at network level." 
                : "ANALYSIS: URL appears legitimate.\n\n- Valid extended validation (EV) certificate present.\n- Domain has strong established reputation.\n- No malicious payload detected in DOM.\n- Safe Browsing lists report clean.\n\nVERDICT: Safe to visit."}
              speed={10}
            />
          </div>
        </Card>

        {/* Screenshot */}
        <Card className="col-span-1 p-6 flex flex-col h-full">
          <div className="flex items-center gap-2 mb-4 text-text-bright">
            <Info size={20} className="text-accent-blue" />
            <h3 className="font-display font-semibold">SITE PREVIEW</h3>
          </div>
          <div className="flex-1 bg-surface-2 border border-border rounded flex items-center justify-center overflow-hidden relative min-h-[200px]">
             {isPhishing ? (
               <div className="absolute inset-0 bg-danger/10 flex flex-col items-center justify-center text-danger font-mono text-sm p-4 text-center">
                 <ShieldAlert size={32} className="mb-2" />
                 Preview blocked for safety
               </div>
             ) : (
               <div className="text-text-dim font-mono text-sm">Screenshot unavailable</div>
             )}
          </div>
        </Card>
      </div>

      {/* VirusTotal Collapsible */}
      <Card className="overflow-hidden">
        <button 
          onClick={() => setVtExpanded(!vtExpanded)}
          className="w-full p-4 flex items-center justify-between hover:bg-surface-2 transition-colors border-b border-border"
        >
          <div className="flex items-center gap-3">
            <ShieldCheck size={20} className="text-text-dim" />
            <h3 className="font-display font-semibold text-text-bright">ENGINE RESULTS</h3>
            <span className="font-mono text-xs text-text-dim ml-2">(72 checked)</span>
          </div>
          {vtExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        
        {vtExpanded && (
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-left border-collapse font-mono text-sm">
              <tbody>
                {["Google Safe Browsing", "Kaspersky", "BitDefender", "Sophos", "Avast"].map((engine, i) => (
                  <tr key={i} className={cn("border-b border-border last:border-b-0", isPhishing && i < 2 ? "bg-danger/5" : "bg-surface-1")}>
                    <td className="px-6 py-3 text-text-bright">{engine}</td>
                    <td className="px-6 py-3">
                      {isPhishing && i < 2 
                        ? <span className="text-danger">MALICIOUS</span>
                        : <span className="text-accent">CLEAN</span>
                      }
                    </td>
                    <td className="px-6 py-3 text-text-dim hidden sm:table-cell">v{Math.floor(Math.random() * 10)}.0</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p-3 text-center bg-surface-2 border-t border-border">
              <button className="text-xs font-mono text-accent hover:underline">Show all 72 engines</button>
            </div>
          </div>
        )}
      </Card>

      {/* Actions */}
      <div className="flex flex-wrap gap-4 pt-4 border-t border-border">
        <Button onClick={onReset} className="flex items-center gap-2">
          <RefreshCw size={16} /> Scan Another URL
        </Button>
        <Button variant="outline" className="flex items-center gap-2">
          <Copy size={16} /> Copy Report
        </Button>
        <Button variant="ghost" className="flex items-center gap-2 ml-auto">
          <Share2 size={16} /> Share
        </Button>
      </div>

    </motion.div>
  );
}

// Micro icons for details
const LockIcon = ({ isSafe }: { isSafe: boolean }) => (
  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0", isSafe ? "bg-accent/10 text-accent" : "bg-danger/10 text-danger")}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
  </div>
);
const CalendarIcon = ({ isSafe }: { isSafe: boolean }) => (
  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0", isSafe ? "bg-accent/10 text-accent" : "bg-danger/10 text-danger")}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
  </div>
);
const FlagIcon = ({ isSafe }: { isSafe: boolean }) => (
  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0", isSafe ? "bg-accent/10 text-accent" : "bg-danger/10 text-danger")}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg>
  </div>
);
const RouteIcon = ({ isSafe }: { isSafe: boolean }) => (
  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0", isSafe ? "bg-accent/10 text-accent" : "bg-danger/10 text-danger")}>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
  </div>
);
