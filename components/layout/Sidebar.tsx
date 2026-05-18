"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { 
  Shield, LayoutDashboard, Link2, Phone, Mail, 
  MessageSquare, Globe, Lock, FileSearch, AlertTriangle, 
  Flag, Radio, Settings, LogOut, User, Menu, X
} from "lucide-react";
import { Dropdown } from "@/components/ui/Dropdown";

const NAV_GROUPS = [
  {
    label: "OVERVIEW",
    items: [
      { id: "dashboard", label: "Dashboard", href: "/dashboard", icon: <LayoutDashboard size={18} /> },
    ]
  },
  {
    label: "TOOLS",
    items: [
      { id: "phishing", label: "Phishing Detector", href: "/tools/phishing-detector", icon: <Link2 size={18} /> },
      { id: "phone", label: "Phone Scanner", href: "/tools/phone-scanner", icon: <Phone size={18} /> },
      { id: "email", label: "Email Analyzer", href: "/tools/email-analyzer", icon: <Mail size={18} /> },
      { id: "sms", label: "SMS Checker", href: "/tools/sms-checker", icon: <MessageSquare size={18} /> },
      { id: "ip", label: "IP Scanner", href: "/tools/ip-scanner", icon: <Globe size={18} /> },
      { id: "password", label: "Password Checker", href: "/tools/password-checker", icon: <Lock size={18} /> },
      { id: "hash", label: "Hash Scanner", href: "/tools/hash-scanner", icon: <FileSearch size={18} /> },
      { id: "breach", label: "Breach Monitor", href: "/tools/breach-monitor", icon: <AlertTriangle size={18} /> },
    ]
  },
  {
    label: "COMMUNITY",
    items: [
      { id: "report", label: "Report Spam", href: "/community/report", icon: <Flag size={18} /> },
      { id: "feed", label: "Threat Feed", href: "/threat-feed", icon: <Radio size={18} /> },
    ]
  },
  {
    label: "ACCOUNT",
    items: [
      { id: "settings", label: "Settings", href: "/settings", icon: <Settings size={18} /> },
    ]
  }
];

export function Sidebar({ mobileOpen, setMobileOpen }: { mobileOpen: boolean, setMobileOpen: (open: boolean) => void }) {
  const pathname = usePathname();

  const SidebarContent = () => (
    <div className="flex flex-col h-full w-full bg-surface-1 border-r border-border">
      {/* Logo */}
      <div className="h-[56px] shrink-0 border-b border-border flex items-center px-4 gap-3">
        <Shield className="text-accent" size={24} />
        <span className="font-display font-bold text-lg text-text-bright tracking-wide">CyberGuard</span>
        <button className="md:hidden ml-auto text-text-dim" onClick={() => setMobileOpen(false)}>
          <X size={20} />
        </button>
      </div>

      {/* Nav Items */}
      <div className="flex-1 overflow-y-auto py-4 hide-scrollbar">
        {NAV_GROUPS.map((group, idx) => (
          <div key={idx} className="mb-6">
            <div className="px-4 mb-2 text-[10px] font-mono font-semibold text-text-dim uppercase tracking-widest">
              {group.label}
            </div>
            <div className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.id} href={item.href}>
                    <div className={cn(
                      "flex items-center gap-3 px-4 py-2.5 text-sm cursor-pointer transition-colors border-l-2",
                      isActive 
                        ? "text-accent bg-[#00ffa308] border-accent" 
                        : "text-text-dim border-transparent hover:text-text-body hover:bg-[#ffffff05]"
                    )}>
                      <span className={cn(isActive ? "text-accent" : "text-text-dim")}>{item.icon}</span>
                      {item.label}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Threat Level */}
      <div className="p-4 border-t border-border shrink-0">
        <div className="text-[10px] font-mono text-text-dim uppercase mb-2 tracking-widest">Threat Level</div>
        <div className="h-1.5 w-full bg-surface-2 rounded-full overflow-hidden mb-1.5">
          <motion.div 
            className="h-full bg-warn"
            initial={{ width: 0 }}
            animate={{ width: "60%" }}
            transition={{ duration: 1 }}
          />
        </div>
        <div className="text-xs font-mono text-warn font-bold">MEDIUM</div>
      </div>

      {/* User Footer */}
      <div className="h-[64px] border-t border-border shrink-0 flex items-center px-4 w-full">
        <Dropdown
          align="left"
          className="bottom-full mb-2"
          trigger={
            <div className="flex items-center gap-3 w-full cursor-pointer hover:bg-surface-2 p-1 -ml-1 rounded transition-colors">
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-display font-bold shrink-0">
                JD
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-semibold text-text-bright truncate">John Doe</span>
                <span className="text-xs text-text-dim truncate">john@example.com</span>
              </div>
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
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:block w-[240px] h-screen fixed left-0 top-0 z-40">
        <SidebarContent />
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.3 }}
              className="w-[280px] h-full"
              onClick={e => e.stopPropagation()}
            >
              <SidebarContent />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
