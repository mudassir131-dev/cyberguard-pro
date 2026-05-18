"use client";

import { useState } from "react";
import { Phone, Globe } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";

interface PhoneInputProps {
  onScan: (phone: string) => void;
  isScanning: boolean;
}

export function PhoneInput({ onScan, isScanning }: PhoneInputProps) {
  const [phone, setPhone] = useState("");
  const [activeTab, setActiveTab] = useState("lookup");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone) {
      onScan(phone);
    }
  };

  return (
    <Card className="overflow-hidden">
      <Tabs 
        tabs={[
          { id: "lookup", label: "Lookup Number" },
          { id: "report", label: "Report Number" },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />
      
      <div className="p-6">
        {activeTab === "lookup" ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-2">
              <div className="w-[120px] shrink-0">
                <Input 
                  placeholder="+1" 
                  defaultValue="+1"
                  prefixNode={<Globe size={18} />}
                  className="font-mono text-center"
                />
              </div>
              <Input
                placeholder="(800) 555-0199"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                prefixNode={<Phone size={18} />}
                className="font-mono text-lg flex-1"
              />
            </div>

            <Button 
              type="submit" 
              size="lg" 
              fullWidth 
              loading={isScanning} 
              disabled={!phone || isScanning}
            >
              LOOKUP NUMBER
            </Button>
            <p className="text-xs font-mono text-text-dim text-center mt-2">
              Supports international formats. E.g. +44 7700 900077
            </p>
          </form>
        ) : (
          <div className="text-center py-8">
            <p className="text-text-body font-body mb-4">Use the report form below to help the community identify new spam callers.</p>
            <Button onClick={() => onScan("REPORT_MODE")}>Open Report Form</Button>
          </div>
        )}
      </div>
    </Card>
  );
}
