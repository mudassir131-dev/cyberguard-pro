"use client";

import { useState } from "react";
import { MessageSquare } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

interface SmsInputProps {
  onScan: (sms: string) => void;
  isScanning: boolean;
}

export function SmsInput({ onScan, isScanning }: SmsInputProps) {
  const [sms, setSms] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (sms) {
      onScan(sms);
    }
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Textarea
            placeholder="Paste the suspicious SMS content here..."
            value={sms}
            onChange={(e) => setSms(e.target.value)}
            className="font-body text-base min-h-[160px] pb-8"
          />
          <div className="absolute bottom-3 right-3 text-xs font-mono text-text-dim">
            {sms.length} chars
          </div>
        </div>

        <Button 
          type="submit" 
          size="lg" 
          fullWidth 
          loading={isScanning} 
          disabled={!sms || isScanning}
        >
          ANALYZE SMS
        </Button>
      </form>
    </Card>
  );
}
