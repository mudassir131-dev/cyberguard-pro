"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { PasswordInput } from "@/components/tools/password/PasswordInput";
import { PasswordResult } from "@/components/tools/password/PasswordResult";
import { Badge } from "@/components/ui/Badge";

export default function PasswordCheckerPage() {
  const [password, setPassword] = useState("");

  return (
    <AppShell>
      <PageHeader 
        title="Password Checker" 
        subtitle="Real-time entropy analysis, pattern detection, and known breach checks. All analysis is done locally in your browser."
        actions={<Badge variant="safe">FREE TOOL</Badge>}
      />
      
      <div className="max-w-4xl mx-auto space-y-6">
        <PasswordInput onPasswordChange={setPassword} />
        
        <div className="min-h-[400px]">
          <PasswordResult password={password} />
        </div>
      </div>
    </AppShell>
  );
}
