"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastProps {
  id: string;
  type: ToastType;
  message: string;
  onClose: (id: string) => void;
}

export function Toast({ id, type, message, onClose }: ToastProps) {
  const typeConfig = {
    success: { color: "border-accent", icon: <CheckCircle size={18} className="text-accent" /> },
    error: { color: "border-danger", icon: <AlertCircle size={18} className="text-danger" /> },
    warning: { color: "border-warn", icon: <AlertTriangle size={18} className="text-warn" /> },
    info: { color: "border-accent-blue", icon: <Info size={18} className="text-accent-blue" /> },
  };

  const config = typeConfig[type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "bg-surface-1 border border-border border-l-4 shadow-lg rounded p-4 pr-10 min-w-[300px] flex items-start gap-3 relative pointer-events-auto",
        config.color
      )}
    >
      <div className="shrink-0 mt-0.5">{config.icon}</div>
      <p className="text-sm font-body text-text-bright">{message}</p>
      <button
        onClick={() => onClose(id)}
        className="absolute top-4 right-3 text-text-dim hover:text-text-bright transition-colors"
      >
        <X size={16} />
      </button>
    </motion.div>
  );
}
