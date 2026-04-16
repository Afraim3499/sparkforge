import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceDirectory from "@/components/ServiceDirectory";
import CTA from "@/components/CTA";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services | SparkForge Studio",
  description: "Explore our full range of digital services including UI/UX design, E-commerce development, CRM implementation, and strategic digital consulting.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* Page Header */}
        <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden bg-primary border-b border-white/5">
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-[128px]" />
          </div>
          
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white font-heading leading-tight mb-6">
              Core Digital <span className="gradient-text">Solutions</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-txt-light leading-relaxed">
              We build specialized digital infrastructure designed to dismantle business bottlenecks and accelerate growth. Explore our full ecosystem of services.
            </p>
          </div>
        </section>

        <ServiceDirectory />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
