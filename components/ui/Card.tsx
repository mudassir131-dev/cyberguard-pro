"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface CardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  variant?: "default" | "highlight" | "danger" | "warn";
  hover?: boolean;
  children: React.ReactNode;
}

export function Card({
  variant = "default",
  hover = false,
  className,
  children,
  ...props
}: CardProps) {
  const variants = {
    default: "bg-surface-1 border-border",
    highlight: "bg-surface-1 border-[#00ffa330] shadow-[0_0_20px_#00ffa312]",
    danger: "bg-surface-1 border-[#ff305530] shadow-[0_0_20px_#ff305512]",
    warn: "bg-surface-1 border-[#ffa04030] shadow-[0_0_20px_#ffa04012]",
  };

  const hoverProps = hover
    ? {
        whileHover: { 
          scale: 1.01,
          boxShadow: variant === 'default' 
            ? "0 0 0 1px #00ffa330, 0 0 20px #00ffa312" 
            : undefined,
          borderColor: variant === 'default' ? "#00ffa330" : undefined
        },
      }
    : {};

  return (
    <motion.div
      className={cn(
        "rounded-md border transition-colors duration-150 relative overflow-hidden",
        variants[variant],
        className
      )}
      {...hoverProps}
      {...props}
    >
      {children}
    </motion.div>
  );
}
