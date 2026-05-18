"use client";

import { useState } from "react";
import Link from "next/link";
import { Shield, Eye, EyeOff } from "lucide-react";
import { HexBackground } from "@/components/ui/HexBackground";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const getStrength = (pass: string) => {
    if (pass.length === 0) return 0;
    if (pass.length < 6) return 1;
    if (pass.length < 10) return 2;
    if (pass.match(/[!@#$%^&*]/)) return 4;
    return 3;
  };

  const strength = getStrength(password);
  const strengthColors = ["bg-surface-2", "bg-danger", "bg-warn", "bg-[#a3ff00]", "bg-accent"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      window.location.href = "/dashboard";
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative py-12">
      <HexBackground />
      
      <Card className="w-full max-w-md p-8 relative z-10">
        <div className="flex flex-col items-center mb-8">
          <Shield className="text-accent mb-4" size={48} />
          <h1 className="font-display font-bold text-2xl text-text-bright tracking-wide mb-1">INITIALIZE ACCOUNT</h1>
          <p className="font-mono text-sm text-text-dim">Create a new operator identity</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
            label="FULL NAME" 
            placeholder="John Doe"
            required
          />
          
          <Input 
            label="EMAIL ADDRESS" 
            type="email" 
            placeholder="operator@cyberguard.pro"
            required
          />
          
          <div className="space-y-2">
            <Input 
              label="PASSPHRASE" 
              type={showPassword ? "text" : "password"} 
              placeholder="••••••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              suffixNode={
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-text-dim hover:text-text-bright transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              }
            />
            {/* Mini strength meter */}
            <div className="flex gap-1 h-1">
              {[1, 2, 3, 4].map((level) => (
                <div 
                  key={level} 
                  className={`flex-1 rounded-full transition-colors duration-300 ${strength >= level ? strengthColors[strength] : 'bg-surface-2'}`} 
                />
              ))}
            </div>
          </div>

          <Input 
            label="CONFIRM PASSPHRASE" 
            type={showPassword ? "text" : "password"} 
            placeholder="••••••••••••"
            required
          />

          <Button type="submit" fullWidth size="lg" loading={loading} className="mt-4">
            CREATE ACCOUNT
          </Button>
        </form>

        <div className="my-6 flex items-center gap-4">
          <div className="h-px bg-border flex-1" />
          <span className="font-mono text-xs text-text-dim uppercase tracking-widest">OR CONTINUE WITH</span>
          <div className="h-px bg-border flex-1" />
        </div>

        <Button variant="outline" fullWidth>
          Sign in with Google
        </Button>

        <div className="mt-8 text-center">
          <Link href="/auth/login" className="text-sm font-mono text-text-dim hover:text-accent transition-colors">
            Already have access? Authenticate here →
          </Link>
        </div>
      </Card>
    </div>
  );
}
