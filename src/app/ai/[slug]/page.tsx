import { notFound } from "next/navigation";
import { Metadata } from "next";
import { aiServices } from "@/constants/ai-services";
import { caseStudies } from "@/constants/case-studies";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceFAQ from "@/components/ServiceFAQ";
import SectionHeading from "@/components/SectionHeading";
import VoiceAgentDemo from "@/components/VoiceAgentDemo";
import AutomationVisualizer from "@/components/AutomationVisualizer";
import { 
  CheckCircle2, 
  Zap, 
  Workflow, 
  ArrowRight, 
  ArrowLeft, 
  AlertCircle, 
  ShieldCheck, 
  Sparkles,
  Bot,
  ExternalLink,
  Target
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return aiServices.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = aiServices.find((s) => s.slug === slug);

  if (!service) return { title: "AI Service Not Found" };

  return {
    title: `${service.title} | SparkForge AI Lab`,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | Proprietary Intelligence Solutions`,
      description: service.shortDescription,
    },
  };
}

export default async function AIServicePage({ params }: PageProps) {
  const { slug } = await params;
  const serviceIndex = aiServices.findIndex((s) => s.slug === slug);
  const service = aiServices[serviceIndex];

  if (!service) notFound();

  // Find linked case study
  const linkedCaseStudy = caseStudies.find(cs => 
    cs.tags.some(tag => service.title.toLowerCase().includes(tag.toLowerCase().replace(" AI", ""))) ||
    cs.slug.includes(service.slug.replace("ai-for-", ""))
  );

  const prevService = aiServices[(serviceIndex - 1 + aiServices.length) % aiServices.length];
  const nextService = aiServices[(serviceIndex + 1) % aiServices.length];

  // Schema JSON-LD
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.shortDescription,
    "provider": {
       "@type": "Organization",
       "name": "SparkForge Studio",
       "url": "https://sparkforgestudio.com"
    },
    "serviceType": "Artificial Intelligence Consulting",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": service.title,
      "itemListElement": service.features.map((f, i) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": f
        }
      }))
    }
  };

  return (
    <div className="bg-primary min-h-screen">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-48 sm:pb-32 overflow-hidden border-b border-white/5 bg-gradient-to-b from-accent/5 to-transparent">
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[160px] -mr-96 -mt-96" />
          <div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
              backgroundSize: "30px 30px"
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "AI Lab", href: "/ai" },
              { label: service.title, href: `/ai/${service.slug}`, active: true },
            ]}
          />

          <div className="max-w-4xl mt-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-bold mb-8 uppercase tracking-[0.2em]">
              <Sparkles className="h-3.5 w-3.5" />
              Intelligence Layer
            </div>
            
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-heading font-bold text-white mb-8 leading-[1] tracking-tight">
              {service.title.split(' ').map((word, i) => (
                <span key={i} className={i === service.title.split(' ').length - 1 ? "gradient-text" : ""}>
                   {word}{' '}
                </span>
              ))}
            </h1>
            
            <p className="text-xl sm:text-2xl text-txt-light mb-12 leading-relaxed font-medium">
              {service.longDescription}
            </p>

            <div className="flex flex-wrap gap-6">
              <Link
                href="/#contact"
                className="bg-accent hover:bg-accent-dark text-white px-10 py-5 rounded-2xl font-bold transition-all hover:scale-[1.03] shadow-2xl shadow-accent/20 text-lg flex items-center gap-2"
              >
                Schedule AI Audit <ArrowRight className="h-5 w-5" />
              </Link>
              <div className="flex items-center gap-4 text-white/40 text-sm font-bold uppercase tracking-widest px-6 italic">
                Proprietary Architecture
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tension & Flow (Pain/Solution) */}
      <section className="py-24 sm:py-32 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
             {/* Pain Points */}
             <div className="space-y-10">
                <div className="pb-8 border-b border-white/5">
                   <h2 className="text-3xl font-heading font-bold text-white mb-4">Structural Friction</h2>
                   <p className="text-txt-light">The legacy bottlenecks holding back your operational speed.</p>
                </div>
                <div className="space-y-6">
                   {service.painPoints.map((point, i) => (
                     <div key={i} className="flex gap-4 p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                        <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500 flex-shrink-0">
                           <AlertCircle className="h-5 w-5" />
                        </div>
                        <div>
                           <h4 className="text-white font-bold mb-1">{point.title}</h4>
                           <p className="text-sm text-txt-lighter leading-relaxed">{point.description}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>

             {/* Solutions */}
             <div className="space-y-10">
                <div className="pb-8 border-b border-accent/20">
                   <h2 className="text-3xl font-heading font-bold text-white mb-4">The AI Forge Flow</h2>
                   <p className="text-txt-light">Engineering clarity and scale through agentic implementation.</p>
                </div>
                <div className="space-y-6">
                   {service.solutions.map((sol, i) => (
                     <div key={i} className="flex gap-4 p-6 rounded-2xl bg-accent/5 border border-accent/10">
                        <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center text-accent flex-shrink-0">
                           <CheckCircle2 className="h-5 w-5" />
                        </div>
                        <div>
                           <h4 className="text-white font-bold mb-1">{sol.title}</h4>
                           <p className="text-sm text-txt-lighter leading-relaxed">{sol.description}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Interactive Demonstration (Conditional) */}
      <section className="py-24 sm:py-32 bg-bg-dark/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
           <SectionHeading
             badge="Proof"
             title="Interactive"
             highlight="Capability Demo"
             subtitle="Witness the logic and speed of our implementations in real-time."
           />
           {(slug === 'ai-voice-agents' || slug.includes('restaurant') || slug.includes('salon')) ? (
              <VoiceAgentDemo />
           ) : (
              <AutomationVisualizer />
           )}
        </div>
      </section>

      {/* Linked Case Study */}
      {linkedCaseStudy && (
        <section className="py-24 sm:py-32 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
             <div className="relative rounded-[3rem] bg-accent/5 border border-accent/20 overflow-hidden p-8 sm:p-16 lg:p-24">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -mr-32 -mt-32" />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                   <div>
                      <div className="inline-flex items-center gap-2 text-accent text-sm font-bold uppercase tracking-widest mb-6">
                         <Target className="h-4 w-4" />
                         Real-World Scenario
                      </div>
                      <h2 className="text-3xl sm:text-5xl font-heading font-bold text-white mb-8">
                         {linkedCaseStudy.title}
                      </h2>
                      <p className="text-lg text-txt-light mb-10 leading-relaxed">
                         {linkedCaseStudy.challenge}
                      </p>
                      
                      <div className="grid grid-cols-2 gap-8 mb-10">
                         {linkedCaseStudy.stats.map((stat, i) => (
                            <div key={i}>
                               <p className="text-accent text-2xl font-bold">{stat.value}</p>
                               <p className="text-txt-lighter text-xs uppercase font-bold tracking-widest mt-1">{stat.label}</p>
                            </div>
                         ))}
                      </div>

                      <Link 
                        href={`/work/${linkedCaseStudy.slug}`}
                        className="inline-flex items-center gap-2 text-white font-bold text-sm uppercase tracking-widest hover:gap-4 transition-all"
                      >
                         Read Full Technical Case <ArrowRight className="h-4 w-4 text-accent" />
                      </Link>
                   </div>
                   <div className="relative aspect-video bg-black/40 rounded-3xl border border-white/5 overflow-hidden flex items-center justify-center">
                       <span className="text-white/20 font-bold italic text-3xl">{linkedCaseStudy.client} Case</span>
                   </div>
                </div>
             </div>
          </div>
        </section>
      )}

      {/* Benefits & Capabilities */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-3xl font-heading font-bold text-white mb-8 flex items-center gap-3">
                    <Bot className="h-8 w-8 text-accent" />
                    Technical Capabilities
                 </h2>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.features.map((f, i) => (
                       <div key={i} className="p-5 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3">
                          <Zap className="h-4 w-4 text-accent" />
                          <span className="text-sm font-medium text-white/80">{f}</span>
                       </div>
                    ))}
                 </div>
              </div>
              <div>
                 <h3 className="text-3xl font-heading font-bold text-white mb-8">Executive Outcomes</h3>
                 <div className="space-y-4">
                    {service.benefits.map((b, i) => (
                       <div key={i} className="flex items-center gap-4">
                          <div className="w-2 h-2 rounded-full bg-accent" />
                          <p className="text-txt-light font-medium">{b}</p>
                       </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Strategic Partnership (The Moat) */}
      <section className="py-24 sm:py-32 bg-primary-light">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
             <div className="w-20 h-20 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-8">
                <ShieldCheck className="h-10 w-10 text-accent" />
             </div>
             <p className="text-2xl sm:text-3xl text-white font-medium italic leading-relaxed mb-8">
                "{service.partnerPositioning}"
             </p>
             <div className="flex items-center justify-center gap-4 text-xs font-bold text-accent uppercase tracking-[0.4em]">
                <div className="h-px w-8 bg-accent/30" />
                SparkForge AI Lab
                <div className="h-px w-8 bg-accent/30" />
             </div>
          </div>
      </section>

      {/* FAQ */}
      <ServiceFAQ faqs={service.faqs} />

      {/* Inter-pagination */}
      <section className="py-20 border-t border-white/5 bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8 p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-accent/20 transition-all">
            <Link 
              href={`/ai/${prevService.slug}`}
              className="flex items-center gap-4 text-left group"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-accent/20 transition-all">
                <ArrowLeft className="h-5 w-5 text-txt-lighter group-hover:text-accent" />
              </div>
              <div>
                <p className="text-[10px] text-txt-lighter uppercase tracking-widest font-bold mb-1">Previous Lab</p>
                <p className="text-white font-bold group-hover:text-accent transition-colors">{prevService.title}</p>
              </div>
            </Link>

            <div className="hidden sm:block h-12 w-px bg-white/10" />

            <Link 
              href={`/ai/${nextService.slug}`}
              className="flex items-center gap-4 text-right group"
            >
              <div className="text-right">
                <p className="text-[10px] text-txt-lighter uppercase tracking-widest font-bold mb-1">Next Lab</p>
                <p className="text-white font-bold group-hover:text-accent transition-colors">{nextService.title}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-accent/20 transition-all">
                <ArrowRight className="h-5 w-5 text-txt-lighter group-hover:text-accent" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
