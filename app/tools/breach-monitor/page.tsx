"use client";

import { useState, useEffect, Suspense } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { BreachInput } from "@/components/tools/breach/BreachInput";
import { BreachResult } from "@/components/tools/breach/BreachResult";
import { RadarLoader } from "@/components/ui/RadarLoader";
import { Badge } from "@/components/ui/Badge";
import { useSearchParams } from "next/navigation";

function BreachContent() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") || "";
  
  const [scanState, setScanState] = useState<"idle" | "scanning" | "done">("idle");
  const [scannedEmail, setScannedEmail] = useState("");

  useEffect(() => {
    if (initialEmail && scanState === "idle") {
      handleScan(initialEmail);
    }
  }, [initialEmail]);

  const handleScan = (email: string) => {
    setScannedEmail(email);
    setScanState("scanning");
    
    setTimeout(() => {
      setScanState("done");
    }, 2500);
  };

  return (
    <>
      <div className="max-w-4xl mx-auto">
        {scanState === "idle" && (
          <BreachInput onScan={handleScan} isScanning={false} initialEmail={initialEmail} />
        )}

        {scanState === "scanning" && (
          <div className="py-24 flex justify-center">
            <RadarLoader text="SEARCHING BREACH DATABASES..." />
          </div>
        )}

        {scanState === "done" && (
          <div className="space-y-6">
            <BreachResult email={scannedEmail} />
            <div className="flex justify-center">
              <button 
                onClick={() => setScanState("idle")}
                className="text-sm font-mono text-text-dim hover:text-accent transition-colors underline"
              >
                ← Check another email
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default function BreachMonitorPage() {
  return (
    <AppShell>
      <PageHeader 
        title="Breach Monitor" 
        subtitle="Check if your email address has been compromised in any known data breaches."
        actions={<Badge variant="safe">FREE TOOL</Badge>}
      />
      <Suspense fallback={<div className="py-24 flex justify-center"><RadarLoader text="LOADING..." /></div>}>
        <BreachContent />
      </Suspense>
    </AppShell>
  );
}
