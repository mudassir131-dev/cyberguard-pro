import { cn } from "@/lib/utils";
import { TextareaHTMLAttributes } from "react";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function Textarea({
  label,
  error,
  hint,
  className,
  id,
  disabled,
  ...props
}: TextareaProps) {
  return (
    <div className={cn("flex flex-col gap-1.5 w-full", className)}>
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-text-body uppercase tracking-widest font-mono">
          {label}
        </label>
      )}
      <textarea
        id={id}
        disabled={disabled}
        className={cn(
          "w-full bg-surface-1 border border-border text-text-bright px-3 py-2.5 text-sm outline-none transition-all duration-150 rounded placeholder:text-text-dim resize-y min-h-[120px] font-mono",
          error ? "border-danger focus:border-danger focus:shadow-[0_0_0_2px_#ff305522]" : "focus:border-accent focus:shadow-[0_0_0_2px_#00ffa322]",
          disabled && "opacity-50 cursor-not-allowed"
        )}
        {...props}
      />
      {error && <p className="text-xs text-danger mt-1 font-mono">{error}</p>}
      {hint && !error && <p className="text-xs text-text-dim mt-1">{hint}</p>}
    </div>
  );
}
