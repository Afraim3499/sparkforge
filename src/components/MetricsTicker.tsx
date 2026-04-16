"use client";

import {
  TrendingUp,
  Users,
  Clock,
  Shield,
  BarChart3,
  Rocket,
} from "lucide-react";

const metrics = [
  { icon: Rocket, value: "150+", label: "Projects Delivered" },
  { icon: Users, value: "98%", label: "Client Satisfaction" },
  { icon: Clock, value: "<2hr", label: "Response Time" },
  { icon: Shield, value: "99.9%", label: "Uptime Guarantee" },
  { icon: TrendingUp, value: "+140%", label: "Avg Revenue Growth" },
  { icon: BarChart3, value: "+42%", label: "Conversion Lift" },
];

export default function MetricsTicker() {
  // Double the items for seamless infinite scroll
  const allMetrics = [...metrics, ...metrics];

  return (
    <section
      id="metrics"
      className="relative bg-primary-light border-y border-white/5 py-5 overflow-hidden"
    >
      <div className="animate-ticker flex items-center whitespace-nowrap">
        {allMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              className="inline-flex items-center gap-3 px-8 sm:px-12"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10">
                <Icon className="h-4 w-4 text-accent" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-white font-heading font-bold text-lg">
                  {metric.value}
                </span>
                <span className="text-txt-light text-sm font-medium">
                  {metric.label}
                </span>
              </div>
              <span className="ml-6 text-accent/30 text-xs">///</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
