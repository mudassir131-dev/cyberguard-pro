"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { MobileNav } from "./MobileNav";
import { ToastProvider } from "@/components/ui/ToastProvider";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Basic title extraction from pathname
  let pageTitle = "Dashboard";
  if (pathname.includes("/tools/")) {
    const tool = pathname.split("/").pop()?.replace("-", " ") || "";
    pageTitle = tool.replace(/\b\w/g, l => l.toUpperCase());
  } else if (pathname.includes("/community")) {
    pageTitle = "Community Report";
  } else if (pathname.includes("/threat-feed")) {
    pageTitle = "Threat Feed";
  } else if (pathname.includes("/settings")) {
    pageTitle = "Settings";
  }

  return (
    <ToastProvider>
      <div className="flex w-full h-screen overflow-hidden bg-bg">
        <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
        
        <div className="flex-1 flex flex-col min-w-0 md:ml-[240px]">
          <Topbar title={pageTitle} setMobileOpen={setMobileOpen} />
          
          <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 pb-24 md:pb-6 relative">
            <div className="max-w-6xl mx-auto w-full">
              {children}
            </div>
          </main>
        </div>
        
        <MobileNav />
      </div>
    </ToastProvider>
  );
}
