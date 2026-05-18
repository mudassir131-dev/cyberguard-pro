"use client";

import { motion } from "framer-motion";
import { Mail, CheckCircle2, XCircle, AlertTriangle, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { RiskGauge } from "@/components/ui/RiskGauge";
import { TerminalText } from "@/components/ui/TerminalText";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface EmailResultProps {
  data: string;
  type: "address" | "headers";
}

export function EmailResult({ data, type }: EmailResultProps) {
  
  if (type === "address") {
    // Mock result for address
    const isDisposable = data.includes("temp") || data.includes("10min");
    const isBreached = data.includes("admin") || data.includes("test");
    
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <Card className="p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded bg-surface-2 flex items-center justify-center">
                <Mail className="text-accent-blue" />
              </div>
              <h2 className="font-display font-bold text-2xl text-text-bright">{data}</h2>
            </div>
            <div className="flex gap-2">
              {isDisposable ? <Badge variant="suspicious">DISPOSABLE</Badge> : <Badge variant="safe">VALID</Badge>}
              {isBreached && <Badge variant="dangerous">BREACHED</Badge>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Format Valid", val: "Yes", pass: true },
              { label: "MX Records", val: "Found", pass: true },
              { label: "Disposable", val: isDisposable ? "Yes" : "No", pass: !isDisposable },
              { label: "HIBP Breaches", val: isBreached ? "4 Found" : "0 Found", pass: !isBreached },
            ].map((item, i) => (
              <div key={i} className="bg-surface-2/50 p-4 rounded border border-border">
                <div className="text-xs font-mono text-text-dim uppercase tracking-widest mb-1">{item.label}</div>
                <div className={cn("font-mono font-bold flex items-center gap-2", item.pass ? "text-accent" : "text-danger")}>
                  {item.pass ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                  {item.val}
                </div>
              </div>
            ))}
          </div>

          {isBreached && (
            <div className="bg-danger/10 border border-danger/30 rounded p-4 flex items-start gap-3">
              <AlertTriangle className="text-danger shrink-0 mt-0.5" size={20} />
              <div>
                <h4 className="font-display font-bold text-danger text-sm mb-1">DATA BREACH DETECTED</h4>
                <p className="text-sm font-body text-text-bright mb-3">This email appeared in 4 known data breaches. We recommend checking the details and changing passwords.</p>
                <Link href={`/tools/breach-monitor?email=${encodeURIComponent(data)}`} className="text-xs font-mono text-danger underline hover:text-white transition-colors">
                  View breach details →
                </Link>
              </div>
            </div>
          )}
        </Card>
      </motion.div>
    );
  }

  // Mock result for headers
  const isSuspicious = data.toLowerCase().includes("urgent") || data.toLowerCase().includes("account");
  const score = isSuspicious ? 85 : 15;
  const verdict = isSuspicious ? "SUSPICIOUS / PHISHING" : "CLEAN";

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <Card className="flex flex-col md:flex-row overflow-hidden">
        <div className="flex-1 p-6 border-b md:border-b-0 md:border-r border-border">
          <div className="flex items-center gap-3 mb-2">
            {isSuspicious ? <ShieldAlertIcon className="text-danger" size={28} /> : <ShieldCheck className="text-accent" size={28} />}
            <h2 className={cn("font-display font-bold text-2xl tracking-wide", isSuspicious ? "text-danger" : "text-accent")}>
              {verdict}
            </h2>
          </div>
          <div className="mt-6 space-y-3">
            <div className="flex gap-4">
              <span className="w-20 text-xs font-mono text-text-dim uppercase">From:</span>
              <span className="font-mono text-sm text-text-bright truncate">{isSuspicious ? "support@paypal-security.com" : "newsletter@github.com"}</span>
            </div>
            <div className="flex gap-4">
              <span className="w-20 text-xs font-mono text-text-dim uppercase">To:</span>
              <span className="font-mono text-sm text-text-bright truncate">you@example.com</span>
            </div>
            <div className="flex gap-4">
              <span className="w-20 text-xs font-mono text-text-dim uppercase">Reply-To:</span>
              <span className={cn("font-mono text-sm truncate", isSuspicious ? "text-danger" : "text-text-bright")}>
                {isSuspicious ? "scammer99@gmail.com" : "newsletter@github.com"}
              </span>
            </div>
          </div>
        </div>
        <div className="p-6 bg-surface-2/30 flex items-center justify-center min-w-[240px]">
          <RiskGauge score={score} size="md" />
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-display font-semibold text-text-bright mb-4">Authentication Headers</h3>
          <table className="w-full text-left text-sm font-mono border-collapse">
            <tbody>
              <tr className="border-b border-border">
                <td className="py-3 text-text-dim">SPF</td>
                <td className="py-3 text-right">{isSuspicious ? <span className="text-danger">FAIL</span> : <span className="text-accent">PASS</span>}</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-3 text-text-dim">DKIM</td>
                <td className="py-3 text-right">{isSuspicious ? <span className="text-warn">NEUTRAL</span> : <span className="text-accent">PASS</span>}</td>
              </tr>
              <tr className="">
                <td className="py-3 text-text-dim">DMARC</td>
                <td className="py-3 text-right">{isSuspicious ? <span className="text-danger">FAIL</span> : <span className="text-accent">PASS</span>}</td>
              </tr>
            </tbody>
          </table>
        </Card>

        <Card className="p-6">
          <h3 className="font-display font-semibold text-text-bright mb-4">AI Analysis Flags</h3>
          <ul className="space-y-3">
            {isSuspicious ? (
              <>
                <li className="flex items-start gap-2 text-sm text-text-bright">
                  <span className="w-2 h-2 rounded-full bg-danger mt-1.5 shrink-0" />
                  Mismatched Reply-To address detected (differs from From domain).
                </li>
                <li className="flex items-start gap-2 text-sm text-text-bright">
                  <span className="w-2 h-2 rounded-full bg-danger mt-1.5 shrink-0" />
                  Sender domain failed SPF authentication checks.
                </li>
                <li className="flex items-start gap-2 text-sm text-text-bright">
                  <span className="w-2 h-2 rounded-full bg-warn mt-1.5 shrink-0" />
                  Subject line uses urgency/threat language ("Account Suspended").
                </li>
              </>
            ) : (
              <>
                <li className="flex items-start gap-2 text-sm text-text-bright">
                  <span className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0" />
                  All authentication headers (SPF, DKIM, DMARC) pass.
                </li>
                <li className="flex items-start gap-2 text-sm text-text-bright">
                  <span className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0" />
                  Sender domain reputation is highly positive.
                </li>
              </>
            )}
          </ul>
        </Card>
      </div>
      
      {isSuspicious && (
        <Card className="p-6 border-danger/30">
           <h3 className="font-display font-semibold text-danger flex items-center gap-2 mb-4">
              <ShieldAlertIcon size={18} /> DETAILED AI EXPLANATION
            </h3>
            <div className="bg-[#04040a] p-4 rounded border border-danger/20 font-mono text-sm leading-relaxed text-text-bright">
              <TerminalText 
                text="This email exhibits strong indicators of a credential harvesting phishing attack. The sender is attempting to impersonate 'PayPal Support' but the actual sending server (via SPF) is unrelated. Furthermore, the 'Reply-To' header directs responses to a free webmail account, a common tactic to bypass filters while capturing replies. Do not interact with any links or attachments."
              />
            </div>
        </Card>
      )}
    </motion.div>
  );
}

// Temporary icon component since ShieldAlert was conflicting in imports
const ShieldAlertIcon = ({ className, size }: { className?: string; size?: number }) => (
  <AlertTriangle className={className} size={size} />
);
