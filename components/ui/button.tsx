"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] text-sm font-medium",
    "transition-all duration-200 ease-out",
    "disabled:pointer-events-none disabled:opacity-50 select-none",
    "[&_svg]:size-4 [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: [
          "bg-[var(--ember)] text-[oklch(0.13_0.01_260)]",
          "hover:bg-[var(--ember-bright)] hover:shadow-[var(--glow-ember)]",
          "active:translate-y-[1px]",
        ].join(" "),
        secondary: [
          "bg-[var(--bg-elevated)] text-[var(--fg-primary)] border border-[var(--hairline)]",
          "hover:bg-[var(--bg-raised)] hover:border-[var(--hairline-glow)]",
        ].join(" "),
        ghost: [
          "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]",
          "hover:bg-[var(--bg-raised)]",
        ].join(" "),
        outline: [
          "border border-[var(--hairline)] bg-transparent text-[var(--fg-primary)]",
          "hover:bg-[var(--bg-raised)] hover:border-[var(--hairline-glow)]",
        ].join(" "),
        destructive: [
          "bg-[var(--crimson)] text-white",
          "hover:opacity-90",
        ].join(" "),
        link: "text-[var(--ember-bright)] underline-offset-4 hover:underline p-0",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4",
        lg: "h-11 px-6 text-[15px]",
        icon: "size-9 p-0",
        "icon-sm": "size-7 p-0",
      },
    },
    defaultVariants: { variant: "secondary", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
