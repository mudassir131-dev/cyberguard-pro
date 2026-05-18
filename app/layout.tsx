import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ToastProvider } from "@/components/ui/ToastProvider";

export const metadata: Metadata = {
  title: "CyberGuard Pro | Intelligence Platform",
  description: "AI-powered threat detection and intelligence platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn("min-h-screen bg-bg text-text-body font-body antialiased")}>
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
