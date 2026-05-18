"use client";

import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";

export function PricingSection() {
  const plans = [
    {
      name: "FREE",
      price: "$0 / month",
      badge: "ACTIVE",
      features: [
        { name: "10 scans per day", inc: true },
        { name: "Phishing detector", inc: true },
        { name: "Phone scanner", inc: true },
        { name: "SMS checker", inc: true },
        { name: "IP scanner", inc: true },
        { name: "Breach monitor (basic)", inc: true },
        { name: "AI detailed analysis", inc: false },
        { name: "Export reports", inc: false },
        { name: "Email alerts", inc: false },
      ],
      btn: "Get Started Free",
      variant: "default" as const,
    },
    {
      name: "PRO",
      price: "$9.99 / month",
      badge: "MOST POPULAR",
      features: [
        { name: "500 scans per day", inc: true },
        { name: "All 8 tools", inc: true },
        { name: "Full AI analysis", inc: true },
        { name: "Export to CSV/PDF", inc: true },
        { name: "Email breach alerts", inc: true },
        { name: "Scan history (90 days)", inc: true },
        { name: "Priority processing", inc: true },
        { name: "API access", inc: false },
      ],
      btn: "Upgrade to Pro",
      variant: "highlight" as const,
    },
    {
      name: "ENTERPRISE",
      price: "Custom",
      badge: "UNLIMITED",
      features: [
        { name: "Unlimited scans", inc: true },
        { name: "API access", inc: true },
        { name: "Team accounts (up to 50)", inc: true },
        { name: "Dedicated support", inc: true },
        { name: "SLA guarantee", inc: true },
        { name: "Custom integrations", inc: true },
        { name: "White-label option", inc: true },
        { name: "Threat intelligence reports", inc: true },
      ],
      btn: "Contact Sales",
      variant: "default" as const,
    }
  ];

  return (
    <section className="py-24 bg-surface-1 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-text-bright mb-4">CHOOSE YOUR DEFENSE LEVEL</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <Card key={plan.name} variant={plan.variant} className="p-8 flex flex-col relative">
              {plan.variant === 'highlight' && (
                <div className="absolute top-0 inset-x-0 h-1 bg-accent" />
              )}
              
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-display font-bold text-xl text-text-bright">{plan.name}</h3>
                <Badge variant={plan.variant === "highlight" ? "safe" : "unknown"} size="sm">{plan.badge}</Badge>
              </div>
              
              <div className="text-3xl font-mono text-text-bright mb-8">{plan.price}</div>
              
              <div className="flex-1 flex flex-col gap-4 mb-8">
                {plan.features.map((f, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm font-body">
                    {f.inc ? (
                      <Check size={18} className="text-accent shrink-0 mt-0.5" />
                    ) : (
                      <X size={18} className="text-text-dim shrink-0 mt-0.5" />
                    )}
                    <span className={f.inc ? "text-text-body" : "text-text-dim line-through decoration-text-dim/50"}>{f.name}</span>
                  </div>
                ))}
              </div>
              
              <Button 
                variant={plan.variant === "highlight" ? "primary" : "outline"} 
                fullWidth 
                size="lg"
              >
                {plan.btn}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
