"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { PhishingInput } from "@/components/tools/phishing/PhishingInput";
import { PhishingResult } from "@/components/tools/phishing/PhishingResult";
import { RadarLoader } from "@/components/ui/RadarLoader";
import { Badge } from "@/components/ui/Badge";

export default function PhishingDetectorPage() {
  const [scanState, setScanState] = useState<"idle" | "scanning" | "done">("idle");
  const [scannedUrl, setScannedUrl] = useState("");

  const handleScan = (url: string) => {
    setScannedUrl(url);
    setScanState("scanning");
    
    // Simulate network request and processing
    setTimeout(() => {
      setScanState("done");
    }, 2500);
  };

  const handleReset = () => {
    setScanState("idle");
    setScannedUrl("");
  };

  return (
    <AppShell>
      <PageHeader 
        title="Phishing Detector" 
        subtitle="Detect malicious URLs in real-time using AI and 4 threat databases."
        actions={<Badge variant="safe">FREE TOOL</Badge>}
      />
      
      <div className="max-w-4xl mx-auto">
        {scanState === "idle" && (
          <PhishingInput onScan={handleScan} isScanning={false} />
        )}

        {scanState === "scanning" && (
          <div className="py-24 flex justify-center">
            <RadarLoader text="ANALYZING DOMAIN..." />
          </div>
        )}

        {scanState === "done" && (
          <PhishingResult url={scannedUrl} onReset={handleReset} />
        )}
      </div>
    </AppShell>
  );
}
