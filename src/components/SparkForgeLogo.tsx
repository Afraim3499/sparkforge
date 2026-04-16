"use client";

interface SparkForgeLogoProps {
  className?: string;
  color?: string;
  flameColor?: string;
}

export default function SparkForgeLogo({ 
  className = "h-8 w-8",
  color,
  flameColor
}: SparkForgeLogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="sparkGradient" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#FFB800" />    {/* Highlight (Gold/Yellow) */}
          <stop offset="40%" stopColor="#FF5A00" />   {/* Accent (Orange) */}
          <stop offset="100%" stopColor="#E60000" />  {/* Secondary (Red) */}
        </linearGradient>
      </defs>
      
      {/* Heavy Geometric Anvil Base (Forge) */}
      <path
        d="M15 80 L85 80 L75 60 L60 60 L60 40 L80 40 C90 40 95 25 85 25 L15 25 C5 25 10 40 20 40 L40 40 L40 60 L25 60 Z"
        fill={color || "currentColor"}
        className="drop-shadow-md"
      />
      
      {/* Dynamic Spark / Lightning Bolt */}
      <path
        d="M 60 5 L 35 45 L 53 45 L 42 95 L 75 40 L 55 40 Z"
        fill={flameColor || "url(#sparkGradient)"}
        style={{
          filter: "drop-shadow(0px 0px 8px rgba(255, 90, 0, 0.6))",
        }}
      />
    </svg>
  );
}
