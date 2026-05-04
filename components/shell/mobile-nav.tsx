"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  CalendarDays,
  Gauge,
  Heart,
  MessageCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/", label: "Home", icon: Gauge },
  { href: "/recovery", label: "Recovery", icon: Heart },
  { href: "/activities", label: "Activity", icon: Activity },
  { href: "/plan", label: "Plan", icon: CalendarDays },
  { href: "/coach", label: "Coach", icon: MessageCircle },
];

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav
      className={cn(
        "lg:hidden fixed bottom-0 inset-x-0 z-30",
        "border-t border-[var(--hairline)] bg-[var(--bg-base)]/85 backdrop-blur-xl",
        "h-16 grid grid-cols-5"
      )}
    >
      {ITEMS.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center gap-1 text-[10px] font-medium",
              "transition-colors",
              active
                ? "text-[var(--ember-bright)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
            )}
          >
            <Icon className="size-[18px]" strokeWidth={2.2} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
