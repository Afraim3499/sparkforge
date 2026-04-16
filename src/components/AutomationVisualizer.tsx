"use client";

import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Workflow, Cpu, Zap, Mail, Database, MessageSquare, ArrowRight, CheckCircle, Search } from "lucide-react";

const Settings2 = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M20 7h-9" /><path d="M14 17H5" /><circle cx="17" cy="17" r="3" /><circle cx="7" cy="7" r="3" />
  </svg>
);

const nodes = [
  { id: 1, icon: Mail, label: "Customer Email", initialPos: { x: -150, y: -100 } },
  { id: 2, icon: Search, label: "Intent Analysis", initialPos: { x: -50, y: -120 } },
  { id: 3, icon: Database, label: "CRM Lookup", initialPos: { x: 50, y: -80 } },
  { id: 4, icon: MessageSquare, label: "Draft Reply", initialPos: { x: 150, y: -110 } },
  { id: 5, icon: Settings2, label: "Update Pipeline", initialPos: { x: -120, y: 100 }, customIcon: true },
];

export default function AutomationVisualizer() {
  const [isAutomated, setIsAutomated] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    const sequence = async () => {
      while (true) {
        await new Promise(resolve => setTimeout(resolve, 3000));
        setIsAutomated(true);
        await new Promise(resolve => setTimeout(resolve, 5000));
        setIsAutomated(false);
      }
    };
    sequence();
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto py-20 px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Content */}
        <div className="space-y-8 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-widest">
            <Cpu className="h-3 w-3" />
            Process Engineering
          </div>
          
          <h3 className="text-3xl sm:text-5xl font-heading font-bold text-white leading-tight">
            From Chaos to <span className="gradient-text">Autonomy</span>
          </h3>
          
          <p className="text-xl text-txt-light leading-relaxed">
            Stop losing 30% of your time to manual "bridge" tasks. We architect Agentic Workflows that connect your intelligence silos into a single, autonomous engine.
          </p>

          <div className="space-y-4">
            {[
              "Autonomous Decision Trees",
              "Self-Healing Data Pipelines",
              "Cross-Platform Tool Integration",
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                  <CheckCircle className="h-4 w-4" />
                </div>
                <span className="text-white font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <button className="flex items-center gap-2 text-white font-bold group">
              View Our Integration Framework
              <ArrowRight className="h-5 w-5 text-accent group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Visualizer */}
        <div className="order-1 lg:order-2">
          <div className="relative aspect-square sm:aspect-video lg:aspect-square bg-primary-light rounded-[3rem] border border-white/5 overflow-hidden group shadow-inner">
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
            
            {/* The Central Hub */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <motion.div
                animate={{
                  scale: isAutomated ? 1.2 : 1,
                  rotate: isAutomated ? 360 : 0,
                }}
                transition={{ duration: 1, type: "spring" }}
                className={`w-24 h-24 rounded-3xl flex items-center justify-center border transition-colors duration-1000 ${
                  isAutomated 
                  ? "bg-accent border-accent shadow-[0_0_50px_rgba(255,90,0,0.5)]" 
                  : "bg-primary border-white/10"
                }`}
              >
                <Cpu className={`h-10 w-10 transition-colors duration-1000 ${isAutomated ? "text-white" : "text-white/20"}`} />
              </motion.div>
            </div>

            {/* The Nodes */}
            <div className="absolute inset-0">
              {nodes.map((node) => {
                const Icon = node.icon;
                return (
                  <motion.div
                    key={node.id}
                    initial={false}
                    animate={{
                      x: isAutomated ? 0 : node.initialPos.x,
                      y: isAutomated ? 0 : node.initialPos.y,
                      opacity: isAutomated ? 0 : 1,
                      scale: isAutomated ? 0.5 : 1,
                    }}
                    transition={{ 
                      duration: 1.2, 
                      type: "spring", 
                      bounce: 0.3,
                      delay: node.id * 0.05 
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-txt-lighter">
                        <Icon className="h-7 w-7" />
                      </div>
                      <span className="text-[10px] font-bold text-txt-lighter uppercase tracking-widest bg-primary/50 px-2 py-1 rounded backdrop-blur-sm">
                        {node.label}
                      </span>
                    </div>
                    
                    {/* Connection Line (Visual only when not automated) */}
                    <motion.div
                      animate={{
                        opacity: isAutomated ? 1 : 0,
                        width: isAutomated ? 150 : 0,
                      }}
                      className="absolute top-1/2 left-1/2 w-0 h-[1px] bg-gradient-to-r from-accent to-transparent origin-left rotate-[var(--rotation)]"
                      style={{
                        '--rotation': `${node.id * 60}deg`
                      } as any}
                    />
                  </motion.div>
                );
              })}
            </div>

            {/* Automated "Fluid" State */}
            <AnimatePresence>
              {isAutomated && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-15 pointer-events-none"
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/20 rounded-full blur-[100px] animate-pulse" />
                  
                  {/* Floating Particles */}
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ 
                        opacity: [0, 1, 0],
                        scale: [0, 1.5, 0],
                        x: [0, (Math.random() - 0.5) * 300],
                        y: [0, (Math.random() - 0.5) * 300],
                      }}
                      transition={{ 
                        duration: 3 + Math.random() * 2, 
                        repeat: Infinity,
                        delay: Math.random() * 2 
                      }}
                      className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-accent rounded-full"
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30">
              <div className="px-6 py-2 rounded-full bg-black/40 border border-white/10 backdrop-blur-md">
                <span className="text-xs font-bold text-white uppercase tracking-[0.3em]">
                  {isAutomated ? "Fully Autonomous Engine" : "Fractured Manual Pipeline"}
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
