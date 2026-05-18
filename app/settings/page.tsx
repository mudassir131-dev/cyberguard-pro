"use client";

import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/ToastProvider";

export default function SettingsPage() {
  const { toast } = useToast();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast("success", "Settings saved successfully.");
  };

  return (
    <AppShell>
      <PageHeader 
        title="Account Settings" 
        subtitle="Manage your operator profile and system preferences."
      />
      
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="md:col-span-1 space-y-2">
          <nav className="flex flex-col gap-1">
            <a href="#profile" className="px-4 py-2 text-sm font-mono text-accent bg-surface-2 rounded border border-border">Profile</a>
            <a href="#notifications" className="px-4 py-2 text-sm font-mono text-text-dim hover:bg-surface-2/50 rounded transition-colors">Notifications</a>
            <a href="#api" className="px-4 py-2 text-sm font-mono text-text-dim hover:bg-surface-2/50 rounded transition-colors">API Keys</a>
            <a href="#billing" className="px-4 py-2 text-sm font-mono text-text-dim hover:bg-surface-2/50 rounded transition-colors">Billing</a>
          </nav>
        </div>
        
        <div className="md:col-span-2 space-y-6">
          <Card className="p-6">
            <h2 className="font-display font-semibold text-lg text-text-bright mb-6 pb-2 border-b border-border">Profile Information</h2>
            
            <form onSubmit={handleSave} className="space-y-4">
              <Input 
                label="OPERATOR ALIAS" 
                defaultValue="admin_user"
                className="font-mono text-sm"
              />
              
              <Input 
                label="EMAIL ADDRESS" 
                defaultValue="admin@cyberguard.pro"
                disabled
                className="font-mono text-sm opacity-50"
              />
              
              <div className="pt-4">
                <Button type="submit">Save Changes</Button>
              </div>
            </form>
          </Card>

          <Card className="p-6 border-danger/30">
            <h2 className="font-display font-semibold text-danger text-lg mb-2">Danger Zone</h2>
            <p className="text-sm font-body text-text-body mb-4">Permanently delete your account and all associated data.</p>
            <Button variant="outline" className="border-danger text-danger hover:bg-danger/10">Delete Account</Button>
          </Card>
        </div>

      </div>
    </AppShell>
  );
}
