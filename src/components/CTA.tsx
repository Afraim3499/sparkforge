"use client";

import { motion } from "framer-motion";
import { Flame, ArrowRight, MessageCircle } from "lucide-react";
import SparkForgeLogo from "./SparkForgeLogo";

export default function CTA() {
  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-bg overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative bg-primary rounded-3xl p-8 sm:p-12 md:p-16 text-center overflow-hidden"
        >
          {/* Inner gradient accents */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] pointer-events-none" />

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          />

          <div className="relative z-10">
            {/* Spark icon */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 pulse-glow"
            >
              <SparkForgeLogo className="h-14 w-14" />
            </motion.div>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-4">
              Let&apos;s Build{" "}
              <span className="gradient-text">Together</span>
            </h2>

            <p className="text-txt-light text-base sm:text-lg max-w-lg mx-auto leading-relaxed mb-8">
              If your brand feels unclear, your website feels weak, or your
              customer process feels messy — we can help you fix the right
              things in the right order.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="mailto:hello@sparkforgestudio.com?subject=Strategic Consultation Request"
                className="group inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-accent/25 hover:scale-[1.02] text-base"
              >
                <Flame className="h-4 w-4" />
                Schedule a Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="mailto:hello@sparkforgestudio.com"
                className="inline-flex items-center gap-2 text-txt-light hover:text-white font-medium px-7 py-3.5 rounded-full border border-white/10 hover:border-white/25 transition-all duration-300 hover:bg-primary-light/5 text-base"
              >
                <MessageCircle className="h-4 w-4" />
                Get in Touch
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
