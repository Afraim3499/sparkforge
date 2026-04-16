export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  category: "Agency" | "AI";
  tags: string[];
  thumbnail: string;
  heroImage: string;
  stats: { label: string; value: string }[];
  challenge: string;
  solution: string;
  outcome: string;
  featured?: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "nexus-e-commerce-overhaul",
    title: "Revolutionizing Direct-to-Consumer Growth",
    client: "Nexus Apparel",
    category: "Agency",
    tags: ["UI/UX Design", "Custom E-commerce", "Performance Optimization"],
    thumbnail: "/work/nexus-thumb.jpg",
    heroImage: "/work/nexus-hero.jpg",
    stats: [
      { label: "Revenue Increase", value: "+215%" },
      { label: "Load Speed", value: "0.8s" },
      { label: "Conv. Rate", value: "+42%" }
    ],
    challenge: "Nexus was struggling with a legacy platform that offered poor mobile performance and a fragmented checkout experience, leading to high cart abandonment.",
    solution: "We engineered a custom headless commerce solution using Next.js, focusing on a mobile-first 'cinematic' shopping experience with instant page transitions.",
    outcome: "Nexus saw an immediate jump in mobile revenue and a significant reduction in customer support inquiries regarding checkout issues.",
    featured: true
  },
  {
    slug: "automated-lead-foundry",
    title: "Autonomous Sales Pipeline Engineering",
    client: "Global SaaS Corp",
    category: "AI",
    tags: ["AI Automation", "Agentic Workflows", "CRM Sync"],
    thumbnail: "/work/saas-thumb.jpg",
    heroImage: "/work/saas-hero.jpg",
    stats: [
      { label: "Lead Response", value: "< 2min" },
      { label: "FTE Savings", value: "4.5" },
      { label: "Pipeline Velocity", value: "+120%" }
    ],
    challenge: "The client's sales team was spending 40% of their day manually researching leads and qualifying them through fragmented data sources.",
    solution: "We deployed a SparkForge AI multi-agent system that autonomously researches inbound leads, scores them against ICP data, and drafts personalized sequences in HubSpot.",
    outcome: "The sales team now only touches qualified buyers, resulting in a doubled conversion rate from lead to demo.",
    featured: true
  },
  {
    slug: "voice-agent-deployment",
    title: "24/7 Conversational AI Support",
    client: "Prime Medical Group",
    category: "AI",
    tags: ["Voice AI", "LLM Fine-tuning", "Healthcare"],
    thumbnail: "/work/medical-thumb.jpg",
    heroImage: "/work/medical-hero.jpg",
    stats: [
      { label: "Calls Handled", value: "10k+" },
      { label: "Patient Satisfaction", value: "4.8/5" },
      { label: "Wait Time", value: "0.0s" }
    ],
    challenge: "Prime Medical faced overwhelming call volumes during peak hours, leading to missed appointments and patient frustration.",
    solution: "We integrated a sub-500ms latency voice agent capable of handling complex scheduling, rescheduling, and insurance validation calls.",
    outcome: "An 85% reduction in manned call center volume and a zero-miss rate for high-priority appointment inquiries.",
    featured: true
  },
  {
    slug: "enterprise-crm-refactoring",
    title: "Streamlining Multi-Region Operations",
    client: "Vanguard Logistics",
    category: "Agency",
    tags: ["CRM Implementation", "Business Strategy", "Internal Tools"],
    thumbnail: "/work/logistics-thumb.jpg",
    heroImage: "/work/logistics-hero.jpg",
    stats: [
      { label: "Process Time", value: "-60%" },
      { label: "Data Accuracy", value: "99.9%" },
      { label: "User Adoption", value: "100%" }
    ],
    challenge: "Vanguard's data was spread across 12 different regional spreadsheets, making global reporting and real-time logistics tracking impossible.",
    solution: "We unified their global operations into a custom-tailored Salesforce instance with specialized dashboards for each regional manager.",
    outcome: "Leadership now has real-time visibility into all global shipments, reducing operational friction and enabling faster strategic pivots."
  },
  {
    slug: "gourmet-ai-bookings",
    title: "Zero-Miss Reservation Engineering",
    client: "Culina Group",
    category: "AI",
    tags: ["Restaurant AI", "Voice Booking", "POS Integration"],
    thumbnail: "/work/restaurant-thumb.jpg",
    heroImage: "/work/restaurant-hero.jpg",
    stats: [
      { label: "Phone Capture", value: "100%" },
      { label: "Revenue Bump", value: "+18%" },
      { label: "Staff Efficiency", value: "+25%" }
    ],
    challenge: "Culina Group was losing an estimated $12k/month due to unanswered calls during peak service hours and manual reservation errors.",
    solution: "We deployed a specialized AI Voice Agent integrated with OpenTable that handle 100% of phone inquiries and bookings without human intervention.",
    outcome: "The group reported a complete elimination of missed booking opportunities and a significant improvement in floor staff focus during high-stress shifts.",
    featured: false
  },
  {
    slug: "salon-loyalty-engine",
    title: "Automated Beauty Re-booking Loop",
    client: "Luxe Glow Salons",
    category: "AI",
    tags: ["Salon AI", "Predictive Scheduling", "Retention"],
    thumbnail: "/work/salon-thumb.jpg",
    heroImage: "/work/salon-hero.jpg",
    stats: [
      { label: "Re-book Rate", value: "+32%" },
      { label: "Direct Revenue", value: "$45k+" },
      { label: "No-shows", value: "-90%" }
    ],
    challenge: "Luxe Glow struggled with inconsistent client return cycles, with many customers waiting 10-12 weeks between services instead of the optimal 6-8.",
    solution: "A predictive AI engine was built to analyze client habits and send hyper-personalized autonomous SMS re-booking prompts exactly at the 6-week mark.",
    outcome: "By tightening the return loop, Luxe Glow saw a massive increase in annual revenue per client and a near-total reduction in no-show incidents.",
    featured: false
  },
  {
    slug: "retail-local-SEO-automation",
    title: "Hyper-Local Market Dominance",
    client: "Urban Boutique Co.",
    category: "AI",
    tags: ["Retail AI", "Local SEO", "Inventory Forecast"],
    thumbnail: "/work/retail-thumb.jpg",
    heroImage: "/work/retail-hero.jpg",
    stats: [
      { label: "Local Reach", value: "+400%" },
      { label: "Stock-outs", value: "-75%" },
      { label: "In-store Traffic", value: "+55%" }
    ],
    challenge: "Urban Boutique had the right products but was invisible on Google Maps for local product-specific searches, losing traffic to major big-box retailers.",
    solution: "We implemented an AI-driven Local Visibility engine that automatically synced store inventory with Google Merchant Center and optimized local SEO entities daily.",
    outcome: "Urban Boutique became the #1 result for local 'product-near-me' searches, driving a surge in qualified foot traffic and clearing stagnant inventory faster.",
    featured: false
  }
];
