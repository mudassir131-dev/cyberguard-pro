"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { EmailInput } from "@/components/tools/email/EmailInput";
import { EmailResult } from "@/components/tools/email/EmailResult";
import { RadarLoader } from "@/components/ui/RadarLoader";
import { Badge } from "@/components/ui/Badge";

export default function EmailAnalyzerPage() {
  const [scanState, setScanState] = useState<"idle" | "scanning" | "done">("idle");
  const [scannedData, setScannedData] = useState("");
  const [scanType, setScanType] = useState<"address" | "headers">("address");

  const handleScan = (data: string, type: "address" | "headers") => {
    setScannedData(data);
    setScanType(type);
    setScanState("scanning");
    
    setTimeout(() => {
      setScanState("done");
    }, 2500);
  };

  return (
    <AppShell>
      <PageHeader 
        title="Email Analyzer" 
        subtitle="Validate email addresses and perform deep analysis on email headers to detect spoofing."
        actions={<Badge variant="safe">FREE TOOL</Badge>}
      />
      
      <div className="max-w-4xl mx-auto">
        {scanState === "idle" && (
          <EmailInput onScan={handleScan} isScanning={false} />
        )}

        {scanState === "scanning" && (
          <div className="py-24 flex justify-center">
            <RadarLoader text="ANALYZING EMAIL DATA..." />
          </div>
        )}

        {scanState === "done" && (
          <div className="space-y-6">
            <EmailResult data={scannedData} type={scanType} />
            <div className="flex justify-center">
              <button 
                onClick={() => setScanState("idle")}
                className="text-sm font-mono text-text-dim hover:text-accent transition-colors underline"
              >
                ← Scan another email
              </button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
