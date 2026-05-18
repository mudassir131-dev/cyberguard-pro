"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { HashInput } from "@/components/tools/hash/HashInput";
import { HashResult } from "@/components/tools/hash/HashResult";
import { RadarLoader } from "@/components/ui/RadarLoader";
import { Badge } from "@/components/ui/Badge";

export default function HashScannerPage() {
  const [scanState, setScanState] = useState<"idle" | "scanning" | "done">("idle");
  const [scannedHash, setScannedHash] = useState("");

  const handleScan = (hash: string) => {
    setScannedHash(hash);
    setScanState("scanning");
    
    setTimeout(() => {
      setScanState("done");
    }, 2500);
  };

  return (
    <AppShell>
      <PageHeader 
        title="Hash Scanner" 
        subtitle="Check files and hashes against 72 antivirus engines and threat intelligence feeds."
        actions={<Badge variant="safe">FREE TOOL</Badge>}
      />
      
      <div className="max-w-4xl mx-auto">
        {scanState === "idle" && (
          <HashInput onScan={handleScan} isScanning={false} />
        )}

        {scanState === "scanning" && (
          <div className="py-24 flex justify-center">
            <RadarLoader text="QUERYING 72 ENGINES..." />
          </div>
        )}

        {scanState === "done" && (
          <div className="space-y-6">
            <HashResult hash={scannedHash} />
            <div className="flex justify-center">
              <button 
                onClick={() => setScanState("idle")}
                className="text-sm font-mono text-text-dim hover:text-accent transition-colors underline"
              >
                ← Scan another hash
              </button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
