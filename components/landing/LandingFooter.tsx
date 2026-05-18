import Link from "next/link";
import { Shield } from "lucide-react";

export function LandingFooter() {
  return (
    <footer className="bg-bg border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Shield className="text-accent" size={28} />
              <span className="font-display font-bold text-xl text-text-bright">CyberGuard</span>
            </Link>
            <p className="text-text-dim text-sm font-body max-w-xs">
              Next-generation threat intelligence and security posture management platform.
            </p>
          </div>
          
          <div>
            <h4 className="font-mono text-text-bright uppercase tracking-widest text-xs font-bold mb-4">Tools</h4>
            <ul className="space-y-2 text-sm font-mono text-text-dim">
              <li><Link href="/tools/phishing-detector" className="hover:text-accent transition-colors">Phishing Detector</Link></li>
              <li><Link href="/tools/phone-scanner" className="hover:text-accent transition-colors">Phone Scanner</Link></li>
              <li><Link href="/tools/email-analyzer" className="hover:text-accent transition-colors">Email Analyzer</Link></li>
              <li><Link href="/tools/ip-scanner" className="hover:text-accent transition-colors">IP Scanner</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-mono text-text-bright uppercase tracking-widest text-xs font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm font-mono text-text-dim">
              <li><Link href="#" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Blog</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Contact Sales</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-text-bright uppercase tracking-widest text-xs font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm font-mono text-text-dim">
              <li><Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-accent transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-text-dim text-xs font-mono space-y-1">
            <p>© 2026 CyberGuard Pro. Built with open-source threat intelligence.</p>
            <p>developed and configurated by Muhammad Mudassir aka Demonslxyer</p>
          </div>
          <div className="flex gap-4">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" title="System Operational" />
            <span className="text-xs font-mono text-text-dim">All Systems Normal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
