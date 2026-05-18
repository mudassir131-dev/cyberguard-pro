"use client";

import { useState } from "react";
import { FileSearch, Upload, Hash } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { useToast } from "@/components/ui/ToastProvider";

interface HashInputProps {
  onScan: (hash: string) => void;
  isScanning: boolean;
}

export function HashInput({ onScan, isScanning }: HashInputProps) {
  const [activeTab, setActiveTab] = useState("hash");
  const [hashValue, setHashValue] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "hash" && hashValue) {
      onScan(hashValue);
    }
  };

  const getHashType = (hash: string) => {
    const len = hash.length;
    if (len === 32) return "MD5";
    if (len === 40) return "SHA1";
    if (len === 64) return "SHA256";
    if (len === 128) return "SHA512";
    return null;
  };

  const hashType = getHashType(hashValue);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 32 * 1024 * 1024) {
      toast("error", "File too large. Maximum size is 32MB.");
      return;
    }

    toast("info", "Computing hash locally...");
    
    try {
      const buffer = await file.arrayBuffer();
      const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      
      setHashValue(hashHex);
      setActiveTab("hash");
      toast("success", "File hashed successfully!");
    } catch (err) {
      console.error(err);
      toast("error", "Failed to compute file hash.");
    }
  };

  return (
    <Card className="overflow-hidden">
      <Tabs 
        tabs={[
          { id: "hash", label: "Enter Hash" },
          { id: "file", label: "Upload File" },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />
      
      <div className="p-6">
        {activeTab === "hash" ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Input
                placeholder="Paste MD5, SHA1, or SHA256 hash..."
                value={hashValue}
                onChange={(e) => setHashValue(e.target.value)}
                prefixNode={<Hash size={18} />}
                className="font-mono text-lg pr-20"
              />
              {hashType && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <span className="text-[10px] font-mono bg-surface-2 border border-border px-2 py-1 rounded text-text-bright">
                    {hashType}
                  </span>
                </div>
              )}
            </div>
            
            <p className="text-xs font-mono text-text-dim text-center">
              Auto-detects MD5 (32 chars), SHA1 (40 chars), or SHA256 (64 chars)
            </p>

            <Button 
              type="submit" 
              size="lg" 
              fullWidth 
              loading={isScanning} 
              disabled={!hashValue || isScanning}
            >
              SCAN HASH
            </Button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="border-2 border-dashed border-border hover:border-accent/50 transition-colors rounded-lg p-12 flex flex-col items-center justify-center text-center cursor-pointer bg-surface-2/30 relative">
              <input 
                type="file" 
                className="absolute inset-0 opacity-0 cursor-pointer" 
                onChange={handleFileUpload}
              />
              <Upload size={32} className="text-text-dim mb-4" />
              <h3 className="font-display font-semibold text-text-bright mb-1">Drop file here or click to browse</h3>
              <p className="text-xs font-mono text-text-dim">Files are NOT uploaded. Hash is computed locally in your browser.</p>
              <div className="mt-4 text-[10px] font-mono text-warn border border-warn/30 bg-warn/10 px-2 py-1 rounded uppercase tracking-widest">
                Max Size: 32MB
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
