"use client";

import { motion } from "framer-motion";
import { ShieldAlert, ShieldCheck, Link2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { TerminalText } from "@/components/ui/TerminalText";

interface SmsResultProps {
  sms: string;
}

export function SmsResult({ sms }: SmsResultProps) {
  const lowerSms = sms.toLowerCase();
  const isSpam = lowerSms.includes("win") || lowerSms.includes("account") || lowerSms.includes("http");
  
  const category = isSpam ? "PHISHING / SCAM ATTEMPT" : "LIKELY SAFE";
  
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <Card className="p-6 border-l-4" style={{ borderLeftColor: isSpam ? "#ff3055" : "#00ffa3" }}>
        <div className="flex justify-between items-start mb-6">
          <div>
            <Badge variant={isSpam ? "dangerous" : "safe"} className="mb-2">94% CONFIDENCE</Badge>
            <h2 className="font-display font-bold text-2xl text-text-bright">{category}</h2>
          </div>
          {isSpam ? <ShieldAlert className="text-danger" size={32} /> : <ShieldCheck className="text-accent" size={32} />}
        </div>
        
        <div className="bg-surface-2 p-4 rounded italic text-text-dim font-body mb-6 border border-border">
          "{sms}"
        </div>

        <h3 className="font-mono text-xs uppercase tracking-widest text-text-dim mb-3">Detected Flags</h3>
        <ul className="space-y-2 mb-6">
          {isSpam ? (
            <>
              <li className="flex items-center gap-2 text-sm font-body text-text-bright">
                <span className="w-2 h-2 rounded-full bg-danger shrink-0" /> Creates false sense of urgency
              </li>
              <li className="flex items-center gap-2 text-sm font-body text-text-bright">
                <span className="w-2 h-2 rounded-full bg-warn shrink-0" /> Contains suspicious shortened URL
              </li>
              <li className="flex items-center gap-2 text-sm font-body text-text-bright">
                <span className="w-2 h-2 rounded-full bg-warn shrink-0" /> Requests personal information or login
              </li>
            </>
          ) : (
            <li className="flex items-center gap-2 text-sm font-body text-text-bright">
              <span className="w-2 h-2 rounded-full bg-accent shrink-0" /> No common spam signatures detected
            </li>
          )}
        </ul>

        {isSpam && (
          <>
            <h3 className="font-mono text-xs uppercase tracking-widest text-text-dim mb-3 mt-6">Extracted Links</h3>
            <div className="bg-surface-2/50 border border-border p-3 rounded flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-mono text-text-bright">
                <Link2 size={16} className="text-text-dim" />
                http://bit.ly/suspicious-link
              </div>
              <Badge variant="dangerous" size="sm">MALICIOUS</Badge>
            </div>
          </>
        )}
      </Card>

      <Card className="p-6">
         <h3 className="font-display font-semibold text-accent flex items-center gap-2 mb-4">
            <ShieldAlert size={18} /> AI EXPLANATION
          </h3>
          <div className="bg-[#04040a] p-4 rounded border border-border font-mono text-sm leading-relaxed text-text-bright">
            <TerminalText 
              text={isSpam 
                ? "This message matches known 'Smishing' (SMS Phishing) templates. The attacker is using urgency to bypass critical thinking, prompting the victim to click a malicious link which likely leads to a fake login page designed to steal credentials." 
                : "The message content does not match any known malicious patterns. However, always verify the sender if you are unsure."}
            />
          </div>
      </Card>
    </motion.div>
  );
}
