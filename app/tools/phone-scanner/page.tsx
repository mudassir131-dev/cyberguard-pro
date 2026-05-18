"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { PhoneInput } from "@/components/tools/phone/PhoneInput";
import { PhoneResult } from "@/components/tools/phone/PhoneResult";
import { PhoneReportForm } from "@/components/tools/phone/PhoneReportForm";
import { RadarLoader } from "@/components/ui/RadarLoader";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { mockMostReported } from "@/lib/utils";

export default function PhoneScannerPage() {
  const [scanState, setScanState] = useState<"idle" | "scanning" | "done">("idle");
  const [scannedPhone, setScannedPhone] = useState("");
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const handleScan = (phone: string) => {
    if (phone === "REPORT_MODE") {
      setReportModalOpen(true);
      return;
    }
    
    setScannedPhone(phone);
    setScanState("scanning");
    
    setTimeout(() => {
      setScanState("done");
    }, 2500);
  };

  return (
    <AppShell>
      <PageHeader 
        title="Phone Scanner" 
        subtitle="Identify spam callers, validate numbers, and check carrier details."
        actions={<Badge variant="safe">FREE TOOL</Badge>}
      />
      
      <div className="max-w-4xl mx-auto space-y-8">
        {scanState === "idle" && (
          <PhoneInput onScan={handleScan} isScanning={false} />
        )}

        {scanState === "scanning" && (
          <div className="py-24 flex justify-center">
            <RadarLoader text="LOCATING NUMBER..." />
          </div>
        )}

        {scanState === "done" && (
          <PhoneResult phone={scannedPhone} onReport={() => setReportModalOpen(true)} />
        )}

        {scanState === "idle" && (
          <Card className="overflow-hidden">
            <div className="p-5 border-b border-border">
              <h2 className="font-display font-semibold text-lg text-text-bright uppercase">Most Reported This Week</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-surface-2/50 text-xs font-mono text-text-dim uppercase tracking-widest">
                    <th className="px-5 py-3 font-medium">Rank</th>
                    <th className="px-5 py-3 font-medium">Number</th>
                    <th className="px-5 py-3 font-medium">Type</th>
                    <th className="px-5 py-3 font-medium text-right">Reports</th>
                  </tr>
                </thead>
                <tbody>
                  {mockMostReported.map((item) => (
                    <tr key={item.rank} className="border-b border-border hover:bg-[#ffffff06] transition-colors">
                      <td className="px-5 py-4 font-mono text-sm text-warn">#{item.rank}</td>
                      <td className="px-5 py-4 font-mono text-sm text-text-bright">{item.number}</td>
                      <td className="px-5 py-4 text-sm font-body">{item.type}</td>
                      <td className="px-5 py-4 font-mono text-sm text-right text-text-dim">{item.reports}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>

      <PhoneReportForm 
        open={reportModalOpen} 
        onClose={() => setReportModalOpen(false)} 
        phone={scanState === "done" ? scannedPhone : undefined}
      />
    </AppShell>
  );
}
