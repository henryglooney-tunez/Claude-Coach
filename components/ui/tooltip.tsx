"use client";

import * as React from "react";
import * as TP from "@radix-ui/react-tooltip";
import { cn } from "@/lib/utils";

export const TooltipProvider = TP.Provider;
export const Tooltip = TP.Root;
export const TooltipTrigger = TP.Trigger;

export const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TP.Content>,
  React.ComponentPropsWithoutRef<typeof TP.Content>
>(({ className, sideOffset = 6, ...props }, ref) => (
  <TP.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(
      "z-50 rounded-md border border-[var(--hairline-glow)] bg-[var(--bg-elevated)] px-2.5 py-1.5",
      "text-xs text-[var(--fg-primary)] shadow-[var(--shadow-pop)]",
      "data-[state=delayed-open]:animate-in data-[state=closed]:animate-out",
      "data-[state=closed]:fade-out-0 data-[state=delayed-open]:fade-in-0",
      className
    )}
    {...props}
  />
));
TooltipContent.displayName = "TooltipContent";
