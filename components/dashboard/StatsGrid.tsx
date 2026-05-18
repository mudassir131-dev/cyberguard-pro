"use client";

import { Activity, ShieldCheck, ShieldAlert } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { CountUp } from "@/components/ui/CountUp";
import { RiskGauge } from "@/components/ui/RiskGauge";
import { mockDashboardStats as stats } from "@/lib/utils";

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
      
      <Card className="p-6 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
          <div className="w-10 h-10 rounded bg-accent-blue/10 flex items-center justify-center text-accent-blue">
            <Activity size={20} />
          </div>
          <span className="text-xs font-mono text-text-dim uppercase tracking-widest">this month</span>
        </div>
        <div>
          <div className="text-3xl font-mono font-bold text-text-bright">
            <CountUp to={stats.totalScans} />
          </div>
          <h3 className="text-sm font-body text-text-dim mt-1">Total Scans Performed</h3>
        </div>
      </Card>

      <Card className="p-6 flex flex-col justify-between border-[#ff305530]">
        <div className="flex justify-between items-start mb-4">
          <div className="w-10 h-10 rounded bg-danger/10 flex items-center justify-center text-danger">
            <ShieldAlert size={20} />
          </div>
          <span className="text-xs font-mono text-text-dim uppercase tracking-widest">this month</span>
        </div>
        <div>
          <div className="text-3xl font-mono font-bold text-danger">
            <CountUp to={stats.threatsDetected} />
          </div>
          <h3 className="text-sm font-body text-text-dim mt-1">Threats Detected</h3>
        </div>
      </Card>

      <Card className="p-6 flex flex-col justify-between border-[#00ffa330]">
        <div className="flex justify-between items-start mb-4">
          <div className="w-10 h-10 rounded bg-accent/10 flex items-center justify-center text-accent">
            <ShieldCheck size={20} />
          </div>
          <span className="text-xs font-mono text-text-dim uppercase tracking-widest">this month</span>
        </div>
        <div>
          <div className="text-3xl font-mono font-bold text-accent">
            <CountUp to={stats.safeResults} />
          </div>
          <h3 className="text-sm font-body text-text-dim mt-1">Safe Results</h3>
        </div>
      </Card>

      <Card className="p-6 flex items-center justify-center">
        <RiskGauge score={stats.riskScore} size="sm" />
      </Card>

    </div>
  );
}
