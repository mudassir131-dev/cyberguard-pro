"use client";

import { motion } from "framer-motion";
import { HexBackground } from "@/components/ui/HexBackground";
import { TerminalWindow } from "./TerminalWindow";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import Link from "next/link";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12">
      <HexBackground />
      
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-24 relative z-10">
        
        {/* Left Side */}
        <motion.div 
          className="flex-1 text-center lg:text-left"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={itemVariants} className="inline-block mb-6">
            <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] border border-accent/30 bg-accent/10 px-3 py-1 rounded">
              [ THREAT INTELLIGENCE PLATFORM ]
            </span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="font-display font-extrabold text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-6 text-text-bright">
            DEFEND THE <br />
            <span className="text-accent text-shadow-glow">DIGITAL FRONTIER</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-text-body text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
            AI-powered threat detection. Real-time phishing analysis, spam intelligence, breach monitoring, and malware detection — all in one platform.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-16">
            <Link href="/auth/signup">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8">Start Scanning — Free</Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8">View Dashboard →</Button>
            </Link>
          </motion.div>
          
          {/* Live Stats Row */}
          <motion.div variants={itemVariants} className="flex items-center justify-center lg:justify-start divide-x divide-border border-y border-border py-6">
            <div className="px-6 flex flex-col items-center lg:items-start">
              <CountUp to={2847291} className="text-2xl md:text-3xl" />
              <span className="text-xs font-mono text-text-dim mt-1 uppercase tracking-widest">Links Scanned</span>
            </div>
            <div className="px-6 flex flex-col items-center lg:items-start">
              <CountUp to={498201} className="text-2xl md:text-3xl" />
              <span className="text-xs font-mono text-text-dim mt-1 uppercase tracking-widest">Threats Blocked</span>
            </div>
            <div className="px-6 flex flex-col items-center lg:items-start">
              <span className="font-mono font-bold text-text-bright text-2xl md:text-3xl">1.2M</span>
              <span className="text-xs font-mono text-text-dim mt-1 uppercase tracking-widest">Numbers Checked</span>
            </div>
          </motion.div>
        </motion.div>
        
        {/* Right Side */}
        <motion.div 
          className="flex-1 w-full max-w-lg lg:max-w-none flex justify-center lg:justify-end"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <TerminalWindow />
        </motion.div>
      </div>
    </section>
  );
}
