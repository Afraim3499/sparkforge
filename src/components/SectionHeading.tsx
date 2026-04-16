"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
  children?: ReactNode;
}

export default function SectionHeading({
  badge,
  title,
  highlight,
  subtitle,
  align = "center",
  light = false,
  children,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
      className={`flex flex-col ${alignClass} mb-12 sm:mb-16`}
    >
      {badge && (
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-widest mb-4">
          {badge}
        </span>
      )}
      <h2
        className={`font-heading text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight ${
          light ? "text-white" : "text-white"
        }`}
      >
        {title}
        {highlight && (
          <>
            {" "}
            <span className="gradient-text">{highlight}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 sm:mt-5 text-base sm:text-lg max-w-2xl leading-relaxed ${
            light ? "text-txt-light" : "text-txt-light"
          }`}
        >
          {subtitle}
        </p>
      )}
      {children}
    </motion.div>
  );
}
