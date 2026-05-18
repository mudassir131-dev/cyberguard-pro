"use client";

import { motion } from "framer-motion";
import { Phone as PhoneIcon, Flag, Users, Activity, ShieldAlert } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { TerminalText } from "@/components/ui/TerminalText";
import { Button } from "@/components/ui/Button";

interface PhoneResultProps {
  phone: string;
  onReport: () => void;
}

export function PhoneResult({ phone, onReport }: PhoneResultProps) {
  const isSpam = phone.includes("800") || phone.includes("888");
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <Card className="p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 border-b border-border pb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-surface-2 border border-border flex items-center justify-center text-4xl">
              🇺🇸
            </div>
            <div>
              <h2 className="font-display font-bold text-3xl text-text-bright tracking-wider">{phone}</h2>
              <div className="text-text-dim font-mono text-sm mt-1">United States / +1</div>
            </div>
          </div>
          <Badge variant={isSpam ? "dangerous" : "safe"} size="lg" className="text-lg px-4 py-2">
            {isSpam ? "SPAM CALLER" : "LIKELY SAFE"}
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div>
            <div className="text-xs font-mono text-text-dim uppercase tracking-widest mb-1">Carrier</div>
            <div className="font-body text-text-bright">{isSpam ? "Bandwidth.com" : "Verizon Wireless"}</div>
          </div>
          <div>
            <div className="text-xs font-mono text-text-dim uppercase tracking-widest mb-1">Line Type</div>
            <div className="font-body text-text-bright">{isSpam ? "VoIP" : "Mobile"}</div>
          </div>
          <div>
            <div className="text-xs font-mono text-text-dim uppercase tracking-widest mb-1">Region</div>
            <div className="font-body text-text-bright">California (CA)</div>
          </div>
          <div>
            <div className="text-xs font-mono text-text-dim uppercase tracking-widest mb-1">City</div>
            <div className="font-body text-text-bright">Los Angeles</div>
          </div>
        </div>

        <div className="bg-surface-2/50 rounded-lg p-6 border border-border">
          <div className="flex justify-between items-end mb-2">
            <h3 className="font-display font-semibold text-text-bright flex items-center gap-2">
              <Activity size={18} className="text-warn" /> Spam Score
            </h3>
            <span className="font-mono text-lg font-bold text-warn">{isSpam ? 94 : 12}/100</span>
          </div>
          <Progress value={isSpam ? 94 : 12} color={isSpam ? "bg-danger" : "bg-accent"} height="lg" className="mb-4" />
          
          <div className="flex items-center gap-2 text-sm font-mono text-text-dim bg-[#04040a] p-3 rounded border border-border border-l-warn border-l-2">
            <Users size={16} />
            {isSpam ? "⚠ 147 users reported this number as spam in the last 30 days." : "No community reports for this number."}
          </div>
        </div>
      </Card>

      <Card className="p-6">
         <h3 className="font-display font-semibold text-accent flex items-center gap-2 mb-4">
            <ShieldAlert size={18} /> AI SUMMARY
          </h3>
          <div className="bg-[#04040a] p-4 rounded border border-border font-mono text-sm leading-relaxed text-text-bright">
            <TerminalText 
              text={isSpam 
                ? "This number is associated with a high volume of outbound calls and utilizes a VoIP provider commonly used for telemarketing. Community feedback indicates a pattern of 'Tech Support' scams originating from this line." 
                : "This number appears to be a standard mobile line with no significant negative reputation or spam activity detected."}
            />
          </div>
      </Card>

      <div className="flex justify-center pt-4">
        <Button variant="outline" onClick={onReport} className="flex items-center gap-2 border-warn text-warn hover:bg-warn/10">
          <Flag size={16} /> Report this number
        </Button>
      </div>
    </motion.div>
  );
}
