"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Link2, ShieldAlert, Radio, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();

  const items = [
    { href: "/dashboard", icon: <LayoutDashboard size={20} />, label: "Home" },
    { href: "/tools/phishing-detector", icon: <Link2 size={20} />, label: "Scan" },
    { href: "/threat-feed", icon: <Radio size={20} />, label: "Feed" },
    { href: "/tools/breach-monitor", icon: <ShieldAlert size={20} />, label: "Breach" },
    { href: "/settings", icon: <Settings size={20} />, label: "Menu" },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full h-[60px] bg-surface-1 border-t border-border z-40 flex items-center justify-around px-2 pb-safe">
      {items.map((item) => {
        const isActive = pathname.startsWith(item.href);
        return (
          <Link key={item.href} href={item.href} className="flex-1">
            <div className="flex flex-col items-center justify-center gap-1 w-full h-full">
              <div className={cn(
                "transition-colors",
                isActive ? "text-accent" : "text-text-dim"
              )}>
                {item.icon}
              </div>
              <span className={cn(
                "text-[10px] font-mono uppercase tracking-wider",
                isActive ? "text-accent font-bold" : "text-text-dim"
              )}>
                {item.label}
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
