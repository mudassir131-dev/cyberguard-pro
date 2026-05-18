"use client";

import { motion } from "framer-motion";
import { ShieldAlert, ShieldCheck, Mail, Calendar, Key, User, FileText } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface BreachResultProps {
  email: string;
}

export function BreachResult({ email }: BreachResultProps) {
  // Mock logic
  const isBreached = email.includes("admin") || email.includes("test");
  
  const mockBreaches = [
    {
      name: "LinkedIn",
      date: "May 2016",
      domain: "linkedin.com",
      compromised: ["Email addresses", "Passwords"],
      description: "In May 2016, LinkedIn had 164 million email addresses and passwords exposed. Originally hacked in 2012, the data remained out of sight until being offered for sale on a dark market site.",
    },
    {
      name: "Canva",
      date: "May 2019",
      domain: "canva.com",
      compromised: ["Email addresses", "Passwords", "Names", "Geographic locations"],
      description: "In May 2019, graphic-design tool site Canva suffered a data breach that impacted 137 million subscribers. The exposed data included email addresses, usernames, names, cities of residence and passwords.",
    },
    {
      name: "Apollo",
      date: "Jul 2018",
      domain: "apollo.io",
      compromised: ["Email addresses", "Names", "Phone numbers", "Employers"],
      description: "In July 2018, the sales engagement startup Apollo left a database containing billions of data points publicly exposed without a password.",
    }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      
      <Card className="flex flex-col md:flex-row overflow-hidden border-l-4" style={{ borderLeftColor: isBreached ? "#ff3055" : "#00ffa3" }}>
        <div className="flex-1 p-6 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            {isBreached ? <ShieldAlert className="text-danger" size={28} /> : <ShieldCheck className="text-accent" size={28} />}
            <h2 className={cn("font-display font-bold text-2xl tracking-wide", isBreached ? "text-danger" : "text-accent")}>
              {isBreached ? "OH NO — PWNED!" : "GOOD NEWS — NO BREACHES FOUND"}
            </h2>
          </div>
          
          <div className="flex items-center gap-2 mt-4 font-mono bg-surface-2 p-3 rounded border border-border">
            <Mail size={16} className="text-text-dim shrink-0" />
            <span className="text-text-bright truncate">{email}</span>
          </div>
        </div>
        <div className="p-6 bg-surface-2/30 flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-border min-w-[200px]">
          <div className="text-4xl font-mono font-bold mb-2 text-center">
            <span className={isBreached ? "text-danger" : "text-accent"}>{isBreached ? mockBreaches.length : 0}</span>
          </div>
          <div className="text-xs font-mono text-text-dim uppercase tracking-widest text-center">Known Breaches</div>
        </div>
      </Card>

      {isBreached ? (
        <div className="space-y-6">
          <h3 className="font-display font-semibold text-xl text-text-bright">Breach Details</h3>
          
          {mockBreaches.map((breach, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-display font-bold text-xl text-text-bright">{breach.name}</h4>
                    <a href={`https://${breach.domain}`} target="_blank" rel="noreferrer" className="text-sm font-mono text-text-dim hover:text-accent transition-colors">
                      {breach.domain}
                    </a>
                  </div>
                  <Badge variant="dangerous" className="flex items-center gap-1">
                    <Calendar size={12} /> {breach.date}
                  </Badge>
                </div>
                
                <p className="text-sm font-body text-text-bright leading-relaxed mb-6">
                  {breach.description}
                </p>

                <div>
                  <h5 className="font-mono text-xs text-text-dim uppercase tracking-widest mb-2">Compromised Data:</h5>
                  <div className="flex flex-wrap gap-2">
                    {breach.compromised.map((item) => (
                      <span key={item} className="flex items-center gap-1 text-xs font-mono bg-surface-2 border border-border px-2 py-1 rounded text-text-body">
                        {item.includes("Password") && <Key size={12} className="text-warn" />}
                        {item.includes("Email") && <Mail size={12} className="text-accent-blue" />}
                        {(item.includes("Name") || item.includes("Employer")) && <User size={12} className="text-text-dim" />}
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}

          <Card className="p-6 bg-surface-2/50 border-danger/20">
            <h3 className="font-display font-semibold text-danger flex items-center gap-2 mb-3">
              <ShieldAlert size={18} /> Recommended Actions
            </h3>
            <ul className="space-y-2 text-sm font-body text-text-bright">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-danger shrink-0 mt-1.5" />
                Immediately change your password for the compromised services.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-danger shrink-0 mt-1.5" />
                If you reused those passwords on other sites, change them there as well.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-warn shrink-0 mt-1.5" />
                Enable Two-Factor Authentication (2FA) wherever possible.
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-warn shrink-0 mt-1.5" />
                Use a password manager to generate and store unique, strong passwords.
              </li>
            </ul>
          </Card>
        </div>
      ) : (
        <Card className="p-6 text-center">
          <ShieldCheck size={48} className="text-accent mx-auto mb-4" />
          <h3 className="font-display font-semibold text-xl text-text-bright mb-2">No breaches found!</h3>
          <p className="text-sm font-body text-text-body max-w-md mx-auto mb-6">
            Your email address was not found in our database of known data breaches. Keep up the good work by using strong, unique passwords for every service.
          </p>
        </Card>
      )}

    </motion.div>
  );
}
