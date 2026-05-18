"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";
import { ShieldCheck, Flag } from "lucide-react";

export default function CommunityReportPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast("success", "Intelligence report submitted to the community database.");
    }, 1500);
  };

  return (
    <AppShell>
      <PageHeader 
        title="Community Report" 
        subtitle="Contribute to the global threat intelligence database. Report malicious indicators."
      />
      
      <div className="max-w-2xl mx-auto">
        {submitted ? (
          <Card className="p-12 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-accent/10 text-accent rounded-full flex items-center justify-center mb-6">
              <ShieldCheck size={40} />
            </div>
            <h2 className="font-display font-bold text-2xl text-text-bright mb-4">Report Submitted</h2>
            <p className="text-text-body font-body mb-8">
              Thank you for contributing to the community. Our automated systems will verify this intelligence and update the global threat feed shortly.
            </p>
            <Button onClick={() => setSubmitted(false)} variant="outline">
              Submit Another Report
            </Button>
          </Card>
        ) : (
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
              <Flag className="text-accent" size={24} />
              <h2 className="font-display font-semibold text-xl text-text-bright">Submit Threat Indicator (IoC)</h2>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-text-body uppercase tracking-widest font-mono">
                  INDICATOR TYPE
                </label>
                <select 
                  className="w-full bg-surface-1 border border-border text-text-bright px-3 py-2.5 text-sm outline-none transition-all duration-150 rounded font-mono focus:border-accent"
                  required
                >
                  <option value="">Select type...</option>
                  <option value="url">Malicious URL / Domain</option>
                  <option value="ip">Suspicious IP Address</option>
                  <option value="hash">File Hash (MD5/SHA1/SHA256)</option>
                  <option value="email">Phishing Sender Email</option>
                  <option value="phone">Scam Phone Number</option>
                </select>
              </div>

              <Input 
                label="INDICATOR VALUE" 
                placeholder="e.g., http://malicious-site.com"
                required
                className="font-mono text-sm"
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-text-body uppercase tracking-widest font-mono">
                  THREAT CATEGORY
                </label>
                <select 
                  className="w-full bg-surface-1 border border-border text-text-bright px-3 py-2.5 text-sm outline-none transition-all duration-150 rounded font-mono focus:border-accent"
                  required
                >
                  <option value="">Select category...</option>
                  <option value="phishing">Phishing</option>
                  <option value="malware">Malware / Ransomware</option>
                  <option value="spam">Spam</option>
                  <option value="scam">Scam / Fraud</option>
                  <option value="botnet">Botnet / C2</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <Textarea 
                label="CONTEXT / DESCRIPTION" 
                placeholder="Provide any additional context on how you discovered this indicator..."
                className="min-h-[120px]"
              />

              <div className="pt-4 flex justify-end">
                <Button type="submit" size="lg" loading={loading} className="w-full sm:w-auto">
                  SUBMIT TO DATABASE
                </Button>
              </div>
            </form>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
