"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({ title, subtitle, actions, className }: PageHeaderProps) {
  return (
    <div className={cn("border-b border-border pb-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4", className)}>
      <div className="space-y-1">
        <h1 className="font-display font-bold text-2xl text-text-bright">{title}</h1>
        {subtitle && (
          <p className="text-text-body font-body text-sm max-w-2xl">{subtitle}</p>
        )}
      </div>
      {actions && (
        <div className="flex items-center gap-3 shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}
