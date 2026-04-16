"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Filter, Sparkles, LayoutDashboard, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import { caseStudies, CaseStudy } from "@/constants/case-studies";
import Link from "next/link";

export default function WorkPage() {
  const [filter, setFilter] = useState<"All" | "Agency" | "AI">("All");

  const filteredStudies = filter === "All" 
    ? caseStudies 
    : caseStudies.filter(s => s.category === filter);

  return (
    <main className="min-h-screen bg-primary">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 sm:pt-48 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px]" />
        </div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge="Portfolio"
            title="Proof of"
            highlight="Performance"
            subtitle="From digital architecture to agentic automation—explore how we forge growth for our partners."
          />

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              { id: "All", label: "All Cases", icon: Filter },
              { id: "Agency", label: "Digital Agency", icon: LayoutDashboard },
              { id: "AI", label: "SparkForge AI", icon: Sparkles },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setFilter(item.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all ${
                  filter === item.id 
                  ? "bg-accent text-white shadow-lg shadow-accent/25" 
                  : "bg-white/5 text-txt-light hover:bg-white/10"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredStudies.map((study, i) => (
                <motion.div
                  key={study.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group relative bg-primary-light rounded-[2.5rem] border border-white/5 overflow-hidden hover:border-accent/30 transition-all flex flex-col"
                >
                  {/* Category Badge */}
                  <div className="absolute top-6 right-6 z-20">
                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-md border ${
                      study.category === "AI" 
                      ? "bg-accent/20 text-accent border-accent/30" 
                      : "bg-secondary/20 text-secondary border-secondary/30"
                    }`}>
                      {study.category === "AI" ? <Sparkles className="h-3 w-3" /> : <LayoutDashboard className="h-3 w-3" />}
                      {study.category} Case
                    </div>
                  </div>

                  {/* Image/Stats Header */}
                  <div className="relative h-64 overflow-hidden bg-bg-dark">
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-light to-transparent z-10" />
                    {/* Placeholder for real images */}
                    <div className="absolute inset-0 flex items-center justify-center bg-accent/5">
                        <span className="text-white/20 font-heading text-4xl font-bold italic tracking-tighter opacity-10">{study.client}</span>
                    </div>
                    
                    {/* Floating Stats */}
                    <div className="absolute bottom-6 left-8 right-8 z-20 flex gap-4">
                      {study.stats.map((stat, idx) => (
                        <div key={idx} className="flex-1 px-4 py-2 rounded-xl bg-black/40 border border-white/10 backdrop-blur-sm">
                          <p className="text-[10px] text-txt-lighter uppercase font-bold tracking-widest">{stat.label}</p>
                          <p className="text-lg font-bold text-accent">{stat.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 sm:p-10 flex flex-col flex-grow">
                     <p className="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-3">{study.tags.join(" · ")}</p>
                     <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-accent transition-colors">
                        {study.title}
                     </h3>
                     <p className="text-txt-light text-sm leading-relaxed mb-8 line-clamp-3">
                        {study.challenge}
                     </p>

                     <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                        <span className="text-white font-bold tracking-tight">{study.client}</span>
                        <Link 
                          href={`/work/${study.slug}`}
                          className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-widest group-hover:gap-4 transition-all"
                        >
                           Full Details <ArrowRight className="h-4 w-4 text-accent" />
                        </Link>
                     </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 sm:py-32 bg-primary-light/30">
        <div className="text-center">
            <h2 className="text-4xl sm:text-5xl font-heading font-bold text-white mb-8">
                Your Project is Next.
            </h2>
            <Link 
                href="/#contact"
                className="inline-flex items-center gap-3 bg-accent hover:bg-accent-dark text-white font-bold px-10 py-5 rounded-full transition-all hover:scale-105"
            >
                Start Your Forge
                <ArrowRight className="h-5 w-5" />
            </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
