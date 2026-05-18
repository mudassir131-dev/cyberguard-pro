import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { ThreatLevelBanner } from "@/components/dashboard/ThreatLevelBanner";
import { StatsGrid } from "@/components/dashboard/StatsGrid";
import { RecentScansTable } from "@/components/dashboard/RecentScansTable";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { Button } from "@/components/ui/Button";

export default function DashboardPage() {
  return (
    <AppShell>
      <PageHeader 
        title="Dashboard Overview" 
        subtitle="Real-time threat intelligence and scanning activity summary."
        actions={
          <Button>Generate Report</Button>
        }
      />
      
      <ThreatLevelBanner />
      
      <StatsGrid />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentScansTable />
        </div>
        <div className="lg:col-span-1">
          <ActivityFeed />
        </div>
      </div>
    </AppShell>
  );
}
