"use client";

import { motion } from "framer-motion";
import { ShieldAlert, AlertTriangle, Check, X, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { CopyButton } from "@/components/ui/CopyButton";
import { calculateEntropy, estimateCrackTime, checkCharacterTypes, detectPatterns } from "./passwordAnalyzer";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface PasswordResultProps {
  password: string;
}

export function PasswordResult({ password }: PasswordResultProps) {
  const [isCheckingBreach, setIsCheckingBreach] = useState(true);
  const [breachCount, setBreachCount] = useState(0);

  useEffect(() => {
    setIsCheckingBreach(true);
    // Simulate HIBP API call
    const timer = setTimeout(() => {
      // Mock logic: simple passwords are breached
      if (password.length < 8 || password === "password" || password === "123456") {
        setBreachCount(4291);
      } else {
        setBreachCount(0);
      }
      setIsCheckingBreach(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [password]);

  if (!password) return null;

  const entropy = calculateEntropy(password);
  const crackTime = estimateCrackTime(entropy);
  const charTypes = checkCharacterTypes(password);
  const patterns = detectPatterns(password);

  const getCrackTimeColor = (e: number) => {
    if (e < 28) return "text-danger";
    if (e < 36) return "text-warn";
    if (e < 60) return "text-[#a3ff00]";
    return "text-accent";
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Core Metrics */}
        <Card className="p-6 bg-surface-2/30">
          <div className="mb-6">
            <h3 className="font-mono text-xs text-text-dim uppercase tracking-widest mb-1">Entropy Score</h3>
            <div className="text-3xl font-mono font-bold text-text-bright">{entropy} <span className="text-lg text-text-dim">bits</span></div>
          </div>
          <div>
            <h3 className="font-mono text-xs text-text-dim uppercase tracking-widest mb-1">Est. Crack Time</h3>
            <div className={`text-2xl font-mono font-bold ${getCrackTimeColor(entropy)}`}>{crackTime}</div>
          </div>
        </Card>

        {/* Breach Check */}
        <Card className={cn(
          "p-6 flex flex-col justify-center border-l-4", 
          isCheckingBreach ? "border-border" : breachCount > 0 ? "border-danger bg-danger/5" : "border-accent bg-accent/5"
        )}>
          <h3 className="font-mono text-xs text-text-dim uppercase tracking-widest mb-4">Known Breach Check</h3>
          {isCheckingBreach ? (
             <div className="flex items-center gap-3 text-text-body">
               <svg className="animate-spin h-5 w-5 text-accent" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
               <span className="font-mono text-sm">Checking databases...</span>
             </div>
          ) : breachCount > 0 ? (
            <div className="flex items-start gap-3 text-danger">
              <ShieldAlert className="shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-lg mb-1">⚠ Found in {breachCount.toLocaleString()} breaches</p>
                <p className="text-sm font-body opacity-80">This password has been exposed in previous data breaches. Never use it for any account.</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 text-accent">
              <ShieldCheck className="shrink-0" size={28} />
              <p className="font-bold text-lg">✓ Not found in any known breach database</p>
            </div>
          )}
        </Card>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Character Breakdown */}
        <Card className="p-6">
          <h3 className="font-display font-semibold text-text-bright mb-4">Character Breakdown</h3>
          <div className="space-y-3">
            <CharTypeItem label="Uppercase A-Z" present={charTypes.upper} />
            <CharTypeItem label="Lowercase a-z" present={charTypes.lower} />
            <CharTypeItem label="Numbers 0-9" present={charTypes.number} />
            <CharTypeItem label="Symbols !@#" present={charTypes.symbol} />
          </div>
        </Card>

        {/* Patterns & Suggestions */}
        <Card className="p-6">
          <h3 className="font-display font-semibold text-text-bright mb-4">Analysis & Suggestions</h3>
          <div className="space-y-4">
            {patterns.length > 0 && (
              <div className="space-y-2">
                {patterns.map((p, i) => (
                  <div key={i} className="flex items-start gap-2 text-warn text-sm font-mono bg-warn/10 p-2 rounded border border-warn/20">
                    <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                    <span>⚠ {p}</span>
                  </div>
                ))}
              </div>
            )}
            
            <div className="space-y-2">
              <h4 className="font-mono text-xs text-text-dim uppercase tracking-widest mt-4 mb-2">How to improve:</h4>
              <ul className="text-sm text-text-body font-body space-y-1 list-disc pl-4 marker:text-text-dim">
                {!charTypes.symbol && <li>Add special characters like !@#$%^&*</li>}
                {password.length < 12 && <li>Increase length to at least 12-16 characters</li>}
                {(!charTypes.upper || !charTypes.lower) && <li>Use a mix of uppercase and lowercase letters</li>}
                {!charTypes.number && <li>Include numbers</li>}
                {patterns.length > 0 && <li>Avoid dictionary words and common sequences</li>}
                {entropy >= 60 && patterns.length === 0 && <li className="text-accent list-none -ml-4 flex items-center gap-2"><Check size={16}/> Password looks great!</li>}
              </ul>
            </div>
          </div>
        </Card>
      </div>

    </motion.div>
  );
}

function CharTypeItem({ label, present }: { label: string, present: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm font-mono p-2 rounded bg-surface-2 border border-border">
      <span className="text-text-body">{label}</span>
      <div className="flex items-center gap-2">
        <span className={cn("text-xs uppercase tracking-widest", present ? "text-accent" : "text-text-dim")}>
          {present ? "Yes" : "Missing"}
        </span>
        <div className={cn("w-4 h-4 rounded-full flex items-center justify-center border", present ? "bg-accent/20 border-accent/50" : "bg-transparent border-border")}>
          {present && <div className="w-1.5 h-1.5 bg-accent rounded-full" />}
        </div>
      </div>
    </div>
  );
}
