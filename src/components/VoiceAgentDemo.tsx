"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Phone, PhoneOff, Mic, Play, Pause, CheckCircle2, User, Bot, Volume2 } from "lucide-react";

const mockConversation = [
  { role: "bot", text: "Hello! This is the SparkForge AI Assistant. How can I help you today?" },
  { role: "user", text: "Hi, I'm interested in automating my client onboarding process." },
  { role: "bot", text: "I can definitely help with that. Are you currently using a CRM like HubSpot or Salesforce?" },
  { role: "user", text: "We use HubSpot, but the data entry is all manual right now." },
  { role: "bot", text: "Got it. Our Agentic Workflows can bridge that gap by automatically extracting data from your emails and directly updating HubSpot in real-time. Would you like to see a technical breakdown?" },
  { role: "user", text: "Yes, that sounds exactly like what we need." },
];

export default function VoiceAgentDemo() {
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isActive && currentStep < mockConversation.length) {
      setIsTyping(true);
      timer = setTimeout(() => {
        setIsTyping(false);
        const nextTimer = setTimeout(() => {
          setCurrentStep(prev => prev + 1);
        }, 1000);
        return () => clearTimeout(nextTimer);
      }, 2000);
    } else if (currentStep >= mockConversation.length) {
      timer = setTimeout(() => {
        setIsActive(false);
        setCurrentStep(0);
      }, 5000);
    }
    return () => clearTimeout(timer);
  }, [isActive, currentStep]);

  return (
    <div className="w-full max-w-4xl mx-auto bg-primary-light rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl relative">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 via-transparent to-secondary/5 pointer-events-none" />
      
      <div className="relative z-10 p-8 sm:p-12">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          {/* Interface Side */}
          <div className="w-full lg:w-1/2 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-widest">
              <Volume2 className="h-3 w-3" />
              Live Demo
            </div>
            
            <h3 className="text-3xl sm:text-4xl font-heading font-bold text-white">
              The Voice of <span className="text-accent">Efficiency</span>
            </h3>
            
            <p className="text-txt-light leading-relaxed">
              Experience the ultra-low latency and natural cadence of our custom voice agents. No "robotic" delays—just seamless conversational intelligence.
            </p>

            <div className="pt-4">
              <button
                onClick={() => setIsActive(!isActive)}
                className={`group flex items-center gap-3 px-8 py-4 rounded-2xl font-bold transition-all ${
                  isActive 
                  ? "bg-red-500 text-white shadow-lg shadow-red-500/20" 
                  : "bg-accent text-white shadow-lg shadow-accent/20 hover:scale-[1.02]"
                }`}
              >
                {isActive ? (
                  <>
                    <PhoneOff className="h-5 w-5" />
                    End Demonstration
                  </>
                ) : (
                  <>
                    <Phone className="h-5 w-5 animate-pulse" />
                    Start Live Demo
                  </>
                )}
              </button>
            </div>
            
            <div className="flex items-center gap-4 text-xs text-txt-lighter font-medium">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-6 h-6 rounded-full bg-white/10 border border-primary-light flex items-center justify-center">
                    <CheckCircle2 className="h-3 w-3 text-accent" />
                  </div>
                ))}
              </div>
              <span>Latency: &lt;500ms</span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span>Full CRM Sync</span>
            </div>
          </div>

          {/* Visualizer Side */}
          <div className="w-full lg:w-1/2">
            <div className="bg-black/40 rounded-3xl border border-white/5 p-6 h-[400px] flex flex-col relative overflow-hidden">
              
              {/* Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${isActive ? "bg-green-500 animate-pulse" : "bg-white/20"}`} />
                  <span className="text-sm font-bold text-white uppercase tracking-widest">
                    {isActive ? "Active Call" : "System Standby"}
                  </span>
                </div>
                <div className="text-xs text-txt-lighter font-mono">
                  SF-VOICE-V2.4
                </div>
              </div>

              {/* Chat Container */}
              <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar scroll-smooth">
                <AnimatePresence mode="popLayout">
                  {mockConversation.slice(0, currentStep).map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: msg.role === "bot" ? -20 : 20, y: 10 }}
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      className={`flex items-start gap-3 ${msg.role === "bot" ? "flex-row" : "flex-row-reverse"}`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        msg.role === "bot" ? "bg-accent/20 text-accent" : "bg-white/10 text-white"
                      }`}>
                        {msg.role === "bot" ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                      </div>
                      <div className={`p-3 rounded-2xl text-sm leading-relaxed max-w-[85%] ${
                        msg.role === "bot" ? "bg-accent/10 text-txt-light rounded-tl-none" : "bg-white/5 text-txt-light rounded-tr-none"
                      }`}>
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}
                  
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2 text-accent mt-2"
                    >
                      <div className="flex gap-1">
                        {[0, 1, 2].map(i => (
                          <motion.div
                            key={i}
                            animate={{ scale: [1, 1.5, 1] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                            className="w-1.5 h-1.5 bg-accent rounded-full"
                          />
                        ))}
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest ml-2">Agent Thinking...</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer Visualizer */}
              {isActive && (
                <div className="mt-6 h-12 flex items-center justify-center gap-1">
                  {[...Array(24)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [10, Math.random() * 30 + 10, 10] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.05 }}
                      className="w-1 bg-accent/40 rounded-full"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
