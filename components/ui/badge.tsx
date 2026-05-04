import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide transition-colors",
  {
    variants: {
      tone: {
        default:
          "border-[var(--hairline)] bg-[var(--bg-elevated)] text-[var(--fg-secondary)]",
        ember:
          "border-[oklch(0.72_0.20_38_/_0.45)] bg-[oklch(0.72_0.20_38_/_0.12)] text-[var(--ember-bright)]",
        phosphor:
          "border-[oklch(0.82_0.22_145_/_0.45)] bg-[oklch(0.82_0.22_145_/_0.12)] text-[var(--phosphor-bright)]",
        arc:
          "border-[oklch(0.78_0.15_220_/_0.45)] bg-[oklch(0.78_0.15_220_/_0.10)] text-[var(--arc-bright)]",
        plasma:
          "border-[oklch(0.70_0.22_305_/_0.45)] bg-[oklch(0.70_0.22_305_/_0.10)] text-[var(--plasma)]",
        solar:
          "border-[oklch(0.85_0.18_90_/_0.45)] bg-[oklch(0.85_0.18_90_/_0.12)] text-[var(--solar)]",
        crimson:
          "border-[oklch(0.65_0.22_22_/_0.45)] bg-[oklch(0.65_0.22_22_/_0.12)] text-[var(--crimson)]",
        outline:
          "border-[var(--hairline-glow)] bg-transparent text-[var(--fg-secondary)]",
      },
    },
    defaultVariants: { tone: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
