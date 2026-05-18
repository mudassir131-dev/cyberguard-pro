"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { SmsInput } from "@/components/tools/sms/SmsInput";
import { SmsResult } from "@/components/tools/sms/SmsResult";
import { ScamPatterns } from "@/components/tools/sms/ScamPatterns";
import { RadarLoader } from "@/components/ui/RadarLoader";
import { Badge } from "@/components/ui/Badge";

export default function SmsCheckerPage() {
  const [scanState, setScanState] = useState<"idle" | "scanning" | "done">("idle");
  const [scannedSms, setScannedSms] = useState("");

  const handleScan = (sms: string) => {
    setScannedSms(sms);
    setScanState("scanning");
    
    setTimeout(() => {
      setScanState("done");
    }, 2000);
  };

  return (
    <AppShell>
      <PageHeader 
        title="SMS Checker" 
        subtitle="AI-powered analysis of SMS messages to detect phishing, smishing, and scams."
        actions={<Badge variant="safe">FREE TOOL</Badge>}
      />
      
      <div className="max-w-4xl mx-auto">
        {scanState === "idle" && (
          <SmsInput onScan={handleScan} isScanning={false} />
        )}

        {scanState === "scanning" && (
          <div className="py-24 flex justify-center">
            <RadarLoader text="ANALYZING MESSAGE PATTERNS..." />
          </div>
        )}

        {scanState === "done" && (
          <div className="space-y-6">
            <SmsResult sms={scannedSms} />
            <div className="flex justify-center">
              <button 
                onClick={() => setScanState("idle")}
                className="text-sm font-mono text-text-dim hover:text-accent transition-colors underline"
              >
                ← Check another message
              </button>
            </div>
          </div>
        )}
        
        {scanState === "idle" && (
          <ScamPatterns />
        )}
      </div>
    </AppShell>
  );
}
