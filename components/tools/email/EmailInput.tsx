"use client";

import { useState } from "react";
import { Mail, FileText } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";

interface EmailInputProps {
  onScan: (data: string, type: "address" | "headers") => void;
  isScanning: boolean;
}

export function EmailInput({ onScan, isScanning }: EmailInputProps) {
  const [activeTab, setActiveTab] = useState("address");
  const [emailAddress, setEmailAddress] = useState("");
  const [emailHeaders, setEmailHeaders] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "address" && emailAddress) {
      onScan(emailAddress, "address");
    } else if (activeTab === "headers" && emailHeaders) {
      onScan(emailHeaders, "headers");
    }
  };

  return (
    <Card className="overflow-hidden">
      <Tabs 
        tabs={[
          { id: "address", label: "Check Address" },
          { id: "headers", label: "Analyze Full Email" },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />
      
      <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {activeTab === "address" ? (
            <>
              <Input
                placeholder="target@example.com"
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                prefixNode={<Mail size={18} />}
                className="font-mono text-lg"
              />
              <Button 
                type="submit" 
                size="lg" 
                fullWidth 
                loading={isScanning} 
                disabled={!emailAddress || isScanning}
              >
                CHECK EMAIL ADDRESS
              </Button>
            </>
          ) : (
            <>
              <Textarea
                placeholder="Paste full email including headers (Received, Return-Path, DKIM-Signature, etc)..."
                value={emailHeaders}
                onChange={(e) => setEmailHeaders(e.target.value)}
                className="font-mono text-sm min-h-[200px]"
              />
              <Button 
                type="submit" 
                size="lg" 
                fullWidth 
                loading={isScanning} 
                disabled={!emailHeaders || isScanning}
              >
                ANALYZE HEADERS
              </Button>
            </>
          )}
        </form>
      </div>
    </Card>
  );
}
