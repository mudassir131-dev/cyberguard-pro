"use client";

import { motion } from "framer-motion";
import { Link2, Phone, Mail, MessageSquare, Globe, Lock, FileSearch, ShieldAlert } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useRouter } from "next/navigation";

const FEATURES = [
  { id: "phishing", title: "Phishing Detector", icon: Link2, desc: "Detect malicious URLs in real-time using AI + 4 threat databases", href: "/tools/phishing-detector" },
  { id: "phone", title: "Phone Scanner", icon: Phone, desc: "Identify spam callers, validate numbers, check carrier details", href: "/tools/phone-scanner" },
  { id: "email", title: "Email Analyzer", icon: Mail, desc: "Scan email headers, detect phishing, validate addresses", href: "/tools/email-analyzer" },
  { id: "sms", title: "SMS Checker", icon: MessageSquare, desc: "AI-powered SMS spam and phishing detection", href: "/tools/sms-checker" },
  { id: "ip", title: "IP Scanner", icon: Globe, desc: "Reputation check, geolocation, VPN/Proxy/Tor detection", href: "/tools/ip-scanner" },
  { id: "password", title: "Password Checker", icon: Lock, desc: "Entropy analysis, breach check, crack time estimation", href: "/tools/password-checker" },
  { id: "hash", title: "Hash Scanner", icon: FileSearch, desc: "72-engine malware scan for files and hashes", href: "/tools/hash-scanner" },
  { id: "breach", title: "Breach Monitor", icon: ShieldAlert, desc: "Check if your email appeared in any data breach", href: "/tools/breach-monitor" },
];

export function FeaturesGrid() {
  const router = useRouter();

  return (
    <section className="py-24 bg-surface-1 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-text-bright mb-4">INTELLIGENCE TOOLS</h2>
          <p className="text-text-body font-body text-lg">Eight specialized scanners. One platform.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Card 
                  hover 
                  className="p-6 h-full cursor-pointer flex flex-col group"
                  onClick={() => router.push(feature.href)}
                >
                  <Icon className="text-accent mb-4 transition-transform group-hover:scale-110" size={32} />
                  <h3 className="font-display font-semibold text-lg text-text-bright mb-2 group-hover:text-accent transition-colors">{feature.title}</h3>
                  <p className="text-sm font-body text-text-body leading-relaxed">{feature.desc}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
