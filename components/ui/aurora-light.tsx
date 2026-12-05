import type { CSSProperties } from "react";

export default function AuroraLight() {
  const centerStyle: CSSProperties = {
    background: `
      radial-gradient(ellipse 34% 100% at 50% 100%, rgba(139, 92, 246, 0.85) 0%, rgba(124, 58, 237, 0.48) 42%, transparent 78%),
      radial-gradient(ellipse 24% 78% at 37% 100%, rgba(59, 130, 246, 0.78) 0%, rgba(59, 130, 246, 0.28) 48%, transparent 78%),
      radial-gradient(ellipse 24% 76% at 64% 100%, rgba(124, 58, 237, 0.76) 0%, rgba(139, 92, 246, 0.25) 48%, transparent 78%),
      radial-gradient(ellipse 12% 48% at 56% 100%, rgba(52, 211, 153, 0.4) 0%, transparent 78%)
    `,
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-4/5 w-full overflow-hidden"
    >
      {/* Main aurora: strongest in the center */}
      <div
        className="absolute inset-x-0 bottom-0 h-full w-full blur-3xl opacity-85"
        style={centerStyle}
      />

      {/* Secondary violet and blue light */}
      <div
        className="absolute bottom-0 left-1/2 h-[80%] w-[85%] -translate-x-1/2 rounded-[100%] blur-3xl opacity-50"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(59, 130, 246, 0.5) 25%, rgba(139, 92, 246, 0.7) 50%, rgba(124, 58, 237, 0.5) 75%, transparent 100%)",
        }}
      />

      {/* Left-side light */}
      <div
        className="absolute bottom-0 left-[8%] h-[52%] w-[38%] rounded-full blur-3xl opacity-45"
        style={{
          background:
            "radial-gradient(ellipse at bottom, rgba(59, 130, 246, 0.8), rgba(99, 102, 241, 0.25) 50%, transparent 80%)",
        }}
      />

      {/* Right-side light */}
      <div
        className="absolute bottom-0 right-[8%] h-[38%] w-[28%] rounded-full blur-3xl opacity-45"
        style={{
          background:
            "radial-gradient(ellipse at bottom, rgba(139, 92, 246, 0.85), rgba(124, 58, 237, 0.25) 50%, transparent 80%)",
        }}
      />

      {/* Outer edges: subtle, shorter light trails */}
      <div
        className="absolute bottom-0 left-0 h-[22%] w-[16%] rounded-full blur-3xl opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at bottom, rgba(59, 130, 246, 0.65), transparent 75%)",
        }}
      />

      <div
        className="absolute bottom-0 right-0 h-[20%] w-[15%] rounded-full blur-3xl opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at bottom, rgba(124, 58, 237, 0.7), transparent 75%)",
        }}
      />

      {/* Subtle atmospheric glow */}
      <div
        className="absolute inset-x-0 bottom-0 h-[35%] w-full opacity-40"
        style={{
          background:
            "linear-gradient(to top, rgba(109, 40, 217, 0.12), transparent)",
        }}
      />
    </div>
  );
}
