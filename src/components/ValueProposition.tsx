"use client";

import { motion } from "framer-motion";
import { MessageSquare, Target, Code, Rocket } from "lucide-react";
import SectionHeading from "./SectionHeading";

const values = [
  {
    icon: MessageSquare,
    title: "Transparent Communication",
    description:
      "We explain complex things simply, so you always understand what is being built and why. No jargon, no surprises.",
    accent: "accent",
  },
  {
    icon: Target,
    title: "Business-Centered Approach",
    description:
      "Solutions tailored to your objectives, not just technology. Every decision is driven by strategic thinking and measurable ROI.",
    accent: "secondary",
  },
  {
    icon: Code,
    title: "Technical Excellence",
    description:
      "Expert development practices, modern frameworks, and robust architecture. Built to last, built to scale.",
    accent: "highlight",
  },
  {
    icon: Rocket,
    title: "Practical Execution",
    description:
      "Everything is built around what helps your business perform better in real life. Measurable improvements, not vanity metrics.",
    accent: "accent",
  },
];

const accentMap: Record<string, { bg: string; text: string; line: string }> = {
  accent: { bg: "bg-accent/10", text: "text-accent", line: "bg-accent" },
  secondary: { bg: "bg-secondary/10", text: "text-secondary", line: "bg-secondary" },
  highlight: { bg: "bg-highlight/10", text: "text-highlight", line: "bg-highlight" },
};

export default function ValueProposition() {
  return (
    <section id="why-us" className="py-20 sm:py-28 bg-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why Us"
          title="Why Choose"
          highlight="SparkForge"
          subtitle="We don't just deliver tasks — we solve brand, visibility, customer, and workflow problems."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            const colors = accentMap[value.accent] || accentMap.accent;

            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group"
              >
                <div className="relative bg-primary-light rounded-2xl p-6 sm:p-8 border border-white/5 card-hover h-full">
                  {/* Top accent line */}
                  <div
                    className={`absolute top-0 left-6 right-6 h-0.5 ${colors.line} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-105`}
                  >
                    <Icon className={`h-7 w-7 ${colors.text}`} />
                  </div>

                  {/* Content */}
                  <h3 className="font-heading text-lg font-semibold text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-txt-light text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
