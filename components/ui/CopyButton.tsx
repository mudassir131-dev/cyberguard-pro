"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tooltip } from "./Tooltip";
import { motion } from "framer-motion";

interface CopyButtonProps {
  text: string;
  className?: string;
}

export function CopyButton({ text, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  return (
    <Tooltip content={copied ? "Copied!" : "Copy to clipboard"} position="top">
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={handleCopy}
        className={cn(
          "p-1.5 rounded-md transition-colors text-text-dim hover:text-text-bright hover:bg-surface-2",
          copied && "text-accent hover:text-accent",
          className
        )}
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </motion.button>
    </Tooltip>
  );
}
