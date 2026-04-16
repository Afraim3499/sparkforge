"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Target, Award, Users, Flame, ArrowRight, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import Link from "next/link";

const values = [
  {
    icon: Shield,
    title: "Uncompromising Integrity",
    description: "Transparency isn't a buzzword; it's our operating system. We build for long-term trust, never short-term margins."
  },
  {
    icon: Zap,
    title: "High-Velocity Execution",
    description: "In the digital age, speed is a feature. We combine meticulous planning with rapid, agile deployment."
  },
  {
    icon: Target,
    title: "Strategic Precision",
    description: "We don't just build websites; we build business tools. Every pixel and line of code must serve a strategic growth objective."
  },
  {
    icon: Award,
    title: "Craftsmanship First",
    description: "Whether it's a UI button or a complex AI agent, we approach every task with the dedication of a master blacksmith."
  }
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-primary">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 sm:pt-48 sm:pb-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />
        </div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-bold uppercase tracking-widest mb-8"
            >
              <Flame className="h-4 w-4" />
              The SparkForge Philosophy
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-heading text-4xl sm:text-6xl font-bold text-white mb-8 leading-tight"
            >
              Where Traditional Strategy <br />
              Meets <span className="gradient-text">Agentic Innovation</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-txt-light leading-relaxed mb-12"
            >
              SparkForge Studio was founded on a simple premise: Most businesses are 
              underserved by generic agencies. We built a "Foundry"—a specialized lab 
              where we merge high-authority digital design with cutting-edge AI automation 
              to give brands an unfair advantage.
            </motion.p>
          </div>
        </div>
      </section>

      {/* The Two Wings Section */}
      <section className="py-24 bg-bg-dark/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
            {/* Agency Wing */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-10 rounded-[3rem] bg-primary-light border border-white/5 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-secondary/20 transition-all duration-700" />
              <div className="relative z-10">
                <h2 className="text-sm font-bold text-secondary uppercase tracking-[0.3em] mb-6">Wing I: Digital Agency</h2>
                <h3 className="text-3xl font-heading font-bold text-white mb-6">Expertise in Presentation & Conversion</h3>
                <p className="text-txt-light leading-relaxed mb-8">
                  Our agency wing focuses on the human element. We build high-conversion websites, 
                  strategic CRM systems, and brand identities that establish instant trust and 
                  authority in the marketplace.
                </p>
                <ul className="space-y-4 mb-8">
                  {["UI/UX Archetypes", "Conversion Rate Engineering", "Enterprise CRM Strategy"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-white/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                      <span className="text-sm font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* AI Lab Wing */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-10 rounded-[3rem] bg-accent/5 border border-accent/20 relative overflow-hidden group"
            >
               <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-accent/20 transition-all duration-700" />
               <div className="relative z-10">
                <h2 className="text-sm font-bold text-accent uppercase tracking-[0.3em] mb-6">Wing II: SparkForge AI</h2>
                <h3 className="text-3xl font-heading font-bold text-white mb-6">Intelligence at the Service of Scale</h3>
                <p className="text-txt-light leading-relaxed mb-8">
                  Our AI Lab focuses on technical leverage. We engineer agentic workflows, 
                  private-cloud LLM implementations, and conversational voice agents that 
                  allow your business to scale infinitely without linear hiring.
                </p>
                <ul className="space-y-4 mb-8">
                  {["Multi-Agent Orchestration", "Proprietary RAG Labs", "Conversational Engineering"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-white/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span className="text-sm font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="The Code"
            title="Built on"
            highlight="Immutable Values"
            subtitle="The Forge isn't just about what we build—it's about the precision we bring to the process."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col gap-6"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                  <v.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-3">{v.title}</h3>
                  <p className="text-sm text-txt-lighter leading-relaxed">{v.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Large Philosophy Quote */}
      <section className="py-24 sm:py-32 bg-primary-light">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative p-12 sm:p-24 rounded-[3rem] bg-primary border border-white/10 overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-secondary/5" />
                <h2 className="relative z-10 font-heading text-3xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-8">
                    "We don't solve problems. <br />
                    We <span className="gradient-text">Forge Systems</span> that outlast them."
                </h2>
                <div className="relative z-10 w-20 h-1 bg-accent mx-auto rounded-full" />
            </motion.div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center gap-12 text-center lg:flex-row lg:text-left lg:justify-between">
                <div className="max-w-2xl">
                    <h2 className="text-3xl sm:text-5xl font-heading font-bold text-white mb-6">Join the Foundry.</h2>
                    <p className="text-xl text-txt-light">Whether you need an agency partner or an AI lab, we are ready to build with you.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                     <Link 
                        href="/#contact"
                        className="px-10 py-5 bg-accent hover:bg-accent-dark text-white font-bold rounded-full shadow-2xl transition-all hover:scale-105 inline-flex items-center gap-2"
                     >
                        Partner With Us <ArrowRight className="h-5 w-5" />
                     </Link>
                </div>
            </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
