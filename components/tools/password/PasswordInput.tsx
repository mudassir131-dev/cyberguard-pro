"use client";

import { useState, useEffect } from "react";
import { Lock, Eye, EyeOff, Key } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { generatePassword, getStrength, calculateEntropy } from "./passwordAnalyzer";

interface PasswordInputProps {
  onPasswordChange: (pass: string) => void;
}

export function PasswordInput({ onPasswordChange }: PasswordInputProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    // Debounce to avoid excessive updates
    const timer = setTimeout(() => {
      onPasswordChange(password);
    }, 300);
    return () => clearTimeout(timer);
  }, [password, onPasswordChange]);

  const handleGenerate = () => {
    const newPass = generatePassword(20);
    setPassword(newPass);
    setShowPassword(true);
  };

  const entropy = calculateEntropy(password);
  const strength = getStrength(entropy);

  const strengthColors = {
    "very-weak": "bg-surface-2",
    "weak": "bg-danger",
    "fair": "bg-warn",
    "strong": "bg-[#a3ff00]",
    "very-strong": "bg-accent"
  };

  const strengthWidths = {
    "very-weak": "w-[10%]",
    "weak": "w-1/4",
    "fair": "w-1/2",
    "strong": "w-3/4",
    "very-strong": "w-full"
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <Input
          placeholder="Enter a password to analyze..."
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          prefixNode={<Lock size={18} />}
          suffixNode={
            <button 
              onClick={() => setShowPassword(!showPassword)}
              className="text-text-dim hover:text-text-bright transition-colors"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
          className="font-mono text-xl py-3"
        />
        
        {password && (
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-mono text-text-dim uppercase tracking-widest">Strength</span>
              <span className={`text-xs font-mono font-bold uppercase tracking-widest text-${strength === 'very-weak' ? 'text-dim' : strength === 'weak' ? 'danger' : strength === 'fair' ? 'warn' : 'accent'}`}>
                {strength.replace("-", " ")}
              </span>
            </div>
            <div className="h-2 w-full bg-surface-2 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-300 ${strengthColors[strength]} ${strengthWidths[strength]}`} 
              />
            </div>
          </div>
        )}

        <div className="flex justify-end pt-2 border-t border-border">
          <Button 
            variant="outline" 
            onClick={handleGenerate}
            className="flex items-center gap-2"
          >
            <Key size={16} /> Generate Strong Password
          </Button>
        </div>
      </div>
    </Card>
  );
}
