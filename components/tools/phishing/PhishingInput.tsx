"use client";

import { useState } from "react";
import { Link2, ClipboardPaste, X } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface PhishingInputProps {
  onScan: (url: string) => void;
  isScanning: boolean;
}

export function PhishingInput({ onScan, isScanning }: PhishingInputProps) {
  const [url, setUrl] = useState("");
  const [recentUrls] = useState([
    "https://paypal-secure-login.xyz",
    "http://admin.netflix-support.com",
    "https://github.com/microsoft",
  ]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch (err) {
      console.error("Failed to read clipboard", err);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url) {
      onScan(url);
    }
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          placeholder="Paste a suspicious URL here..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          prefixNode={<Link2 size={18} />}
          className="font-mono text-lg"
        />
        
        <div className="flex gap-2">
          <Button 
            type="button" 
            variant="ghost" 
            size="sm" 
            onClick={handlePaste}
            className="flex items-center gap-2"
          >
            <ClipboardPaste size={14} />
            <span className="hidden sm:inline">Paste from clipboard</span>
          </Button>
          
          {url && (
            <Button 
              type="button" 
              variant="ghost" 
              size="sm" 
              onClick={() => setUrl("")}
              className="flex items-center gap-2 text-text-dim hover:text-danger"
            >
              <X size={14} />
              <span className="hidden sm:inline">Clear</span>
            </Button>
          )}
        </div>

        <Button 
          type="submit" 
          size="lg" 
          fullWidth 
          loading={isScanning} 
          disabled={!url || isScanning}
        >
          SCAN URL
        </Button>
      </form>

      <div className="mt-6">
        <span className="text-xs font-mono text-text-dim uppercase tracking-widest mr-3">Recently scanned:</span>
        <div className="flex flex-wrap gap-2 mt-2">
          {recentUrls.map((rUrl, i) => (
            <button
              key={i}
              onClick={() => setUrl(rUrl)}
              className="bg-surface-2 border border-border px-3 py-1.5 rounded font-mono text-xs text-text-body hover:text-accent hover:border-accent/50 transition-colors truncate max-w-[200px]"
            >
              {rUrl}
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
}
