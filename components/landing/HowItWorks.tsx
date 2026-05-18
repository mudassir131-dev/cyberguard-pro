"use client";

import { motion } from "framer-motion";

export function HowItWorks() {
  const steps = [
    { num: "01", title: "INPUT", desc: "Paste any URL, phone number, file hash, or email address into the search." },
    { num: "02", title: "ANALYZE", desc: "Our engine cross-checks AI models and 10+ global threat databases instantly." },
    { num: "03", title: "VERDICT", desc: "Get an immediate risk score, detailed intelligence report, and recommended actions." }
  ];

  return (
    <section className="py-24 bg-bg border-y border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative">
          
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-[1px] border-t border-dashed border-border -z-10" />
          
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              className="flex-1 w-full bg-surface-1 border border-border rounded-lg p-8 relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
            >
              <div className="font-mono text-3xl font-bold text-accent mb-4">{step.num}</div>
              <h3 className="font-display font-bold text-xl text-text-bright mb-3">{step.title}</h3>
              <p className="text-text-body text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
