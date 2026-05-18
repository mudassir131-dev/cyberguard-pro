"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface TerminalTextProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
  className?: string;
  green?: boolean;
}

export function TerminalText({ text, speed = 15, onComplete, className, green = false }: TerminalTextProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let i = 0;
    setIsTyping(true);
    setDisplayedText("");

    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(timer);
        setIsTyping(false);
        if (onComplete) onComplete();
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, onComplete]);

  // Handle line breaks
  const lines = displayedText.split("\n");

  return (
    <div className={cn("font-mono", green ? "text-accent" : "text-text-bright", className)}>
      {lines.map((line, idx) => (
        <div key={idx} className="min-h-[1.5em]">
          {line}
          {idx === lines.length - 1 && isTyping && (
            <span className="inline-block w-2 h-4 bg-current ml-1 animate-blink align-middle" />
          )}
        </div>
      ))}
      {!isTyping && lines[lines.length - 1] === "" && (
         <div className="min-h-[1.5em]" />
      )}
    </div>
  );
}
