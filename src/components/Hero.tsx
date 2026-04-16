"use client";

import { motion } from "framer-motion";
import { Flame, ArrowRight, ChevronDown, Sparkles, LayoutDashboard } from "lucide-react";
import SparkForgeLogo from "./SparkForgeLogo";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary"
    >
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-[128px] animate-float" />
        <div
          className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/10 rounded-full blur-[128px] animate-float"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[200px]"
        />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 sm:py-40">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 sm:mb-8"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
              <Flame className="h-3.5 w-3.5" fill="currentColor" />
              Full-Service Digital Agency & Specialized AI Labs
            </span>
          </motion.div>

          {/* 3D Split Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
            className="relative group w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-6 sm:mb-8 cursor-pointer perspective-1000"
          >
            {/* Top/Back Layer (White/Light highlight) */}
            <SparkForgeLogo 
              className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:-translate-x-3 group-hover:-translate-y-4 opacity-0 group-hover:opacity-40" 
              color="#FFE4D6" 
              flameColor="#FFF3E5" 
            />
            {/* Bottom Layer (Deep Red shadow) */}
            <SparkForgeLogo 
              className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:translate-x-3 group-hover:translate-y-4 opacity-0 group-hover:opacity-80" 
              color="#E60000" 
              flameColor="#B30000" 
            />
            {/* Main/Center Layer */}
            <SparkForgeLogo 
              className="absolute inset-0 h-full w-full transition-all duration-500 ease-out z-10 drop-shadow-[0_0_15px_rgba(255,90,0,0.6)] group-hover:drop-shadow-[0_0_25px_rgba(255,90,0,0.9)]" 
            />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight max-w-5xl"
          >
            Build Digital Experiences
            <br />
            & <span className="gradient-text">Agentic Workflows</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-txt-light max-w-2xl leading-relaxed"
          >
            We help businesses gain clarity, build trust, and grow through
            premium digital solutions and breakthrough AI implementation.
          </motion.p>

          {/* CTA buttons - The Two Paths */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-5 sm:gap-6"
          >
            {/* Path 1: Agency */}
            <a
              href="#services"
              className="group relative inline-flex items-center gap-3 bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.02] text-lg w-full sm:w-auto overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-12 h-12 bg-white/5 rounded-full -mr-6 -mt-6 blur-2xl group-hover:bg-white/10 transition-colors" />
              <LayoutDashboard className="h-5 w-5 text-txt-light group-hover:text-white transition-colors" />
              <span>Explore Agency</span>
            </a>

            {/* Path 2: AI Labs */}
            <Link
              href="/ai"
              className="group relative inline-flex items-center gap-3 bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-accent/40 hover:scale-[1.05] text-lg w-full sm:w-auto overflow-hidden ml-0 sm:ml-2"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-white/20 rounded-full -mr-8 -mt-8 blur-2xl group-hover:bg-white/30 transition-colors" />
              <Sparkles className="h-5 w-5 fill-white/20" />
              <span>SparkForge AI</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-14 sm:mt-20 flex flex-col items-center gap-3"
          >
            <p className="text-xs text-txt-lighter uppercase tracking-widest font-medium">
              Digital Excellence · AI Innovation · Practical Execution
            </p>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="mt-8 sm:mt-12"
          >
            <a
              href="#metrics"
              aria-label="Scroll to metrics"
              className="flex flex-col items-center gap-1 text-txt-lighter hover:text-accent transition-colors"
            >
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="h-5 w-5" />
              </motion.div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
