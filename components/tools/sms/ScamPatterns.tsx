"use client";

import { AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/Card";

export function ScamPatterns() {
  const patterns = [
    {
      title: "Bank Phishing",
      example: "Your HDFC account has been suspended due to unusual activity. Update KYC immediately via this link: http://bit.ly/kyc-update",
      tags: ["Urgency", "Malicious Link"]
    },
    {
      title: "Prize/Lottery Scam",
      example: "Congratulations! Your mobile number has won $5,000,000 in our annual draw. Send your details to claim: contact@win-prize.com",
      tags: ["Too Good To Be True", "Data Collection"]
    },
    {
      title: "Delivery Scam",
      example: "USPS: Your package could not be delivered due to incomplete address. Please pay $1.99 redelivery fee at usps-track-package.com",
      tags: ["Impersonation", "Small Fee Request"]
    },
    {
      title: "OTP Theft",
      example: "Never share your OTP with anyone. Your secret code to authorize $999 payment is 482910. If this wasn't you, call 1-800-FAKE-NUM immediately.",
      tags: ["Fear Tactics", "Fake Support Number"]
    },
    {
      title: "Government Impersonation",
      example: "IRS Alert: You have an outstanding tax warrant. Failure to respond will result in immediate arrest. Call us back at 202-555-0199.",
      tags: ["Threats", "Authority Impersonation"]
    },
    {
      title: "Job Scam",
      example: "Work from home opportunity! Earn $500/day just watching YouTube videos. No experience needed. Message us on WhatsApp to start.",
      tags: ["Unrealistic Income", "Off-Platform Comms"]
    }
  ];

  return (
    <div className="mt-12 pt-12 border-t border-border">
      <h2 className="font-display font-semibold text-xl text-text-bright mb-6">COMMON SMS SCAM PATTERNS</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {patterns.map((pattern, idx) => (
          <Card key={idx} className="p-5 flex flex-col h-full bg-surface-2/30">
            <h3 className="font-display font-semibold text-accent mb-3 flex items-center gap-2">
              <AlertTriangle size={16} />
              {pattern.title}
            </h3>
            <div className="bg-[#04040a] p-3 rounded border border-border mb-4 flex-1">
              <p className="font-mono text-xs text-text-dim leading-relaxed">
                "{pattern.example}"
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              {pattern.tags.map(tag => (
                <span key={tag} className="text-[10px] font-mono text-warn border border-warn/30 bg-warn/10 px-2 py-1 rounded uppercase tracking-widest">
                  {tag}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
