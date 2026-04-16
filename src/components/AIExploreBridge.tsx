"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Bot, Cpu, Zap } from "lucide-react";
import Link from "next/link";

export default function AIExploreBridge() {
  return (
    <section className="py-24 sm:py-32 bg-primary relative overflow-hidden">
      {/* Visual background separation */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[3rem] bg-accent/5 border border-accent/20 overflow-hidden">
          {/* Decorative Glows */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] -mr-64 -mt-64" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] -ml-40 -mb-40" />

          <div className="relative z-10 p-8 sm:p-16 lg:p-24 flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 text-accent text-sm font-bold uppercase tracking-widest">
                <Sparkles className="h-4 w-4" />
                The Future of Your Business
              </div>
              
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight">
                Beyond Conventional <br />
                <span className="gradient-text">Digital Growth</span>
              </h2>
              
              <p className="text-lg sm:text-xl text-txt-light leading-relaxed">
                While our Agency Wing builds your foundation, our **AI Labs** build your technical moat. Explore how we implement proprietary intelligence and agentic workflows to leapfrog your competition.
              </p>

              <div className="flex flex-wrap gap-6 pt-4">
                {[
                  { icon: Bot, label: "Custom Agents" },
                  { icon: Cpu, label: "RAG Systems" },
                  { icon: Zap, label: "Automations" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-white/60">
                    <item.icon className="h-5 w-5 text-accent" />
                    <span className="text-sm font-medium tracking-wide">{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="pt-8">
                <Link 
                  href="/ai"
                  className="group inline-flex items-center gap-3 bg-accent hover:bg-accent-dark text-white font-bold px-10 py-5 rounded-2xl shadow-2xl shadow-accent/30 transition-all hover:scale-[1.05]"
                >
                  Enter SparkForge AI
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <div className="relative h-[350px] sm:h-[450px] bg-black/40 rounded-[2rem] border border-white/10 p-8 flex flex-col items-center justify-center overflow-hidden">
                {/* Visual Representation of the "Wait" for AI */}
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                   <div className="w-[150%] h-[150%] border-[0.5px] border-white/20 rounded-full animate-[spin_20s_linear_infinite]" />
                   <div className="absolute w-[120%] h-[120%] border-[0.5px] border-accent/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                </div>
                
                <motion.div 
                  animate={{ 
                    rotate: [0, 360],
                    boxShadow: ["0 0 20px rgba(255,90,0,0.2)", "0 0 50px rgba(255,90,0,0.5)", "0 0 20px rgba(255,90,0,0.2)"]
                  }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="w-32 h-32 rounded-3xl bg-accent flex items-center justify-center shadow-2xl z-20"
                >
                  <Sparkles className="h-12 w-12 text-white" />
                </motion.div>

                <div className="mt-12 space-y-3 text-center z-20">
                  <p className="text-sm font-bold text-accent uppercase tracking-[0.4em] mb-2">Internal Processing</p>
                  <div className="flex gap-2 justify-center">
                    {[1, 0.6, 0.4, 0.8].map((op, i) => (
                      <motion.div 
                        key={i}
                        animate={{ opacity: [op, 1, op] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                        className="w-8 h-1 bg-accent/40 rounded-full" 
                      />
                    ))}
                  </div>
                </div>

                <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center text-[10px] font-mono text-white/30 tracking-widest uppercase">
                  <span>AI_LAB_ENCRYPTED</span>
                  <span>v4.0.2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
