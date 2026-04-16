"use client";

import { motion } from "framer-motion";
import { Search, BarChart3, Hammer, Rocket } from "lucide-react";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    description:
      "We learn your offer, customers, goals, and current gaps. Understanding your business deeply is the foundation of everything we build.",
  },
  {
    number: "02",
    icon: BarChart3,
    title: "Analyze & Plan",
    description:
      "We assess market reality, competitors, customer flow, and digital weak points. Then we draft a strategic plan aligned with your objectives.",
  },
  {
    number: "03",
    icon: Hammer,
    title: "Build & Integrate",
    description:
      "We shape the right mix of branding, digital presence, and business systems. Development, integration, and rigorous testing.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch & Optimize",
    description:
      "We implement clearly, then refine based on what strengthens trust and performance. Continuous improvement is built into every project.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 sm:py-28 bg-[#120804] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Process"
          title="How We"
          highlight="Work"
          subtitle="A proven four-step process that turns your vision into measurable digital results."
          light
        />

        <div className="relative">
          {/* Connection line (desktop) */}
          <div className="hidden lg:block absolute top-24 left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-[2px] bg-gradient-to-r from-accent/30 via-secondary/30 to-accent/30" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative"
                >
                  <div className="flex flex-col items-center text-center group">
                    {/* Step number + icon container */}
                    <div className="relative mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-primary-light/5 border border-white/5 flex items-center justify-center transition-all duration-300 group-hover:bg-accent/10 group-hover:border-accent/30 group-hover:shadow-lg group-hover:shadow-accent/10">
                        <Icon className="h-7 w-7 text-accent" />
                      </div>
                      {/* Step number badge */}
                      <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-accent flex items-center justify-center">
                        <span className="text-white text-xs font-bold font-mono">
                          {step.number}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="font-heading text-lg font-semibold text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-txt-light text-sm leading-relaxed max-w-xs">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
