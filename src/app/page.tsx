import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MetricsTicker from "@/components/MetricsTicker";
import ServicesOverview from "@/components/ServicesOverview";
import AIExploreBridge from "@/components/AIExploreBridge";
import ServiceDirectory from "@/components/ServiceDirectory";
import ValueProposition from "@/components/ValueProposition";
import Process from "@/components/Process";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <MetricsTicker />
        <ServicesOverview />
        <AIExploreBridge />
        <ServiceDirectory />
        <ValueProposition />
        <Process />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
