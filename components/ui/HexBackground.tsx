"use client";

export function HexBackground() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none w-full h-full">
      <div 
        className="absolute inset-0 opacity-[0.08] bg-hex-grid hex-bg"
        style={{
          backgroundSize: "40px 40px",
          backgroundPosition: "center center",
        }}
      />
      {/* Optional radial gradient for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#04040a_80%)]" />
    </div>
  );
}
