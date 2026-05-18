"use client";

import { motion } from "framer-motion";
import { MapPin, Globe, Activity, ShieldAlert, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { TerminalText } from "@/components/ui/TerminalText";
import { cn } from "@/lib/utils";

interface IpResultProps {
  ip: string;
}

export function IpResult({ ip }: IpResultProps) {
  const isMalicious = ip.startsWith("192") || ip.startsWith("10.");
  
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-border pb-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded bg-surface-2 border border-border flex items-center justify-center text-4xl">
              🇮🇳
            </div>
            <div>
              <h2 className="font-display font-bold text-3xl text-text-bright tracking-wider">{ip}</h2>
              <div className="flex items-center gap-2 text-text-dim font-mono text-sm mt-1">
                <MapPin size={14} /> Mumbai, Maharashtra, India
              </div>
            </div>
          </div>
          <Badge variant={isMalicious ? "dangerous" : "safe"} size="lg" className="text-lg px-4 py-2">
            {isMalicious ? "MALICIOUS IP" : "CLEAN IP"}
          </Badge>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-8">
          <div>
            <div className="text-xs font-mono text-text-dim uppercase tracking-widest mb-1">ISP</div>
            <div className="font-body text-sm text-text-bright">Reliance Jio</div>
          </div>
          <div>
            <div className="text-xs font-mono text-text-dim uppercase tracking-widest mb-1">ASN</div>
            <div className="font-body text-sm text-text-bright">AS55836</div>
          </div>
          <div className="col-span-2 md:col-span-1">
            <div className="text-xs font-mono text-text-dim uppercase tracking-widest mb-1">Organization</div>
            <div className="font-body text-sm text-text-bright">Reliance Corporate IT Park</div>
          </div>
          <div>
            <div className="text-xs font-mono text-text-dim uppercase tracking-widest mb-1">Timezone</div>
            <div className="font-body text-sm text-text-bright">Asia/Kolkata</div>
          </div>
          <div>
            <div className="text-xs font-mono text-text-dim uppercase tracking-widest mb-1">Lat / Long</div>
            <div className="font-body text-sm text-text-bright">19.0760, 72.8777</div>
          </div>
        </div>

        <h3 className="font-mono text-xs text-text-dim uppercase tracking-widest mb-3">Threat Indicators</h3>
        <div className="flex flex-wrap gap-3 mb-8">
          <Badge variant={isMalicious ? "dangerous" : "safe"}>VPN: {isMalicious ? "DETECTED" : "NOT DETECTED"}</Badge>
          <Badge variant="safe">TOR: NOT DETECTED</Badge>
          <Badge variant="unknown">PROXY: UNKNOWN</Badge>
          <Badge variant={isMalicious ? "dangerous" : "safe"}>DATACENTER: {isMalicious ? "YES" : "NO"}</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface-2/50 rounded-lg p-5 border border-border">
            <div className="flex justify-between items-end mb-2">
              <h3 className="font-display font-semibold text-text-bright flex items-center gap-2">
                <Activity size={18} className="text-warn" /> Abuse Score
              </h3>
              <span className="font-mono text-lg font-bold text-warn">{isMalicious ? 88 : 0}/100</span>
            </div>
            <Progress value={isMalicious ? 88 : 0} color={isMalicious ? "bg-danger" : "bg-accent"} height="md" className="mb-4" />
            <div className="text-sm font-mono text-text-dim">
              {isMalicious ? "142 abuse reports in last 90 days" : "0 abuse reports in last 90 days"}
            </div>
          </div>
          
          <div className="bg-surface-2/50 rounded-lg p-5 border border-border">
             <h3 className="font-display font-semibold text-text-bright flex items-center gap-2 mb-3">
                <ShieldAlert size={18} className="text-danger" /> Abuse Categories
              </h3>
              {isMalicious ? (
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs font-mono text-danger border border-danger/30 bg-danger/10 px-2 py-1 rounded">Brute Force</span>
                  <span className="text-xs font-mono text-danger border border-danger/30 bg-danger/10 px-2 py-1 rounded">Port Scanner</span>
                  <span className="text-xs font-mono text-danger border border-danger/30 bg-danger/10 px-2 py-1 rounded">DDoS</span>
                </div>
              ) : (
                <div className="text-sm font-mono text-accent">No abuse categories associated with this IP.</div>
              )}
          </div>
        </div>
      </Card>

      <Card className="p-6">
         <h3 className="font-display font-semibold text-accent flex items-center gap-2 mb-4">
            <Globe size={18} /> INTELLIGENCE SUMMARY
          </h3>
          <div className="bg-[#04040a] p-4 rounded border border-border font-mono text-sm leading-relaxed text-text-bright border-l-2 border-l-accent">
            <TerminalText 
              text={isMalicious 
                ? "WARNING: This IP address belongs to a known datacenter range and is frequently used as a VPN/Proxy exit node. It has been flagged by multiple threat intelligence feeds for SSH brute-force attacks and port scanning activities within the last 48 hours. Recommend blocking inbound traffic from this source." 
                : "ANALYSIS: This IP address appears to be a standard residential/mobile connection. No significant malicious activity has been recorded in our threat databases. Geolocation data aligns with the registered ASN. Traffic from this IP is likely legitimate."}
            />
          </div>
      </Card>
    </motion.div>
  );
}
