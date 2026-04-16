"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Bot, Cpu, Mic2, Workflow, Database, ShieldCheck, Zap, MessageSquare } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import VoiceAgentDemo from "@/components/VoiceAgentDemo";
import AutomationVisualizer from "@/components/AutomationVisualizer";
import { aiServices } from "@/constants/ai-services";
import Link from "next/link";

export default function AIPage() {
  return (
    <main className="min-h-screen bg-primary">
      <Navbar />

      {/* AI Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-48 sm:pb-32 overflow-hidden">
        {/* Tech-specific background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px] -mr-96 -mt-96" />
          <div 
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
              backgroundSize: "40px 40px"
            }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-bold uppercase tracking-widest mb-8"
            >
              <Sparkles className="h-4 w-4" />
              SparkForge AI Lab
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-heading text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-8 leading-[1.1]"
            >
              The Science of <br />
              <span className="gradient-text">Proprietary Intelligence</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg sm:text-xl text-txt-light max-w-3xl mb-10 leading-relaxed"
            >
              We don't just "use" AI. We engineer it into the fabric of your business. 
              From autonomous sales agents to secure RAG architectures, we build the 
              technical moat that defines market leaders.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a 
                href="#services" 
                className="px-8 py-4 bg-accent hover:bg-accent-dark text-white font-bold rounded-2xl shadow-xl shadow-accent/20 transition-all hover:scale-[1.02]"
              >
                Explore AI Services
              </a>
              <Link 
                href="/#contact" 
                className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl border border-white/10 transition-all"
              >
                Schedule AI Audit
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="py-20 bg-bg-dark/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: ShieldCheck, 
                title: "Security Paradox", 
                desc: "Enterprise-grade privacy. Your data never trains public models." 
              },
              { 
                icon: Zap, 
                title: "Zero Latency", 
                desc: "Optimized inference engines for real-time conversational response." 
              },
              { 
                icon: Database, 
                title: "Deep Integration", 
                desc: "We connect LLMs directly to your CRM, ERP, and internal databases." 
              }
            ].map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-[2rem] bg-primary-light border border-white/5 hover:border-accent/20 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
                  <pillar.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{pillar.title}</h3>
                <p className="text-txt-light text-sm leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Solutions"
            title="The Three Pillars of"
            highlight="Agentic Automation"
            subtitle="Specialized AI implementation designed for immediate ROI and long-term scalability."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {aiServices.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex flex-col h-full bg-primary-light rounded-[2.5rem] border border-white/5 p-8 sm:p-10 hover:border-accent/30 transition-all"
                >
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-8 group-hover:bg-accent group-hover:text-white transition-all duration-500">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-accent transition-colors">{service.title}</h3>
                  <p className="text-txt-light mb-8 flex-grow leading-relaxed">
                    {service.shortDescription}
                  </p>
                  
                  <div className="space-y-3 mb-8">
                    {service.features.slice(0, 3).map((f, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-txt-lighter">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {f}
                      </div>
                    ))}
                  </div>

                  <Link 
                    href={`/ai/${service.slug}`}
                    className="inline-flex items-center gap-2 text-white font-bold uppercase tracking-widest text-xs group-hover:gap-4 transition-all"
                  >
                    View Framework <ArrowRight className="h-4 w-4 text-accent" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Voice Showcase */}
      <section className="py-24 sm:py-32 bg-bg-dark/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Interactive"
            title="Experience Natural"
            highlight="Conversational Flow"
            subtitle="Test our voice agent's reasoning and response speed. This is the new standard of customer interaction."
          />
          <VoiceAgentDemo />
        </div>
      </section>

      {/* Automation Visualizer */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AutomationVisualizer />
        </div>
      </section>

      {/* Tech Stack / Integration Hub */}
      <section className="py-24 sm:py-32 bg-primary-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[3rem] bg-primary p-10 sm:p-20 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] -mr-64 -mt-64" />
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-5xl font-heading font-bold text-white mb-6">
                  Deeply Connected <br />
                  <span className="text-accent">Ecosystems</span>
                </h2>
                <p className="text-lg text-txt-light mb-8 leading-relaxed">
                  Our AI solutions don't live in a silo. We specialize in cross-platform orchestration, 
                  connecting your intelligent agents to the tools you already use every day.
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  {[
                    "HubSpot & Salesforce",
                    "Zapier & Make.com",
                    "Slack & Microsoft Teams",
                    "Custom REST APIs",
                    "Webhooks & ERPs",
                    "Claude & GPT-4o"
                  ].map((tool, i) => (
                    <div key={i} className="flex items-center gap-2 text-txt-light">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span className="text-sm font-medium">{tool}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
                <div className="flex flex-col gap-6">
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5">
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">Input Layer</p>
                      <p className="text-txt-lighter text-xs mt-1">Multi-modal data collection (Voice/Text/File)</p>
                    </div>
                  </div>
                  <div className="flex justify-center py-2">
                    <ArrowRight className="h-6 w-6 text-white/20 rotate-90" />
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-accent/20 border border-accent/20">
                    <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-white">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">Inference & Reasoning</p>
                      <p className="text-txt-lighter text-xs mt-1">SparkForge Agentic Logic Framework</p>
                    </div>
                  </div>
                  <div className="flex justify-center py-2">
                    <ArrowRight className="h-6 w-6 text-white/20 rotate-90" />
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5">
                    <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center text-secondary">
                      <Bot className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">Execution Layer</p>
                      <p className="text-txt-lighter text-xs mt-1">Autonomous tool triggering & CRM sync</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center flex flex-col items-center">
            <h2 className="text-4xl sm:text-6xl font-heading font-bold text-white mb-6">
              Ready to <span className="gradient-text">Forge Your AI</span>?
            </h2>
            <p className="text-xl text-txt-light max-w-2xl mb-10">
              The gap between leaders and laggards is closing. Architecture your intelligence before your competitors do.
            </p>
            <Link 
              href="/#contact"
              className="group inline-flex items-center gap-3 bg-accent hover:bg-accent-dark text-white font-bold px-10 py-5 rounded-full text-lg shadow-2xl shadow-accent/40 transition-all hover:scale-105"
            >
              Start Your AI Audit
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
