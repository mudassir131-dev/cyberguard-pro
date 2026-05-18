import { cn } from "@/lib/utils";
import { InputHTMLAttributes, ReactNode } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  prefixNode?: ReactNode;
  suffixNode?: ReactNode;
}

export function Input({
  label,
  error,
  hint,
  prefixNode,
  suffixNode,
  className,
  id,
  disabled,
  ...props
}: InputProps) {
  return (
    <div className={cn("flex flex-col gap-1.5 w-full", className)}>
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-text-body uppercase tracking-widest font-mono">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {prefixNode && (
          <div className="absolute left-3 text-text-dim flex items-center justify-center pointer-events-none">
            {prefixNode}
          </div>
        )}
        <input
          id={id}
          disabled={disabled}
          className={cn(
            "w-full bg-surface-1 border border-border text-text-bright px-3 py-2.5 text-sm outline-none transition-all duration-150 rounded placeholder:text-text-dim font-mono",
            prefixNode && "pl-10",
            suffixNode && "pr-10",
            error ? "border-danger focus:border-danger focus:shadow-[0_0_0_2px_#ff305522]" : "focus:border-accent focus:shadow-[0_0_0_2px_#00ffa322]",
            disabled && "opacity-50 cursor-not-allowed"
          )}
          {...props}
        />
        {suffixNode && (
          <div className="absolute right-3 flex items-center justify-center">
            {suffixNode}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-danger mt-1 font-mono">{error}</p>}
      {hint && !error && <p className="text-xs text-text-dim mt-1">{hint}</p>}
    </div>
  );
}
