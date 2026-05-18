"use client";

import { Link2, Phone, Mail, Globe, FileSearch, MessageSquare } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { mockRecentScans as scans } from "@/lib/utils";

export function RecentScansTable() {
  const getIcon = (type: string) => {
    switch(type) {
      case "URL": return <Link2 size={16} className="text-accent-blue" />;
      case "PHONE": return <Phone size={16} className="text-warn" />;
      case "EMAIL": return <Mail size={16} className="text-[#a3ff00]" />;
      case "IP": return <Globe size={16} className="text-purple-400" />;
      case "FILE": return <FileSearch size={16} className="text-accent" />;
      case "SMS": return <MessageSquare size={16} className="text-pink-400" />;
      default: return <Link2 size={16} />;
    }
  };

  const getBadgeVariant = (verdict: string) => {
    if (verdict === "SAFE") return "safe";
    if (verdict === "SUSPICIOUS") return "suspicious";
    if (verdict === "DANGEROUS" || verdict === "PHISHING" || verdict === "SPAM") return "dangerous";
    return "unknown";
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <div className="p-5 border-b border-border">
        <h2 className="font-display font-semibold text-lg text-text-bright">RECENT SCANS</h2>
      </div>
      
      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-surface-2/50 text-xs font-mono text-text-dim uppercase tracking-widest">
              <th className="px-5 py-3 font-medium">Type</th>
              <th className="px-5 py-3 font-medium">Input</th>
              <th className="px-5 py-3 font-medium">Verdict</th>
              <th className="px-5 py-3 font-medium text-right">Risk</th>
              <th className="px-5 py-3 font-medium text-right">Time</th>
            </tr>
          </thead>
          <tbody>
            {scans.map((scan) => (
              <tr 
                key={scan.id} 
                className="border-b border-border hover:bg-[#ffffff06] transition-colors cursor-pointer"
              >
                <td className="px-5 py-4">
                  <div className="w-8 h-8 rounded bg-surface-2 flex items-center justify-center">
                    {getIcon(scan.type)}
                  </div>
                </td>
                <td className="px-5 py-4 font-mono text-sm text-text-bright max-w-[200px] truncate">
                  {scan.input}
                </td>
                <td className="px-5 py-4">
                  <Badge variant={getBadgeVariant(scan.verdict)}>{scan.verdict}</Badge>
                </td>
                <td className="px-5 py-4 font-mono text-sm text-right">
                  <span className={scan.risk > 70 ? "text-danger" : scan.risk > 30 ? "text-warn" : "text-accent"}>
                    {scan.risk}
                  </span>
                </td>
                <td className="px-5 py-4 font-mono text-xs text-text-dim text-right whitespace-nowrap">
                  {scan.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="p-4 border-t border-border flex justify-between items-center bg-surface-2/30">
        <span className="text-xs font-mono text-text-dim">Showing 1-7 of 42</span>
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-surface-1 border border-border rounded text-xs font-mono text-text-dim hover:text-text-bright disabled:opacity-50">PREV</button>
          <button className="px-3 py-1 bg-surface-1 border border-border rounded text-xs font-mono text-text-dim hover:text-text-bright">NEXT</button>
        </div>
      </div>
    </Card>
  );
}
