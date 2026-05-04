import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "flex h-10 w-full rounded-[10px] border border-[var(--hairline)] bg-[var(--bg-inset)]",
        "px-3.5 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-faint)]",
        "transition-all duration-200",
        "focus:border-[var(--ember)] focus:outline-none focus:bg-[var(--bg-raised)]",
        "focus:shadow-[0_0_0_3px_oklch(0.72_0.20_38_/_0.15)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "flex min-h-[80px] w-full rounded-[10px] border border-[var(--hairline)] bg-[var(--bg-inset)]",
        "p-3.5 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-faint)]",
        "transition-all duration-200 resize-none",
        "focus:border-[var(--ember)] focus:outline-none focus:bg-[var(--bg-raised)]",
        "focus:shadow-[0_0_0_3px_oklch(0.72_0.20_38_/_0.15)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
