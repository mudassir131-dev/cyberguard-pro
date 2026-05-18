"use client";

import { useState } from "react";
import Link from "next/link";
import { Shield, Eye, EyeOff } from "lucide-react";
import { HexBackground } from "@/components/ui/HexBackground";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      window.location.href = "/dashboard";
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <HexBackground />
      
      <Card className="w-full max-w-md p-8 relative z-10">
        <div className="flex flex-col items-center mb-8">
          <Shield className="text-accent mb-4" size={48} />
          <h1 className="font-display font-bold text-2xl text-text-bright tracking-wide mb-1">ACCESS TERMINAL</h1>
          <p className="font-mono text-sm text-text-dim">Enter credentials to proceed</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input 
            label="EMAIL ADDRESS" 
            type="email" 
            placeholder="operator@cyberguard.pro"
            required
          />
          
          <Input 
            label="PASSPHRASE" 
            type={showPassword ? "text" : "password"} 
            placeholder="••••••••••••"
            required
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

          <div className="flex items-center gap-2">
            <div className="relative flex items-center">
              <input type="checkbox" id="remember" className="peer sr-only" />
              <div className="w-4 h-4 border border-border rounded bg-surface-2 peer-checked:bg-accent peer-checked:border-accent transition-colors flex items-center justify-center">
                <Shield size={10} className="text-bg opacity-0 peer-checked:opacity-100" />
              </div>
            </div>
            <label htmlFor="remember" className="text-sm font-mono text-text-dim cursor-pointer select-none">
              Remember connection
            </label>
          </div>

          <Button type="submit" fullWidth size="lg" loading={loading} className="mt-2">
            AUTHENTICATE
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
          <Link href="/auth/signup" className="text-sm font-mono text-text-dim hover:text-accent transition-colors">
            No account? Initialize one →
          </Link>
        </div>
      </Card>
    </div>
  );
}
