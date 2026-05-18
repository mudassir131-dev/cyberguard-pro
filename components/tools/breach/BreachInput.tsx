"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface BreachInputProps {
  onScan: (email: string) => void;
  isScanning: boolean;
  initialEmail?: string;
}

export function BreachInput({ onScan, isScanning, initialEmail = "" }: BreachInputProps) {
  const [email, setEmail] = useState(initialEmail);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      onScan(email);
    }
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          placeholder="Enter email address (e.g., user@example.com)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          prefixNode={<Mail size={18} />}
          className="font-mono text-lg"
          type="email"
          required
        />
        
        <p className="text-xs font-mono text-text-dim text-center">
          Checks against HaveIBeenPwned and our internal breach databases.
        </p>

        <Button 
          type="submit" 
          size="lg" 
          fullWidth 
          loading={isScanning} 
          disabled={!email || isScanning}
        >
          CHECK FOR BREACHES
        </Button>
      </form>
    </Card>
  );
}
