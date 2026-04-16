import { 
  Bot, 
  Settings2, 
  Mic2, 
  LineChart,
  Cpu,
  Workflow,
  Sparkles,
  Search,
  UtensilsCrossed,
  Scissors,
  Store
} from "lucide-react";
import { LucideIcon } from "lucide-react";

export interface AIServiceDetail {
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  icon: LucideIcon;
  features: string[];
  useCases: string[];
  benefits: string[];
  painPoints: { title: string; description: string }[];
  solutions: { title: string; description: string }[];
  faqs: { q: string; a: string }[];
  partnerPositioning: string;
}

export const aiServices: AIServiceDetail[] = [
  {
    slug: "ai-automation",
    title: "AI Workflow Automation",
    tagline: "Unleash Efficiency with Agentic Workflows",
    shortDescription: "Automate complex, multi-step business processes using agentic workflows that think and act like your best employees.",
    longDescription: "We don't just automate simple tasks; we build 'Agentic Workflows'—autonomous systems that can make decisions, handle exceptions, and collaborate across your entire software stack. From automated lead research to complex document processing, we turn operational bottlenecks into self-running engines.",
    icon: Workflow,
    features: [
      "Multi-Agent Orchestration",
      "Autonomous Lead Qualification",
      "Dynamic Document Processing",
      "Cross-Platform Tool Integration",
      "Self-Healing Error Logic"
    ],
    useCases: [
      "Automated Sales Prospecting",
      "Real-time Inventory Rebalancing",
      "Instant Loan/Application Processing",
      "Automated Financial Reconciliation"
    ],
    benefits: [
      "80% reduction in manual data tasks",
      "24/7 operational capability without burnout",
      "Zero-latency response to customer events",
      "Massive scalability without hiring overhead"
    ],
    painPoints: [
      { title: "Manual Bottlenecks", description: "Your staff spends hours on repetitive copy-paste tasks instead of high-value work." },
      { title: "Human Error", description: "Inconsistent data entry and missed steps in complex workflows are costing you revenue." },
      { title: "Scalability Ceiling", description: "You can't grow because every new client requires a new linear hire." }
    ],
    solutions: [
      { title: "Task-Specific Agents", description: "We deploy specialized AI agents that own specific outcomes, not just steps." },
      { title: "Intelligent Routing", description: "Data flows exactly where it needs to go, transformed and validated automatically." },
      { title: "Outcome-Driven Logic", description: "Our automations are focused on the final result, ensuring 100% accuracy." }
    ],
    faqs: [
      { q: "How safe is it to automate core business logic?", a: "Highly safe. We implement 'Human-in-the-Loop' protocols for sensitive tasks, ensuring AI handles the repetitive execution while humans maintain strategic control." },
      { q: "Can the AI handle unexpected edge cases?", a: "Yes. Our agentic workflows are designed to flag anomalies and route them to human experts for resolution, learning from each interaction." }
    ],
    partnerPositioning: "The ultimate technical leverage for businesses looking to scale without linear head-count growth."
  },
  {
    slug: "ai-implementation",
    title: "Enterprise AI Implementation",
    tagline: "Build Your Own Proprietary Intelligence",
    shortDescription: "Integrate Large Language Models (LLMs) into your core business systems with secure RAG architecture.",
    longDescription: "Future-proof your business by building proprietary intelligence. We specialize in RAG (Retrieval-Augmented Generation) architectures that allow your company to 'talk' to its own data securely. We help you move from generic AI tools to a custom-built technical moat that keeps you ahead of the competition.",
    icon: Cpu,
    features: [
      "Custom RAG (Retrieval-Augmented Generation)",
      "Secure Vector Database Setup",
      "Proprietary Data Fine-Tuning",
      "Enterprise Privacy Compliance",
      "On-Premise & Cloud LLM Deployment"
    ],
    useCases: [
      "Internal Knowledge Management Bots",
      "Automated Legal & Compliance Review",
      "Custom Content Generation Engines",
      "Predictive Market Trend Analysis"
    ],
    benefits: [
      "Instant access to company-wide intelligence",
      "Enhanced security for sensitive business data",
      "Drastic reduction in information silos",
      "High-speed decision making for leadership"
    ],
    painPoints: [
      { title: "Knowledge Silos", description: "Critical business info is buried in PDFs and emails, inaccessible to the team." },
      { title: "Data Security Fears", description: "You want to use AI but are afraid of leaking sensitive data to public models." },
      { title: "Technological Inertia", description: "Your competitors are using AI to outpace you, and you don't have a roadmap." }
    ],
    solutions: [
      { title: "Isolated AI Environments", description: "We build secure, private-cloud AI clusters where your data never leaves your control." },
      { title: "Structured Knowledge Hubs", description: "Turning your unstructured data into a searchable, intelligent vector database." },
      { title: "Custom Prompt Engineering", description: "Optimizing AI models to speak precisely in your brand voice and industry jargon." }
    ],
    faqs: [
      { q: "Do our company secrets train external models?", a: "No. We use Enterprise-tier APIs and VPC-hosted models that ensure zero data leakage to public training sets." },
      { q: "How long does a typical implementation take?", a: "A production-ready RAG system usually takes 4-8 weeks from data ingestion to final testing." }
    ],
    partnerPositioning: "The architect of your company's proprietary intelligence and competitive technical moat."
  },
  {
    slug: "ai-voice-agents",
    title: "AI Voice Agents",
    tagline: "Conversational Excellence at Scale",
    shortDescription: "Deploy human-like voice agents that handle sales calls, support inquiries, and scheduling with zero latency.",
    longDescription: "The next frontier of customer experience is voice. We build and deploy conversational AI agents that sound indistinguishable from humans. Whether it's outbound cold calling, inbound customer support, or complex appointment setting, our voice agents provide a premium, consistent experience 24/7.",
    icon: Mic2,
    features: [
      "Ultra-Low Latency Conversation",
      "Custom Voice Cloning & Selection",
      "Real-time CRM Data Sync during calls",
      "Multi-Language Support & Accent Neutralization",
      "Sentiment & Intent Analysis"
    ],
    useCases: [
      "Outbound Sales & Lead Qualification",
      "24/7 Inbound Customer Support",
      "Automated Appointment Setting",
      "Post-Purchase Follow-up Calls"
    ],
    benefits: [
      "100% lead follow-up rate within seconds",
      "Significant reduction in support center costs",
      "Consistent 'Always-On' brand personality",
      "Infinite scalability for seasonal spikes"
    ],
    painPoints: [
      { title: "Missed Opportunities", description: "Leads are calling after hours and getting a voicemail, not a human." },
      { title: "High Support Overhead", description: "You are spending a fortune on call centers for repetitive questions." },
      { title: "Inconsistent Sales Quality", description: "Human reps have bad days; your brand's voice shouldn't." }
    ],
    solutions: [
      { title: "Natural Language Synthesis", description: "Voices that sound warm, professional, and entirely human." },
      { title: "Deep CRM Integration", description: "Agents that know exactly who is calling and their full history." },
      { title: "Instant Escalation Logic", description: "Seamlessly transferring complex calls to human experts when needed." }
    ],
    faqs: [
      { q: "How do the agents handle different accents?", a: "We use advanced voice models that can be fine-tuned to specific regional accents or neutralized to ensure clarity across all demographics." },
      { q: "Can the agent book appointments directly in my calendar?", a: "Yes. Our agents sync in real-time with Google Calendar, Outlook, and most major reservation platforms." }
    ],
    partnerPositioning: "Your scalable, 24/7 conversational voice for premium customer experiences."
  },
  {
    slug: "ai-for-restaurants",
    title: "AI for Restaurants",
    tagline: "The Future of Hospitality Management",
    shortDescription: "Automated booking systems, smart order routing, and AI-driven customer feedback loops to maximize table turnover.",
    longDescription: "Running a restaurant is about margins and guest experience. Our AI solutions handle the high-friction points of hospitality—bookings, phone inquiries, and guest feedback—allowing your floor staff to focus on service while the AI fills every seat.",
    icon: UtensilsCrossed,
    features: [
      "AI Voice Reservation Booking",
      "Smart Table Turnover Forecasting",
      "Automated Review & Feedback Response",
      "POS-Integrated Inventory Alerts",
      "Dynamic Menu Pricing Adjustments"
    ],
    useCases: [
      "Handling Inbound Peak-Hour Call Volumes",
      "Automated SMS Appointment Reminders",
      "Reputation Management across Google/Yelp",
      "Identifying Seasonal Ingredient Price Trends"
    ],
    benefits: [
      "Zero missed reservations during peak hours",
      "15% increase in table turnover efficiency",
      "Drastic reduction in administrative load for GMs"
    ],
    painPoints: [
      { title: "No-Show Revenue Loss", description: "Empty tables at peak hours due to unconfirmed bookings are killing your margins." },
      { title: "Phone Friction", description: "Staff are answering basic questions on the phone instead of serving guests on the floor." }
    ],
    solutions: [
      { title: "Autonomous Booking Agents", description: "Our voice AI handles 100% of simple reservation calls with instant SMS confirmation." },
      { title: "Smart Sentiment Hubs", description: "AI analyzes and drafts responses to every guest review, ensuring your rating stays high." }
    ],
    faqs: [
      { q: "Can it integrate with OpenTable?", a: "Yes, our systems are designed to sync directly with major platforms like OpenTable, Resy, and major POS systems." }
    ],
    partnerPositioning: "The technical backend that lets you focus on the art of hospitality."
  },
  {
    slug: "ai-for-salons",
    title: "AI for Salons & Wellness",
    tagline: "Automated Flow for the Beauty Industry",
    shortDescription: "Zero-latency booking agents and intelligent scheduling assistants that maximize every stylist's calendar.",
    longDescription: "In the wellness industry, an empty time slot is lost revenue. Our AI Salon Suite ensures your calendar is always optimized, handling re-bookings, cancellations, and product upsells through natural conversational interfaces.",
    icon: Scissors,
    features: [
      "Conversational Booking Interfaces",
      "Predictive Re-booking Reminders",
      "automated Membership Management",
      "Product Recommendation Engine",
      "Loyalty Loop Automation"
    ],
    useCases: [
      "Re-engaging inactive clients via AI-SMS",
      "Handling cancellations with instant waitlist alerts",
      "Automated after-care follow-up instructions",
      "24/7 Voice-enabled booking assistant"
    ],
    benefits: [
      "20% increase in client re-booking frequency",
      "Zero admin time spent on phone tag",
      "Higher average ticket through AI-driven upsells"
    ],
    painPoints: [
      { title: "The High-Call Burden", description: "Front desk staff spend more time on the phone than welcoming clients." },
      { title: "Inconsistent Re-booking", description: "Stylists forget to ask for the next appointment, leading to long gaps between visits." }
    ],
    solutions: [
      { title: "Always-On Concierge", description: "An AI agent that lives on your site and phone, booking clients while you sleep." },
      { title: "Predictive Fill", description: "Automatic detection of gaps in tomorrow's schedule with SMS blasts to top-tier clients." }
    ],
    faqs: [
      { q: "How does the AI handle complex service times?", a: "We program the AI with your specific service duration logic (e.g., Color vs. Cut), ensuring it never double-books or under-schedules a stylist." }
    ],
    partnerPositioning: "The growth partner that manages your flow so you can focus on your craft."
  },
  {
    slug: "ai-for-retail",
    title: "AI for Retail Shops",
    tagline: "Data-Driven Commerce at Locally Optimized Speeds",
    shortDescription: "Inventory forecasting, local SEO automation, and hyper-personalized customer re-engagement systems.",
    longDescription: "Retail success depends on having the right product for the right person at the right time. Our Retail AI suite bridges the gap between your physical inventory and your digital footprint, automating the path from search engine to store counter.",
    icon: Store,
    features: [
      "Dynamic Inventory Forecasting",
      "Locally Optimized Store SEO",
      "Foot-Traffic Driver Automations",
      "Personalized Email/SMS Flow Engines",
      "Competitive Local Price Monitoring"
    ],
    useCases: [
      "Predicting stock-outs before they happen",
      "Automating Google My Business updates for local search",
      "Sending 'Back in Stock' alerts to high-intent leads",
      "Analyzing purchase patterns to optimize floor layout"
    ],
    benefits: [
      "Reduced carrying costs for slow-moving stock",
      "Massive increase in local Google search visibility",
      "Higher LTV through automated retention loops"
    ],
    painPoints: [
      { title: "Invisible Stores", description: "Local customers are searching for products you have, but they can't find you on Google." },
      { title: "Dead Inventory", description: "You are tying up capital in stock that isn't moving because you aren't forecasting demand." }
    ],
    solutions: [
      { title: "Local Visibility Forge", description: "AI that manages your local business entities to ensure you appear for every relevant search." },
      { title: "Demand Signal Engine", description: "Predictive analytics that tell you what to order two weeks before you need it." }
    ],
    faqs: [
      { q: "Can this work with my Shopify store?", a: "Absolutely. We specialize in syncing physical retail data with digital platforms like Shopify, Square, and Clover for total inventory visibility." }
    ],
    partnerPositioning: "The intelligence layer that makes your physical store a digital leader."
  }
];
