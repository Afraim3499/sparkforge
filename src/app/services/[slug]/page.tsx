import { notFound } from "next/navigation";
import { Metadata } from "next";
import { allServices } from "@/constants/services";
import { caseStudies } from "@/constants/case-studies";
import ThreeDIcon from "@/components/ThreeDIcon";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceFAQ from "@/components/ServiceFAQ";
import SectionHeading from "@/components/SectionHeading";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  CheckCircle2, 
  Zap, 
  LayoutGrid, 
  ArrowRight, 
  ArrowLeft, 
  AlertCircle, 
  ShieldCheck,
  Target,
  ExternalLink
} from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allServices.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = allServices.find((s) => s.slug === slug);

  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | SparkForge Studio`,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | Premium Digital Solutions`,
      description: service.shortDescription,
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const serviceIndex = allServices.findIndex((s) => s.slug === slug);
  const service = allServices[serviceIndex];

  if (!service) notFound();

  // Find linked case study
  const linkedCaseStudy = caseStudies.find(cs => 
    cs.tags.some(tag => service.title.toLowerCase().includes(tag.toLowerCase())) ||
    cs.slug.includes(service.slug.replace("ecommerce-", "").replace("-solutions", ""))
  );

  const prevService = allServices[(serviceIndex - 1 + allServices.length) % allServices.length];
  const nextService = allServices[(serviceIndex + 1) % allServices.length];

  // Service Schema JSON-LD
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.shortDescription,
    "provider": {
      "@type": "Organization",
      "name": "SparkForge Studio",
      "url": "https://sparkforgestudio.com"
    }
  };

  return (
    <div className="bg-bg min-h-screen">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      
      {/* Hero Section */}
      <section className="relative py-24 sm:py-36 overflow-hidden border-b border-white/5 bg-gradient-to-b from-primary/20 to-transparent">
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-accent/10 rounded-full blur-[160px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Agency", href: "/#services" },
              { label: service.title, href: `/services/${service.slug}`, active: true },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mt-12">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold mb-8 uppercase tracking-[0.2em]">
                <Zap className="h-3.5 w-3.5" />
                Premium Solution
              </div>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-heading font-bold text-white mb-8 leading-[1] tracking-tight">
                {service.title}
              </h1>
              <p className="text-xl sm:text-2xl text-txt-light mb-10 leading-relaxed font-medium opacity-90">
                {service.longDescription}
              </p>
              <div className="flex flex-wrap gap-5">
                <Link
                  href="/#contact"
                  className="bg-accent hover:bg-accent-dark text-white px-10 py-5 rounded-2xl font-bold transition-all hover:scale-[1.03] hover:shadow-2xl hover:shadow-accent/40 text-lg"
                >
                  Start Your Project
                </Link>
                <a
                  href="#pain-points"
                  className="px-10 py-5 rounded-2xl border border-white/10 text-txt-light hover:text-white hover:border-white/30 transition-all font-semibold flex items-center gap-2"
                >
                  Learn Our Method
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div className="order-1 lg:order-2 flex justify-center lg:justify-end py-10 lg:py-0 scale-110 sm:scale-125 lg:scale-110">
              <ThreeDIcon slug={service.slug} size={120} className="w-64 h-64 sm:w-96 sm:h-96" />
            </div>
          </div>
        </div>
      </section>

      {/* Industry Pain Points Section */}
      <section id="pain-points" className="py-24 sm:py-32 bg-primary-light/5 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">
            {/* Dark Side: Pain Points */}
            <div className="space-y-12">
              <div>
                <span className="text-sm font-bold text-red-500 uppercase tracking-widest mb-4 block text-center lg:text-left">The Industry Friction</span>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight text-center lg:text-left">
                  Addressing the <span className="text-red-500/80">Bottlenecks</span>
                </h2>
              </div>

              <div className="grid gap-6">
                {service.painPoints.map((point, i) => (
                  <div key={i} className="group p-8 rounded-[2rem] bg-red-500/5 border border-red-500/10 hover:border-red-500/30 transition-all">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500 font-bold group-hover:scale-110 transition-transform">
                        <AlertCircle className="h-5 w-5" />
                      </div>
                      <h4 className="text-xl font-bold text-white">{point.title}</h4>
                    </div>
                    <p className="text-txt-light leading-relaxed text-sm lg:text-base">{point.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bright Side: The Forge Solution */}
            <div className="space-y-12">
              <div>
                <span className="text-sm font-bold text-accent uppercase tracking-widest mb-4 block text-center lg:text-left">The Forge Method</span>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight text-center lg:text-left">
                  Precision <span className="gradient-text">Engineering</span>
                </h2>
              </div>

              <div className="grid gap-6">
                {service.solutions.map((sol, i) => (
                  <div key={i} className="group p-8 rounded-[2rem] bg-accent/5 border border-accent/10 hover:border-accent/30 transition-all">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent font-bold group-hover:scale-110 transition-transform">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>
                      <h4 className="text-xl font-bold text-white">{sol.title}</h4>
                    </div>
                    <p className="text-txt-light leading-relaxed text-sm lg:text-base">{sol.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Integration */}
      {linkedCaseStudy && (
        <section className="py-24 sm:py-32 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
             <div className="relative rounded-[3rem] bg-accent/5 border border-accent/20 overflow-hidden p-8 sm:p-16 lg:p-24">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -mr-32 -mt-32" />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                   <div>
                      <div className="inline-flex items-center gap-2 text-accent text-sm font-bold uppercase tracking-widest mb-6">
                         <Target className="h-4 w-4" />
                         Real-World Outcome
                      </div>
                      <h2 className="text-3xl sm:text-5xl font-heading font-bold text-white mb-8 leading-tight">
                         {linkedCaseStudy.title}
                      </h2>
                      <p className="text-lg text-txt-light mb-10 leading-relaxed">
                         {linkedCaseStudy.challenge}
                      </p>
                      
                      <div className="grid grid-cols-2 gap-8 mb-10">
                         {linkedCaseStudy.stats.map((stat, i) => (
                            <div key={i}>
                               <p className="text-accent text-2xl font-bold">{stat.value}</p>
                               <p className="text-txt-lighter text-[10px] uppercase font-bold tracking-widest mt-1">{stat.label}</p>
                            </div>
                         ))}
                      </div>

                      <Link 
                        href={`/work/${linkedCaseStudy.slug}`}
                        className="inline-flex items-center gap-2 text-white font-bold text-sm uppercase tracking-widest hover:gap-4 transition-all"
                      >
                         Read Technical Case <ArrowRight className="h-4 w-4 text-accent" />
                      </Link>
                   </div>
                   <div className="relative aspect-video bg-black/40 rounded-3xl border border-white/5 overflow-hidden flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-700">
                       <span className="text-white/10 font-heading text-4xl font-bold italic tracking-tighter">{linkedCaseStudy.client}</span>
                   </div>
                </div>
             </div>
          </div>
        </section>
      )}

      {/* Strategic Partnership Section */}
      <section className="py-24 bg-primary text-center relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-accent/10 border border-accent/20 mb-10">
            <ShieldCheck className="h-10 w-10 text-accent" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-white mb-8 leading-tight">
            An Outstanding Partner for Your Business
          </h2>
          <p className="text-xl sm:text-2xl text-txt-light leading-relaxed font-light italic opacity-90 px-4 mb-12">
            "{service.partnerPositioning}"
          </p>
          <div className="flex justify-center items-center gap-4 text-xs font-bold text-accent uppercase tracking-[0.4em]">
             <div className="h-px w-8 bg-accent/30" />
             SparkForge Agency
             <div className="h-px w-8 bg-accent/30" />
          </div>
        </div>
      </section>

      {/* Benefits & Features Grid */}
      <section id="features" className="py-24 sm:py-32 bg-bg border-y border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="The Edge"
            title="Strategic Details &"
            highlight="Capabilities"
            subtitle="Deep-dive into the technical execution and measurable outcomes we provide."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
            <div className="space-y-8">
              <h3 className="text-2xl font-heading font-bold text-white flex items-center gap-3">
                <LayoutGrid className="h-6 w-6 text-accent" />
                Technical Capabilities
              </h3>
              <div className="grid gap-4">
                {service.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-accent/20 transition-colors group">
                    <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <p className="text-white/80 font-semibold">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8 p-8 sm:p-12 rounded-[2.5rem] bg-primary-light border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-accent/10 transition-colors" />
              <h3 className="text-2xl font-heading font-bold text-white mb-8">Executive Outcomes</h3>
              <ul className="space-y-6">
                {service.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <p className="text-white text-lg font-medium leading-tight">{benefit}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <ServiceFAQ faqs={service.faqs} />

      {/* Inter-pagination Linking */}
      <section className="py-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8 p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-accent/20 transition-all">
            <Link 
              href={`/services/${prevService.slug}`}
              className="group flex items-center gap-4 text-left"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-accent/20 text-txt-lighter group-hover:text-accent transition-all">
                <ArrowLeft className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] text-txt-lighter uppercase tracking-widest font-bold mb-1">Previous Service</p>
                <p className="text-white font-bold group-hover:text-accent transition-colors truncate max-w-[200px]">{prevService.title}</p>
              </div>
            </Link>

            <div className="hidden sm:block h-12 w-px bg-white/10" />

            <Link 
              href={`/services/${nextService.slug}`}
              className="group flex items-center gap-4 text-right"
            >
              <div className="text-right">
                <p className="text-[10px] text-txt-lighter uppercase tracking-widest font-bold mb-1">Next Service</p>
                <p className="text-white font-bold group-hover:text-accent transition-colors truncate max-w-[200px]">{nextService.title}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-accent/20 text-txt-lighter group-hover:text-accent transition-all">
                <ArrowRight className="h-5 w-5" />
              </div>
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
