"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { IpInput } from "@/components/tools/ip/IpInput";
import { IpResult } from "@/components/tools/ip/IpResult";
import { RadarLoader } from "@/components/ui/RadarLoader";
import { Badge } from "@/components/ui/Badge";

export default function IpScannerPage() {
  const [scanState, setScanState] = useState<"idle" | "scanning" | "done">("idle");
  const [scannedIp, setScannedIp] = useState("");

  const handleScan = (ip: string) => {
    setScannedIp(ip);
    setScanState("scanning");
    
    setTimeout(() => {
      setScanState("done");
    }, 2000);
  };

  return (
    <AppShell>
      <PageHeader 
        title="IP Scanner" 
        subtitle="Reputation check, geolocation, and VPN/Proxy/Tor exit node detection."
        actions={<Badge variant="safe">FREE TOOL</Badge>}
      />
      
      <div className="max-w-4xl mx-auto">
        {scanState === "idle" && (
          <IpInput onScan={handleScan} isScanning={false} />
        )}

        {scanState === "scanning" && (
          <div className="py-24 flex justify-center">
            <RadarLoader text="QUERYING IP DATABASES..." />
          </div>
        )}

        {scanState === "done" && (
          <div className="space-y-6">
            <IpResult ip={scannedIp} />
            <div className="flex justify-center">
              <button 
                onClick={() => setScanState("idle")}
                className="text-sm font-mono text-text-dim hover:text-accent transition-colors underline"
              >
                ← Scan another IP
              </button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
