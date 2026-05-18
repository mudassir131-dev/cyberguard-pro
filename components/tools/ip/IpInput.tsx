"use client";

import { useState } from "react";
import { Globe, MapPin } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface IpInputProps {
  onScan: (ip: string) => void;
  isScanning: boolean;
}

export function IpInput({ onScan, isScanning }: IpInputProps) {
  const [ip, setIp] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ip) {
      onScan(ip);
    }
  };

  const handleUseMyIp = () => {
    // In a real app, this would fetch from an API like ipify
    // Mocking it here
    setIp("192.168.1.104");
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          placeholder="Enter IP Address (e.g., 8.8.8.8)"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          prefixNode={<Globe size={18} />}
          className="font-mono text-lg"
        />
        
        <div className="flex gap-2">
          <Button 
            type="button" 
            variant="ghost" 
            size="sm" 
            onClick={handleUseMyIp}
            className="flex items-center gap-2"
          >
            <MapPin size={14} />
            Use My IP
          </Button>
        </div>

        <Button 
          type="submit" 
          size="lg" 
          fullWidth 
          loading={isScanning} 
          disabled={!ip || isScanning}
        >
          SCAN IP
        </Button>
      </form>
    </Card>
  );
}
