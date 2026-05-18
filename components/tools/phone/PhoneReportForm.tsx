"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/ToastProvider";

interface PhoneReportFormProps {
  open: boolean;
  onClose: () => void;
  phone?: string;
}

export function PhoneReportForm({ open, onClose, phone }: PhoneReportFormProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast("success", "Report submitted successfully. Thank you!");
      onClose();
    }, 1000);
  };

  return (
    <Modal open={open} onClose={onClose} title="Report Spam Number" size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input 
          label="PHONE NUMBER" 
          value={phone || ""} 
          disabled={!!phone}
          placeholder="+1 (800) 555-0199"
        />
        
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-text-body uppercase tracking-widest font-mono">
            CATEGORY
          </label>
          <select 
            className="w-full bg-surface-1 border border-border text-text-bright px-3 py-2.5 text-sm outline-none transition-all duration-150 rounded font-mono focus:border-accent"
            required
          >
            <option value="">Select a category...</option>
            <option value="spam_call">Spam Call / Telemarketing</option>
            <option value="spam_sms">Spam SMS</option>
            <option value="scam">Fraud / Scam</option>
            <option value="robocall">Robocall</option>
            <option value="other">Other</option>
          </select>
        </div>

        <Textarea 
          label="DESCRIPTION" 
          placeholder="Briefly describe the call or paste the SMS content..."
          required
        />

        <div className="pt-4 flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" loading={loading}>Submit Report</Button>
        </div>
      </form>
    </Modal>
  );
}
