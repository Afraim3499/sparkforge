"use client";

import { motion } from "framer-motion";
import { allServices } from "@/constants/services";

interface ThreeDIconProps {
  slug?: string;
  className?: string;
  size?: number;
}

export default function ThreeDIcon({ slug, className = "w-24 h-24", size = 48 }: ThreeDIconProps) {
  const service = allServices.find(s => s.slug === slug);
  const Icon = service?.icon;

  if (!Icon) return null;
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
      className={`relative group mx-auto cursor-pointer perspective-1000 ${className}`}
      style={{ width: size * 2.5, height: size * 2.5 }}
    >
      {/* Top/Back Layer (White/Light highlight) */}
      <div className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-out group-hover:-translate-x-4 group-hover:-translate-y-5 opacity-0 group-hover:opacity-40">
        <Icon size={size * 1.5} color="#FFE4D6" strokeWidth={1} />
      </div>

      {/* Bottom Layer (Deep Red shadow) */}
      <div className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-out group-hover:translate-x-4 group-hover:translate-y-5 opacity-0 group-hover:opacity-80">
        <Icon size={size * 1.5} color="#E60000" strokeWidth={1.5} />
      </div>

      {/* Main/Center Layer */}
      <div className="absolute inset-0 flex items-center justify-center z-10 transition-all duration-500 ease-out">
        <div className="relative">
          {/* Outer Glow */}
          <div className="absolute inset-0 blur-2xl bg-accent/30 rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <Icon 
            size={size * 1.5} 
            className="relative text-accent drop-shadow-[0_0_15px_rgba(255,90,0,0.6)] group-hover:drop-shadow-[0_0_25px_rgba(255,90,0,0.9)] transition-all duration-500" 
            strokeWidth={1.5}
          />
        </div>
      </div>

      {/* Floating Sparks (Optional but adds to the theme) */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-accent rounded-full blur-sm"
          animate={{
            y: [-10, -40],
            x: [0, (i - 1) * 20],
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 2 + i,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeOut",
          }}
          style={{
            left: "50%",
            bottom: "20%",
          }}
        />
      ))}
    </motion.div>
  );
}
