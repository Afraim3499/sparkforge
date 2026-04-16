"use client";

import { motion } from "framer-motion";
import { 
  Globe, 
  LayoutDashboard, 
  TrendingUp, 
  ArrowRight, 
  Sparkles, 
  ChevronRight,
  Zap,
  Bot,
  BrainCircuit
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import Link from "next/link";
import { allServices } from "@/constants/services";
import { aiServices } from "@/constants/ai-services";

export default function ServicesOverview() {
  // Take first 3 from each for summary
  const featuredAgency = allServices.slice(0, 3);
  const featuredAI = aiServices.slice(0, 3);

  return (
    <section id="services" className="py-20 sm:py-32 bg-bg overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="The Forge Ecosystem"
          title="Dual-Wing"
          highlight="Solutions"
          subtitle="Strategic excellence split into two highly specialized divisions. Choose your path to growth."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16">
          
          {/* Agency Wing Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative p-8 sm:p-12 rounded-[3rem] bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] -mr-32 -mt-32" />
            
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10">
                <LayoutDashboard className="h-7 w-7 text-white/40" />
              </div>
              <h3 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-6">Digital Agency</h3>
              <p className="text-txt-light mb-10 leading-relaxed text-lg">
                Premium design and technical infrastructure for the modern web. We build high-conversion digital experiences that define brands.
              </p>
              
              <div className="space-y-4 mb-10">
                {featuredAgency.map((s, i) => (
                  <Link 
                    key={s.slug} 
                    href={`/services/${s.slug}`}
                    className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all border border-transparent hover:border-white/10 group/item"
                  >
                    <span className="text-white font-medium">{s.title}</span>
                    <ChevronRight className="h-4 w-4 text-white/20 group-hover/item:text-white transition-colors" />
                  </Link>
                ))}
              </div>

              <Link 
                href="/work?filter=Agency"
                className="inline-flex items-center gap-2 text-white font-bold uppercase tracking-widest text-xs hover:gap-4 transition-all"
              >
                View Agency Work <ArrowRight className="h-4 w-4 text-accent" />
              </Link>
            </div>
          </motion.div>

          {/* AI Wing Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative p-8 sm:p-12 rounded-[3rem] bg-accent/5 border border-accent/10 hover:border-accent/20 transition-all overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] -mr-32 -mt-32" />
            
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-8 border border-accent/20">
                <Sparkles className="h-7 w-7 text-accent" />
              </div>
              <h3 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-6">SparkForge AI Lab</h3>
              <p className="text-txt-light mb-10 leading-relaxed text-lg">
                Proprietary intelligence layer for enterprise scale. We implement agentic workflows and voice intelligence that maximize autonomy.
              </p>
              
              <div className="space-y-4 mb-10">
                {featuredAI.map((s, i) => (
                  <Link 
                    key={s.slug} 
                    href={`/ai/${s.slug}`}
                    className="flex items-center justify-between p-4 rounded-2xl bg-accent/5 hover:bg-accent/10 transition-all border border-accent/10 group/item"
                  >
                    <span className="text-white font-medium">{s.title}</span>
                    <ChevronRight className="h-4 w-4 text-accent/20 group-hover/item:text-accent transition-colors" />
                  </Link>
                ))}
              </div>

              <Link 
                href="/ai"
                className="inline-flex items-center gap-2 text-white font-bold uppercase tracking-widest text-xs hover:gap-4 transition-all"
              >
                Enter the AI Lab <ArrowRight className="h-4 w-4 text-accent" />
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
