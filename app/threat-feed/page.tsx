"use client";

import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Activity, Search } from "lucide-react";
import { Input } from "@/components/ui/Input";

const mockFeed = [
  { id: 1, type: "MALWARE", indicator: "f2c41804c...3e19", desc: "LockBit Ransomware Payload", severity: "CRITICAL", time: "2 mins ago" },
  { id: 2, type: "PHISHING", indicator: "secure-paypal-login.net", desc: "Credential Harvester targeting financial", severity: "HIGH", time: "14 mins ago" },
  { id: 3, type: "IP", indicator: "185.12.3.99", desc: "Known SSH Brute Force Origin", severity: "MEDIUM", time: "32 mins ago" },
  { id: 4, type: "SCAM", indicator: "+1 (888) 555-0199", desc: "Tech Support Scam Call Center", severity: "HIGH", time: "1 hr ago" },
  { id: 5, type: "PHISHING", indicator: "admin@netflix-support.com", desc: "Subscription renewal lure", severity: "MEDIUM", time: "2 hrs ago" },
  { id: 6, type: "MALWARE", indicator: "update_flash_player.exe", desc: "Adware Dropper", severity: "LOW", time: "4 hrs ago" },
  { id: 7, type: "IP", indicator: "45.144.225.1", desc: "Mirai Botnet C2 Node", severity: "CRITICAL", time: "5 hrs ago" },
];

export default function ThreatFeedPage() {
  const getBadgeVariant = (severity: string) => {
    switch(severity) {
      case "CRITICAL": return "dangerous";
      case "HIGH": return "dangerous";
      case "MEDIUM": return "suspicious";
      default: return "safe";
    }
  };

  return (
    <AppShell>
      <PageHeader 
        title="Global Threat Feed" 
        subtitle="Live stream of verified indicators of compromise (IoCs) from the community."
        actions={
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-mono text-accent uppercase tracking-widest">Live Updates</span>
          </div>
        }
      />
      
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex gap-4 items-center">
          <div className="flex-1">
            <Input 
              placeholder="Search indicators, types, or descriptions..." 
              prefixNode={<Search size={18} />}
            />
          </div>
          <select className="bg-surface-1 border border-border text-text-bright px-3 py-2.5 text-sm outline-none transition-all duration-150 rounded font-mono focus:border-accent w-48">
            <option value="all">All Types</option>
            <option value="phishing">Phishing</option>
            <option value="malware">Malware</option>
            <option value="ip">IP Addresses</option>
          </select>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-surface-2/50 text-xs font-mono text-text-dim uppercase tracking-widest">
                  <th className="px-5 py-4 font-medium">Type</th>
                  <th className="px-5 py-4 font-medium">Indicator</th>
                  <th className="px-5 py-4 font-medium">Description</th>
                  <th className="px-5 py-4 font-medium">Severity</th>
                  <th className="px-5 py-4 font-medium text-right">Added</th>
                </tr>
              </thead>
              <tbody>
                {mockFeed.map((item) => (
                  <tr key={item.id} className="border-b border-border hover:bg-[#ffffff06] transition-colors group cursor-pointer">
                    <td className="px-5 py-4 font-mono text-sm text-text-dim">{item.type}</td>
                    <td className="px-5 py-4 font-mono text-sm text-text-bright">
                      <div className="flex items-center gap-2">
                        {item.indicator}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm font-body text-text-body">{item.desc}</td>
                    <td className="px-5 py-4">
                      <Badge variant={getBadgeVariant(item.severity)} size="sm">{item.severity}</Badge>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-text-dim text-right whitespace-nowrap group-hover:text-accent transition-colors">
                      {item.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-border flex justify-center bg-surface-2/30">
             <button className="text-xs font-mono text-text-dim hover:text-text-bright transition-colors">
               Load More Indicators ↓
             </button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
