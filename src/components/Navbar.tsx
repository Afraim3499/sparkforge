"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Flame, ChevronDown, Sparkles, LayoutDashboard } from "lucide-react";
import SparkForgeLogo from "./SparkForgeLogo";
import { allServices } from "@/constants/services";
import { aiServices } from "@/constants/ai-services";
import Link from "next/link";

const navLinks = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isAgencyOpen, setIsAgencyOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [isMobileAgencyOpen, setIsMobileAgencyOpen] = useState(false);
  const [isMobileAIOpen, setIsMobileAIOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#120804]/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-accent/10"
            : "bg-transparent"
        }`}
      >
        <nav
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
          aria-label="Primary navigation"
        >
          <div className="flex h-16 sm:h-20 items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 group"
              aria-label="SparkForge Studio - Home"
            >
              <div className="relative">
                <SparkForgeLogo className="h-7 w-7 sm:h-8 sm:w-8 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <span className="font-heading text-lg sm:text-xl font-bold text-white tracking-tight">
                Spark
                <span className="text-accent">Forge</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              
              {/* Agency Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsAgencyOpen(true)}
                onMouseLeave={() => setIsAgencyOpen(false)}
              >
                <button
                  className={`inline-flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isAgencyOpen ? "text-white" : "text-txt-light hover:text-white"
                  }`}
                >
                  <LayoutDashboard className="h-4 w-4 mr-1 opacity-70" />
                  Digital Agency
                  <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isAgencyOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {isAgencyOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 pt-4"
                    >
                      <div className="bg-primary-light border border-white/10 rounded-2xl shadow-2xl p-6 w-[600px] grid grid-cols-2 gap-2 backdrop-blur-xl">
                        {allServices.map((service) => {
                          const Icon = service.icon;
                          return (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                              onClick={() => setIsAgencyOpen(false)}
                            >
                              <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                                <Icon className="h-4 w-4" />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-white group-hover:text-accent transition-colors">{service.title}</p>
                                <p className="text-xs text-txt-lighter line-clamp-1">{service.shortDescription}</p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* AI Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsAIOpen(true)}
                onMouseLeave={() => setIsAIOpen(false)}
              >
                <button
                  className={`inline-flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isAIOpen ? "text-white" : "text-txt-light hover:text-white"
                  }`}
                >
                  <Sparkles className="h-4 w-4 mr-1 text-accent" />
                  SparkForge AI
                  <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isAIOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {isAIOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 pt-4"
                    >
                      <div className="bg-primary-light border border-white/10 rounded-2xl shadow-2xl p-6 w-[500px] grid grid-cols-1 gap-1 backdrop-blur-xl">
                        <div className="px-3 pb-2 mb-2 border-b border-white/5">
                          <p className="text-xs font-bold text-accent uppercase tracking-[0.2em]">The AI Lab</p>
                        </div>
                        {aiServices.map((service) => {
                          const Icon = service.icon;
                          return (
                            <Link
                              key={service.slug}
                              href={`/ai/${service.slug}`}
                              className="flex items-start gap-3 p-4 rounded-xl hover:bg-accent/5 border border-transparent hover:border-accent/10 transition-all group"
                              onClick={() => setIsAIOpen(false)}
                            >
                              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                                <Icon className="h-5 w-5" />
                              </div>
                              <div>
                                <p className="text-sm font-bold text-white group-hover:text-accent transition-colors">{service.title}</p>
                                <p className="text-xs text-txt-lighter mt-1 leading-relaxed">{service.shortDescription}</p>
                              </div>
                            </Link>
                          );
                        })}
                        <Link 
                          href="/ai"
                          className="mt-2 p-3 text-center text-xs font-bold text-white bg-accent/20 rounded-xl hover:bg-accent transition-colors"
                          onClick={() => setIsAIOpen(false)}
                        >
                          Explore Information Hub
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-sm font-medium text-txt-light hover:text-white transition-colors duration-200 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-3/4 rounded-full" />
                </Link>
              ))}
              <Link
                href="/#contact"
                className="ml-4 inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-accent/25 hover:scale-[1.02]"
              >
                <Flame className="h-4 w-4" />
                Book a Consultation
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden p-2 text-txt-light hover:text-white transition-colors"
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileOpen}
            >
              {isMobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-80 bg-primary border-l border-white/5 md:hidden overflow-y-auto"
            >
              <div className="flex flex-col h-full p-6">
                <div className="flex justify-end mb-8">
                  <button
                    onClick={() => setIsMobileOpen(false)}
                    className="p-2 text-txt-light hover:text-white"
                    aria-label="Close menu"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
                
                <div className="flex flex-col gap-1">
                  
                  {/* Mobile Agency Accordion */}
                  <div className="mb-2">
                    <button
                      onClick={() => setIsMobileAgencyOpen(!isMobileAgencyOpen)}
                      className="w-full flex items-center justify-between text-lg font-medium text-txt-light hover:text-white py-3 px-4 rounded-lg hover:bg-white/5 transition-all text-left"
                    >
                      <span className="flex items-center gap-2">
                        <LayoutDashboard className="h-5 w-5 opacity-60" />
                        Digital Agency
                      </span>
                      <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${isMobileAgencyOpen ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {isMobileAgencyOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-11 pr-2 space-y-1 mt-1"
                        >
                          {allServices.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              onClick={() => setIsMobileOpen(false)}
                              className="block py-2.5 px-3 text-sm text-txt-lighter hover:text-accent rounded-lg hover:bg-accent/5 transition-all"
                            >
                              {service.title}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Mobile AI Accordion */}
                  <div className="mb-2">
                    <button
                      onClick={() => setIsMobileAIOpen(!isMobileAIOpen)}
                      className="w-full flex items-center justify-between text-lg font-medium text-accent hover:text-accent-light py-3 px-4 rounded-lg bg-accent/5 hover:bg-accent/10 transition-all text-left"
                    >
                      <span className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5" />
                        SparkForge AI
                      </span>
                      <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${isMobileAIOpen ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {isMobileAIOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-11 pr-2 space-y-1 mt-1"
                        >
                          {aiServices.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/ai/${service.slug}`}
                              onClick={() => setIsMobileOpen(false)}
                              className="block py-2.5 px-3 text-sm text-txt-lighter hover:text-accent rounded-lg hover:bg-accent/5 transition-all"
                            >
                              {service.title}
                            </Link>
                          ))}
                          <Link 
                            href="/ai"
                            className="block py-3 px-3 text-xs font-bold text-accent uppercase tracking-widest mt-2"
                            onClick={() => setIsMobileOpen(false)}
                          >
                            Explore AI Hub →
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileOpen(false)}
                        className="text-lg font-medium text-txt-light hover:text-white py-3 px-4 rounded-lg hover:bg-white/5 transition-all block"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-8 pb-6">
                  <Link
                    href="/#contact"
                    onClick={() => setIsMobileOpen(false)}
                    className="flex items-center justify-center gap-2 w-full bg-accent hover:bg-accent-dark text-white font-semibold py-3 rounded-full transition-all"
                  >
                    <Flame className="h-4 w-4" />
                    Book a Consultation
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
