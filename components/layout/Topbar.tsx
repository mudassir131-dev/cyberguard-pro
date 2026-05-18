"use client";

import { useState, useEffect } from "react";
import { Bell, Menu, User, Settings, LogOut } from "lucide-react";
import { Dropdown } from "@/components/ui/Dropdown";

interface TopbarProps {
  title: string;
  setMobileOpen: (open: boolean) => void;
}

export function Topbar({ title, setMobileOpen }: TopbarProps) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-[56px] w-full bg-bg border-b border-border flex items-center justify-between px-4 sticky top-0 z-30">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button className="md:hidden text-text-body" onClick={() => setMobileOpen(true)}>
          <Menu size={20} />
        </button>
        <h1 className="font-display font-semibold text-lg text-text-bright">{title}</h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <div className="hidden md:block font-mono text-sm text-text-dim">
          {time}
        </div>
        
        <div className="hidden md:block w-px h-4 bg-border" />
        
        <button className="relative text-text-dim hover:text-text-bright transition-colors">
          <Bell size={18} />
          <span className="absolute 0 right-0 w-2 h-2 rounded-full bg-danger animate-pulse" />
        </button>
        
        <div className="md:hidden">
          <Dropdown
            align="right"
            trigger={
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-display font-bold text-sm">
                JD
              </div>
            }
            items={[
              { id: "profile", label: "Profile", icon: <User size={16} />, onClick: () => {} },
              { id: "settings", label: "Settings", icon: <Settings size={16} />, onClick: () => {} },
              { id: "logout", label: "Logout", icon: <LogOut size={16} />, onClick: () => {}, danger: true },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
