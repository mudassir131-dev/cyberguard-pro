"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { mockActivityFeed as activities } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function ActivityFeed() {
  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <div className="p-5 border-b border-border flex justify-between items-center">
        <h2 className="font-display font-semibold text-lg text-text-bright">LIVE ACTIVITY</h2>
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
      </div>
      
      <div className="flex-1 overflow-y-auto p-5 max-h-[400px] hide-scrollbar relative">
        <AnimatePresence>
          <div className="absolute left-7 top-5 bottom-5 w-px bg-border -z-10" />
          
          <div className="space-y-6">
            {activities.map((activity, idx) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex gap-4 relative"
              >
                <div className={cn(
                  "w-4 h-4 rounded-full border-4 border-bg shrink-0 mt-0.5",
                  activity.color === "danger" ? "bg-danger" :
                  activity.color === "warn" ? "bg-warn" : "bg-accent"
                )} />
                <div className="flex-1">
                  <p className="text-sm font-body text-text-bright mb-1">{activity.text}</p>
                  <p className="text-xs font-mono text-text-dim">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </div>
    </Card>
  );
}
