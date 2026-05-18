import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Utility to merge tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ==========================================
// MOCK DATA UTILITIES FOR PROTOTYPE
// ==========================================

export const mockDashboardStats = {
  totalScans: 2847291,
  threatsDetected: 498201,
  safeResults: 2349090,
  riskScore: 78,
};

export const mockRecentScans = [
  { id: "s1", type: "URL", input: "paypal-secure-login.xyz", verdict: "DANGEROUS", risk: 94, time: "2 min ago" },
  { id: "s2", type: "EMAIL", input: "admin@netflix-support.com", verdict: "PHISHING", risk: 88, time: "14 min ago" },
  { id: "s3", type: "PHONE", input: "+1-800-555-0199", verdict: "SPAM", risk: 72, time: "1 hr ago" },
  { id: "s4", type: "URL", input: "github.com/microsoft", verdict: "SAFE", risk: 5, time: "2 hrs ago" },
  { id: "s5", type: "IP", input: "192.168.1.104", verdict: "SUSPICIOUS", risk: 45, time: "3 hrs ago" },
  { id: "s6", type: "FILE", input: "invoice_august.pdf", verdict: "SAFE", risk: 12, time: "4 hrs ago" },
  { id: "s7", type: "SMS", input: "Your package is delayed...", verdict: "PHISHING", risk: 91, time: "5 hrs ago" },
];

export const mockActivityFeed = [
  { id: "a1", text: "Scanned paypal-secure.xyz → DANGEROUS", time: "Just now", color: "danger" },
  { id: "a2", text: "New community report for +91 98XXX X4521", time: "2m ago", color: "warn" },
  { id: "a3", text: "System update: Malware signatures updated", time: "15m ago", color: "accent" },
  { id: "a4", text: "Scanned admin@netflix-support.com → PHISHING", time: "14m ago", color: "danger" },
  { id: "a5", text: "API Rate limit warning for key ending in *9X2", time: "1h ago", color: "warn" },
];

export const mockCommunityReports = {
  totalReports: 145920,
  numbersInDb: 89400,
  reportsThisWeek: 3421,
};

export const mockMostReported = [
  { rank: 1, number: "+1 (800) 555-0199", type: "Spam Call", reports: 1245, score: 98, lastReported: "10m ago" },
  { rank: 2, number: "+44 7700 900077", type: "SMS Phishing", reports: 890, score: 95, lastReported: "1h ago" },
  { rank: 3, number: "+91 98XXX X4521", type: "Tech Support Scam", reports: 756, score: 92, lastReported: "2h ago" },
  { rank: 4, number: "+61 491 570 156", type: "Robocall", reports: 612, score: 88, lastReported: "5h ago" },
  { rank: 5, number: "+1 (888) 555-0122", type: "Telemarketing", reports: 430, score: 75, lastReported: "1d ago" },
];
