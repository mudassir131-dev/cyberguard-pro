import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface BadgeProps {
  variant?: "safe" | "suspicious" | "dangerous" | "unknown" | "info" | "warn";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  className?: string;
}

export function Badge({ variant = "info", size = "md", children, className }: BadgeProps) {
  const variants = {
    safe: "bg-[#00ffa312] border-[#00ffa340] text-accent",
    suspicious: "bg-[#ffa04012] border-[#ffa04040] text-warn",
    dangerous: "bg-[#ff305512] border-[#ff305540] text-danger",
    unknown: "bg-[#4a547812] border-[#4a547840] text-text-body",
    info: "bg-[#00c8ff12] border-[#00c8ff40] text-accent-blue",
    warn: "bg-[#ffa04012] border-[#ffa04040] text-warn",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-[10px]",
    md: "px-2.5 py-1 text-xs",
    lg: "px-3 py-1.5 text-sm",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center font-mono uppercase tracking-widest border rounded-[4px]",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
}
