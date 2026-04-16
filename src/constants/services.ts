import {
  Palette,
  ShoppingCart,
  Plug,
  Database,
  Search,
  FileText,
  Target,
  Gauge,
  Share2,
  Video,
  Headphones,
  Phone,
  LucideIcon,
} from "lucide-react";

export interface ServiceDetail {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  icon: LucideIcon;
  features: string[];
  benefits: string[];
  faqs: { q: string; a: string }[];
  painPoints: { title: string; description: string }[];
  solutions: { title: string; description: string }[];
  partnerPositioning: string;
}

export const allServices: ServiceDetail[] = [
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortDescription: "Intuitive interfaces that delight users and drive conversions.",
    longDescription: "We craft digital experiences that are not just visually stunning but fundamentally intuitive. Our design process focuses on user psychology, accessibility, and conversion-centered design to ensure your product isn't just a pretty face—it's a tool that works for your business.",
    icon: Palette,
    features: [
      "User Research & Persona Development",
      "Interactive Prototyping (Figma)",
      "Design Systems & Brand Guidelines",
      "Usability Testing & Iteration",
      "Accessibility (WCAG) Compliance",
    ],
    benefits: [
      "Reduced user frustration and support tickets",
      "Higher conversion rates through clearer flows",
      "Increased brand credibility and professional trust",
      "Scalable design systems for faster development",
    ],
    faqs: [
      { q: "What is your design process?", a: "We follow a discovery-driven approach: Research, Wireframing, High-Fidelity UI, and Prototyping, with constant feedback loops." },
      { q: "Do you design for mobile and web?", a: "Yes, we prioritize responsive design and mobile-first principles to ensure excellence across all devices." },
      { q: "What is the typical timeline for a design project?", a: "A standard UI/UX overhaul typically takes between 4 to 8 weeks, depending on the complexity of the user journeys and the number of unique screens required." },
      { q: "How do you measure the success of a new design?", a: "We track key metrics such as Conversion Rate (CR), Average Session Duration, and Task Completion Rate using tools like Mixpanel and Hotjar to ensure the design meets business KPIs." },
      { q: "What do you need from us to get started?", a: "We require a clear understanding of your business goals, any existing user data/feedback, and access to your current brand assets. A discovery call is usually the first step." },
      { q: "Can we integrate this design into our current development stack?", a: "Absolutely. We provide developer-ready handoffs in Figma with full CSS documentation and asset exports to ensure a 1:1 implementation by your tech team." }
    ],
    painPoints: [
      { title: "High Bounce Rates", description: "Users land on your page but leave immediately because the interface feels 'off' or confusing." },
      { title: "Functional Blindness", description: "Key business features are buried, causing users to miss the value your product provides." },
      { title: "Brand Inconsistency", description: "Your digital presence doesn't match the premium quality of your actual services." },
    ],
    solutions: [
      { title: "Conversion-First Architecture", description: "We restructure your UI to guide users toward high-value actions using proven psychological triggers." },
      { title: "Empathy-Driven UX", description: "Every click is mapped to a real human need, removing friction and building instant trust." },
      { title: "Universal Design Systems", description: "We build a consistent visual language that scales from mobile apps to enterprise dashboards." },
    ],
    partnerPositioning: "We don't just 'design screens'; we architect customer journeys. At SparkForge, our designers act as strategic consultants who understand that beautiful design must serve measurable business growth.",
  },
  {
    slug: "ecommerce-solutions",
    title: "E-Commerce Solutions",
    shortDescription: "Online stores that feel credible and sell smoothly.",
    longDescription: "Transform your retail vision into a high-performance digital store. From Shopify custom builds to bespoke headless commerce solutions, we build shopping experiences that minimize friction and maximize lifetime value.",
    icon: ShoppingCart,
    features: [
      "Custom Shopify & WooCommerce Development",
      "Optimized One-Page Checkout Flows",
      "Inventory & Payment Gateway Integration",
      "Personalized Product Recommendations",
      "Mobile Commerce (m-commerce) Optimization",
    ],
    benefits: [
      "Significant reduction in cart abandonment",
      "Automated inventory and order management",
      "Streamlined multi-channel sales integrations",
      "Faster page loads for better SEO ranking",
    ],
    faqs: [
      { q: "Which platform do you recommend?", a: "It depends on your scale. We typically recommend Shopify for speed-to-market and bespoke Next.js solutions for high-performance headless needs." },
      { q: "Can you migrate my existing store?", a: "Absolutely. We specialize in safe data migrations from Magento, WooCommerce, and other platforms to more modern stacks." },
      { q: "When can we expect to see an increase in sales?", a: "Most clients see a measurable improvement in conversion rate and average order value (AOV) within 30 to 60 days of launching the optimized store." },
      { q: "How is ROI measured for e-commerce builds?", a: "We focus on Customer Lifetime Value (LTV), Return on Ad Spend (ROAS) improvement through tracking, and Cost Per Acquisition (CPA) reduction." },
      { q: "What is required from us to start the build?", a: "We need your product catalog, high-resolution imagery, and a clear understanding of your shipping/logistics providers and current pain points." },
      { q: "Can you integrate with our ERP or Warehouse system?", a: "Yes, we build custom bridge APIs to ensure your store, inventory, and logistics systems remain perfectly synchronized in real-time." }
    ],
    painPoints: [
      { title: "Cart Abandonment", description: "Customers get all the way to the finish line but quit because of a slow or confusing checkout." },
      { title: "Mobile Friction", description: "The store looks great on desktop but is almost impossible to navigate on a smartphone." },
      { title: "Inventory Chaos", description: "Selling across platforms leads to overselling and customer disappointment due to poor sync." },
    ],
    solutions: [
      { title: "Frictionless Checkout", description: "We implement one-tap payments and distraction-free checkout flows that boost completion by up to 35%." },
      { title: "Edge Performance", description: "Our stores are built on lightning-fast CDNs, ensuring page loads are instantaneous worldwide." },
      { title: "Unified Sync Engine", description: "We bridge your store with ERPs and warehouse tools for 1:1 inventory accuracy across all channels." },
    ],
    partnerPositioning: "SparkForge specializes in 'Commerce Velocity'. We build stores that don't just list products—they accelerate the transition from browser to buyer through clinical performance and deep technical integrity.",
  },
  {
    slug: "custom-integrations",
    title: "Custom Integrations",
    shortDescription: "Connect your tools seamlessly with APIs and webhooks.",
    longDescription: "Silos kill productivity. We bridge the gap between your favorite softwares, building custom middleware and API connectors that allow your CRM, ERP, and marketing tools to talk to each other in real-time.",
    icon: Plug,
    features: [
      "Restful & GraphQL API Development",
      "Zapier & Make.com Advanced Automation",
      "Legacy System Hybrid Integration",
      "Real-time Data Synchronization",
      "Custom Webhook Architecture",
    ],
    benefits: [
      "Elimination of manual double-entry of data",
      "Real-time business intelligence across platforms",
      "Reduced operational overhead and human error",
      "Enhanced flexibility to use 'Best-of-breed' tools",
    ],
    faqs: [
      { q: "What tools can you integrate?", a: "Virtually any tool with an API—including Salesforce, HubSpot, Slack, Stripe, and legacy internal databases." },
      { q: "Is the data transfer secure?", a: "Yes, we implement enterprise-grade encryption and secure authentication protocols for every connection." },
      { q: "How long does a custom API integration take?", a: "Simpler automations can take 1-2 weeks, while complex enterprise middleware usually requires 4-10 weeks of development and testing." },
      { q: "How do we measure the value of an integration?", a: "Success is measured by 'Manual Hours Saved' per month and the reduction in data discrepancy errors between departments." },
      { q: "What technical details do you need from us?", a: "We require API documentation for your tools and secure access (API Keys/OAuth) to sandbox environments for development." },
      { q: "Can you handle legacy systems without modern APIs?", a: "Yes, we can build custom connectors that interface directly with SQL/NoSQL databases or use secure scraping methods when necessary." }
    ],
    painPoints: [
      { title: "Manual Data Entry", description: "Your team wastes hours copying info from one tool to another, leading to inevitable errors." },
      { title: "Information Silos", description: "Marketing doesn't know what Sales is doing, and Finance is working with outdated customer data." },
      { title: "API Fragility", description: "Generic integrations break constantly, causing blind spots in your business operations." },
    ],
    solutions: [
      { title: "Custom API Middleware", description: "We build dedicated bridges that handle data transformations precisely as your business requires." },
      { title: "Real-time Webhook Fabric", description: "Move data instantly. When an event happens in one tool, the rest of your stack responds in milliseconds." },
      { title: "Robust Error Handling", description: "Our integrations include self-healing logic and instant alerts to ensure 99.9% uptime." },
    ],
    partnerPositioning: "We are the 'Glue' for modern enterprise stacks. SparkForge understands that software is only as good as its ability to collaborate, and we ensure your infrastructure works as one unified organism.",
  },
  {
    slug: "crm-implementation",
    title: "CRM Implementation",
    shortDescription: "Track leads and manage workflows more clearly.",
    longDescription: "A CRM is only powerful if people use it. We implement systems like HubSpot, Pipedrive, or custom-built solutions that actually fit your sales team's workflow, ensuring no lead falls through the cracks again.",
    icon: Database,
    features: [
      "Pipeline & Stage Customization",
      "Automated Lead Scoring & Routing",
      "Sales Activity Tracking & Reporting",
      "Email & Document Template Automation",
      "Contact Enrichment Integrations",
    ],
    benefits: [
      "Greater visibility into the sales funnel",
      "Improved lead follow-up speed (Lead Response Time)",
      "Standardized processes for scaling teams",
      "Better data-driven forecasting for executives",
    ],
    faqs: [
      { q: "Do you build custom CRMs?", a: "Yes, for businesses with highly unique workflows, we build bespoke CRM systems that avoid the bloat of off-the-shelf software." },
      { q: "Can you train our team?", a: "We provide comprehensive training sessions and documentation to ensure high adoption rates." },
      { q: "What is the typical time-to-value for a CRM?", a: "Teams usually see a 20% improvement in lead follow-up speed within the first 30 days post-implementation." },
      { q: "How do we measure CRM ROI?", a: "We track Lead-to-Deal conversion rate, Sales Velocity (time from lead to close), and Pipeline Accuracy improvement." },
      { q: "What should we prepare for a CRM migration?", a: "A clean export of your current contact data (CSV) and a mapped-out version of your current sales stages/process." },
      { q: "Can our CRM talk to our marketing tools?", a: "Yes, we specialize in Bi-directional sync between CRMs and platforms like HubSpot, Klaviyo, or Mailchimp to ensure a 360-degree customer view." }
    ],
    painPoints: [
      { title: "Lead Leakage", description: "High-quality leads are going cold because there's no clear 'next step' or owner assigned." },
      { title: "Sales Resistance", description: "Your sales team ignores the CRM because it's too 'clunky' and actually slows them down." },
      { title: "Dark Data", description: "You have thousands of contacts but no way to segment them for effective marketing." },
    ],
    solutions: [
      { title: "High-Adoption Workflows", description: "We strip away the bloat and build a streamlined interface that sales reps actually enjoy using." },
      { title: "Marketing-Sales Bridge", description: "Connect your lead sources directly to your CRM with automated scoring to prioritize hot leads." },
      { title: "Automated Nurturing", description: "Let the system handle the follow-ups while your team focuses on high-value closing conversations." },
    ],
    partnerPositioning: "SparkForge builds systems for 'Sales Velocity'. We don't just install software; we install a scalable culture of accountability and lead management that directly impacts the bottom line.",
  },
  {
    slug: "seo-analytics",
    title: "SEO & Analytics",
    shortDescription: "Improve visibility and understand your audience deeply.",
    longDescription: "Visibility is nothing without insight. We combine advanced technical SEO with deep behavioral analytics to not just get you more traffic, but the right traffic that converts.",
    icon: Search,
    features: [
      "Technical SEO Audits & Core Web Vitals",
      "Generative Engine Optimization (GEO/AEO)",
      "G4 & Mixpanel Advanced Tracking",
      "Keyword Research & Entity Mapping",
      "Competitor Intelligence Reports",
    ],
    benefits: [
      "Sustainable organic traffic growth",
      "Better understanding of user drop-off points",
      "Higher rankings for high-intent search terms",
      "Measurable ROI on marketing spend",
    ],
    faqs: [
      { q: "What is AEO/GEO?", a: "Answer Engine Optimization and Generative Engine Optimization focus on making your content the primary source for AI tools like Perplexity and ChatGPT." },
      { q: "How long until we see SEO results?", a: "Typically, meaningful growth starts around 3-6 months, though technical fixes can show results much faster." },
      { q: "When will we see a ranking improvement?", a: "Initial technical SEO improvements often yield results in 4-8 weeks, while content authority growth usually takes 3-6 months." },
      { q: "How do you track SEO ROI?", a: "We measure Organic Revenue, Incremental Traffic Value (compared to PPC costs), and Keyword Entity Ownership percentages." },
      { q: "What data do you need from us?", a: "Access to Google Search Console, Google Analytics, and a list of your top 5 business competitors." },
      { q: "Can you fix penalties from old SEO work?", a: "Yes, we specialize in 'SEO Recovery', cleaning up toxic backlinks and resolving technical debt that may be holding your site back." }
    ],
    painPoints: [
      { title: "Invisible Content", description: "You spend thousands on content that never reaches the first page of Google." },
      { title: "Attribution Gaps", description: "You have traffic, but you don't know exactly where visitors are coming from or what they do next." },
      { title: "Algorithm Anxiety", description: "Your rankings fluctuate wildly every time there's a minor search engine update." },
    ],
    solutions: [
      { title: "AI-Ready Technical SEO", description: "We ensure your site is perfectly structured for both traditional crawlers and modern AI answer engines." },
      { title: "Behavioral Data Maps", description: "Advanced event tracking that shows you exactly why people aren't converting on specific pages." },
      { title: "Strategic Intent Mapping", description: "Targeting the questions your customers are actually asking at every stage of the buying cycle." },
    ],
    partnerPositioning: "We treat Search as a science, not a gamble. SparkForge provides 'Total Visibility' by bridging the gap between raw traffic data and actionable business intelligence.",
  },
  {
    slug: "content-strategy",
    title: "Content Strategy",
    shortDescription: "Plan content that builds trust and consistency.",
    longDescription: "Content is the bridge between a stranger and a customer. We develop outcome-focused content frameworks that position your brand as the authority in your space.",
    icon: FileText,
    features: [
      "Topic Cluster & Pillar Page Planning",
      "Brand Voice & Tone Development",
      "Content Lifecycle Management",
      "Thought Leadership Frameworks",
      "SEO-Driven Editorial Calendars",
    ],
    benefits: [
      "Consistent brand presence across platforms",
      "Automated lead nurturing through content",
      "Stronger domain authority and trust",
      "Reduced content production waste",
    ],
    faqs: [
      { q: "Do you write the content too?", a: "We focus on strategy and high-level editorial direction, but we have a network of specialist writers we can manage for you." },
      { q: "How do you measure content success?", a: "We track engagement metrics, conversion assist value, and organic visibility growth." },
      { q: "How quickly can we publish a high-authority pillar?", a: "A comprehensive Topic Cluster (1 pillar + 5 supporting articles) usually takes 3-4 weeks from strategy to final draft." },
      { q: "What is the ROI of Content Strategy?", a: "Content ROI is measured by 'Cost per Lead' reduction compared to paid ads and 'Domain Authority' growth over time." },
      { q: "Who should be involved in the strategy sessions?", a: "We need input from your product experts and your sales team to understand the real questions your customers are asking." },
      { q: "Can we use AI for the content production?", a: "We use AI for research and structural planning, but we always mandate human editing for technical accuracy and brand voice alignment." }
    ],
    painPoints: [
      { title: "Random Acts of Content", description: "Posting without a plan, resulting in zero engagement and a messy brand message." },
      { title: "Content Fatigue", description: "Repurposing the same tired ideas that fail to differentiate you from your competitors." },
      { title: "The Trust Gap", description: "Potential clients visit your blog but don't feel like you are the definitive expert in your field." },
    ],
    solutions: [
      { title: "Authority Pillar System", description: "We build deep, authoritative content hubs that answer every possible objection a customer might have." },
      { title: "Vertical Lead Nurturing", description: "Content specifically designed to move a prospect from 'just looking' to 'ready to buy'." },
      { title: "Semantic Brand Voice", description: "A consistent, high-impact tone that ensures your content sounds professional and authoritative everywhere." },
    ],
    partnerPositioning: "SparkForge builds 'Intellectual Moats'. We turn your internal expertise into digital assets that build impenetrable trust and authority with your target audience.",
  },
  {
    slug: "conversion-tracking",
    title: "Conversion Tracking",
    shortDescription: "Understand what your marketing is actually doing.",
    longDescription: "If you can't measure it, you can't improve it. We set up airtight server-side tracking and attribution models so you know exactly where your revenue comes from.",
    icon: Target,
    features: [
      "Server-Side GTM Implementation",
      "Facebook & LinkedIn Conversion APIs",
      "Multi-Touch Attribution Modeling",
      "Custom Dashboarding (Looker Studio)",
      "ROAS & CPA Goal Alignment",
    ],
    benefits: [
      "Accurate ROI data even with cookie privacy",
      "Better ad platform algorithm training",
      "Clearer picture of the customer journey",
      "Confident scaling of profitable campaigns",
    ],
    faqs: [
      { q: "Why is server-side tracking better?", a: "It bypasses most ad-blockers and privacy restrictions, providing much cleaner data for your marketing decisions." },
      { q: "Will this help my Meta ads?", a: "Significantly. The Conversions API allows Meta's AI to find your customers more effectively." },
      { q: "How long does setup take?", a: "A full GTM Server-Side implementation with Meta CAPI and Google Ads typically takes 2-3 weeks including data verification." },
      { q: "What is the primary ROI of tracking?", a: "Reduction in 'Wasted Ad Spend' (typically 15-25%) by identifying which keywords and ads are actually driving bank revenue, not just clicks." },
      { q: "Do we need a specific cloud provider?", a: "We typically recommend Google Cloud Platform (GCP) or Stape.io for server-side hosting, as they offer the most seamless integration." },
      { q: "Can you track offline conversions (phone calls)?", a: "Yes, we integrate with tools like CallRail or your CRM to push offline sales data back into your ad platforms for a complete ROAS view." }
    ],
    painPoints: [
      { title: "Flying Blind", description: "You're spending on ads but can't definitively say which campaigns are actually profitable." },
      { title: "The iOS Gap", description: "Recent privacy updates have decimated your ability to track conversions accurately on mobile." },
      { title: "Duplicate Data", description: "Your systems report 10 sales but your bank shows only 5, causing massive planning errors." },
    ],
    solutions: [
      { title: "Hardened Attribution", description: "Server-side event tracking that captures 100% of conversion data across all devices and browsers." },
      { title: "Full-Funnel Dashboards", description: "Real-time visualization of your marketing performance from initial click to final bank deposit." },
      { title: "AI Feedback Loops", description: "Feeding clean data back into Google and Meta to drastically lower your cost per acquisition." },
    ],
    partnerPositioning: "We provide the 'Truth Layer' for your marketing. SparkForge eliminates the guesswork in digital advertising, ensuring every pound spent is a known investment with a measurable return.",
  },
  {
    slug: "speed-optimization",
    title: "Speed Optimization",
    shortDescription: "Improve speed, engagement and overall user experience.",
    longDescription: "Millisecond delays cost millions. We dive into the code to optimize image assets, script execution, and server response times.",
    icon: Gauge,
    features: [
      "Critical CSS & JS Splitting",
      "Image Compression & Next-gen Formats",
      "Edge Computing & CDN Strategy",
      "Database Query Optimization",
      "Resource Pre-fetching & Loading",
    ],
    benefits: [
      "Improved SEO rankings (Speed is a signal)",
      "Lower bounce rates on mobile devices",
      "Increased user satisfaction and engagement",
      "Reduced infrastructure and hosting costs",
    ],
    faqs: [
      { q: "How fast should my site be?", a: "We aim for < 2.5s Largest Contentful Paint (LCP) and a 90+ Lighthouse score on both mobile and desktop." },
      { q: "Can you fix an existing slow site?", a: "Yes, we specialize in 'speed surgery' for platform-heavy sites like WordPress or Shopify." },
      { q: "How long until we see a score improvement?", a: "Most technical fixes are implemented within 1 week, with scores reflecting the change in Google Search Console over 28 days." },
      { q: "What is the ROI of a 1-second faster site?", a: "Studies show each 100ms improvement can increase conversion rates by up to 1%. Lower bounce rates also directly improve ad quality scores." },
      { q: "Do we need to change our hosting?", a: "Sometimes. If your server is the bottleneck (TTFB), we will recommend more modern, edge-capable hosting providers." },
      { q: "Will this improve our mobile conversion rate?", a: "Absolutely. Most speed issues are mobile-specific, and resolving them is the fastest way to improve mobile business performance." }
    ],
    painPoints: [
      { title: "Lag-Based Churn", description: "Potential customers leave before the page even loads because it takes more than 3 seconds." },
      { title: "SEO Penalties", description: "Google is pushing you down the rankings because your mobile performance is poor." },
      { title: "Bloated Infrastructure", description: "Your site is heavy and inefficient, leading to high server costs and poor stability." },
    ],
    solutions: [
      { title: "Binary-Level Optimization", description: "We refactor loading sequences and compress assets to ensure the 'feeling' of instant speed." },
      { title: "Global Persistence", description: "Deploying your site to the edge so users in London, NY, and Tokyo all experience sub-second loads." },
      { title: "Core Vital Mastery", description: "Clinical focus on LCP, FID, and CLS to ensure you are green across the board in Google Search Console." },
    ],
    partnerPositioning: "SparkForge builds for 'Instant Insight'. We believe that speed isn't a feature—it's the foundation of a professional digital experience and a critical business competitive advantage.",
  },
  {
    slug: "social-media",
    title: "Social Media",
    shortDescription: "Build a social presence that improves visibility and trust.",
    longDescription: "Social media isn't just about posting; it's about social proof. We design strategic social frameworks that amplify your brand's message and turn followers into advocates.",
    icon: Share2,
    features: [
      "Multi-platform Content Distribution",
      "Community Engagement Protocols",
      "Influencer & Advocate Management",
      "Social Listening & Sentiment Analysis",
      "Growth Hacking & Viral Mechanics",
    ],
    benefits: [
      "Increased top-of-funnel brand awareness",
      "Lower cost per lead through organic reach",
      "Humanized brand identity that builds trust",
      "Real-time feedback loop with customers",
    ],
    faqs: [
      { q: "Which platforms should we focus on?", a: "We analyze your audience and typically recommend focusing on 2-3 platforms where your high-value customers are active." },
      { q: "Do you handle daily engagement?", a: "We provide the strategy and guidelines; daily management can be handled by your team or our partners." },
      { q: "When can we expect organic growth to start?", a: "With a consistent strategy, 'Account Reach' starts rising in month 1, while community building usually yields strong trust signals in 3-4 months." },
      { q: "How do you measure Social ROI?", a: "We track 'Social Assisted Conversions' in Google Analytics and 'Direct Inbound Inquiries' from social platforms." },
      { q: "What access do you need?", a: "Secure access to platform managers (Meta Business Suite, LinkedIn Page Admin, etc.) and a repository of existing brand assets." },
      { q: "Can you help with paid social ads too?", a: "Yes, we integrate organic strategy with paid amplification to ensure your top-performing posts reach a much wider, targeted audience." }
    ],
    painPoints: [
      { title: "Shouting into the Void", description: "Posting regularly but receiving zero meaningful engagement or business leads." },
      { title: "Brand Dilution", description: "Your social feed feels disconnected from your professional service quality and website aesthetic." },
      { title: "Platform Vulnerability", description: "Relying on one algorithm that could change tomorrow and kill your organic reach." },
    ],
    solutions: [
      { title: "The Narrative Flywheel", description: "A content system that turns one piece of high-value insight into 10 social assets across all platforms." },
      { title: "Community Architecture", description: "Moving beyond 'followers' to building a tribe of brand advocates who promote you for free." },
      { title: "Social Authority Mapping", description: "Positioning your leadership team as the key voices in your specific industry niche." },
    ],
    partnerPositioning: "SparkForge builds 'Social Legitimacy'. We understand that social media is the new 'Trust Resume', and we ensure your presence reflects absolute professional authority.",
  },
  {
    slug: "video-production",
    title: "Video Production",
    shortDescription: "Turn raw content into stronger branded media.",
    longDescription: "Video is the most consumed form of content. We help you create high-impact video assets that tell your story with cinematic quality and stop the scroll.",
    icon: Video,
    features: [
      "Scriptwriting & Storyboarding",
      "Post-Production & Motion Graphics",
      "Short-form Content Mastery (Reels/TikTok)",
      "Corporate Brand Storytelling",
      "Video SEO & Distribution Strategy",
    ],
    benefits: [
      "Higher retention rates than text content",
      "Perfect for complex service explanations",
      "Massive boost in social media engagement",
      "Premium brand perception and authority",
    ],
    faqs: [
      { q: "Can you edit our existing raw footage?", a: "Yes, we often take raw interviews or Zoom webinars and turn them into high-quality social snippets." },
      { q: "Do you provide voiceovers and music?", a: "We use licensed soundtracks and professional voice talent to ensure your media is fully commercial-ready." },
      { q: "How long does a video edit typically take?", a: "Short-form reels (under 60s) take 2-4 days, while full corporate brand stories usually take 2-3 weeks including color and sound design." },
      { q: "What is the ROI of high-quality video?", a: "Video converts 80% better than text in landing page tests. It also significantly lowers 'Time to Trust' for high-ticket service sales." },
      { q: "What do we need to provide?", a: "Your raw footage (in 4K if possible), brand guidelines, and a clear 'Call to Action' for the end of the video." },
      { q: "Can you optimize videos for YouTube SEO?", a: "Yes, we handle title/description optimization, custom thumbnails, and chapter timestamps to ensure maximum discovery." }
    ],
    painPoints: [
      { title: "Engagement Drop-off", description: "Users skip your videos in the first 2 seconds because the hook is weak or the quality feels 'cheap'." },
      { title: "Complex Communication", description: "Your product is hard to explain with just text, causing potential customers to get confused and leave." },
      { title: "The 'Amateur' Risk", description: "Low-quality production value that actually damages your brand's premium reputation." },
    ],
    solutions: [
      { title: "High-Retention Editing", description: "Cinematic pacing and motion graphics that keep viewers glued to your message until the final CTA." },
      { title: "Visual Story-selling", description: "We break down complex technical value propositions into simple, elegant visual narratives." },
      { title: "Strategic Snippetizing", description: "Mastering the 'Shorts' format to drive massive discovery and top-of-funnel awareness." },
    ],
    partnerPositioning: "We build 'Cinematic Authority'. SparkForge bridges the gap between high-level brand strategy and professional post-production, ensuring every frame sells your value.",
  },
  {
    slug: "customer-support",
    title: "Customer Support",
    shortDescription: "Build a better support experience across channels.",
    longDescription: "The sale doesn't end at the checkout. We implement modern support infrastructure that turns customer inquiries into loyalty-building moments.",
    icon: Headphones,
    features: [
      "Zendesk & Gorgias Implementation",
      "AI Chatbot & Knowledge Base Setup",
      "Support Workflow Automation",
      "Omnichannel Messaging Integration",
      "CSAT & NPS Tracking Systems",
    ],
    benefits: [
      "Reduced time-to-resolution for customers",
      "Lower support costs through automation",
      "Increased customer retention (LTV)",
      "Better feedback captured for product teams",
    ],
    faqs: [
      { q: "Can AI really handle my support?", a: "AI can accurately resolve 40-70% of common inquiries, leaving your human staff to handle complex issues." },
      { q: "Do you integrate with my store?", a: "Yes, we sync support tools with your CRM so agents see the full customer history." },
      { q: "How long until we see a reduction in ticket volume?", a: "Once the AI chatbot and Knowledge Base are live, most clients see a 30% reduction in human-handled tickets within 14 days." },
      { q: "How do we measure support ROI?", a: "We track 'Cost per Ticket' reduction, Customer Satisfaction (CSAT) growth, and the reduction in refund requests (churn)." },
      { q: "What do you need to build our Knowledge Base?", a: "A repository of your most common customer questions, current refund policies, and product documentation." },
      { q: "Can you set up help centers in multiple languages?", a: "Yes, we specialize in multi-lingual support hubs that automatically serve the correct content based on the customer's location." }
    ],
    painPoints: [
      { title: "Support Burnout", description: "Your small team is drowning in repetitive 'Where is my order?' tickets, ignoring high-value users." },
      { title: "The Black Hole Effect", description: "Customers wait 48 hours for an email reply, destroying their trust and increasing refund rates." },
      { title: "Disjointed Experience", description: "Customers have to repeat their story every time they talk to a new agent across different channels." },
    ],
    solutions: [
      { title: "Self-Service Architecture", description: "Building deep knowledge bases and AI agents that resolve tickets before they even reach a human." },
      { title: "Omnichannel Command", description: "Unified inbox where WhatsApp, Email, and Instagram inquiries all land in one organized flow." },
      { title: "Proactive Resolution", description: "Automated status updates and loyalty triggers that solve problems before the customer even notices them." },
    ],
    partnerPositioning: "SparkForge builds 'Support as a Growth Lever'. We believe that world-class support is the cheapest way to acquire new customers through absolute word-of-mouth confidence.",
  },
  {
    slug: "remote-sales-support",
    title: "Remote Sales Support",
    shortDescription: "Improve lead follow-up and customer communication.",
    longDescription: "Closing deals in a digital-first world requires special tools. We provide the infrastructure for remote teams to excel.",
    icon: Phone,
    features: [
      "VOIP & Sales Dialler Integration",
      "Remote Collaboration Tools Setup",
      "Automated Appointment Scheduling",
      "Sales script & Closing Frameworks",
      "Performance Dashboards & Analytics",
    ],
    benefits: [
      "Ability to hire sales talent globally",
      "Consistent lead follow-up performance",
      "Lower overhead compared to sales offices",
      "Faster onboarding for new sales hires",
    ],
    faqs: [
      { q: "How do we track remote performance?", a: "We set up live dashboards that track call time, lead movement, and conversion rates in real-time." },
      { q: "What tools do you recommend?", a: "A combination of a strong CRM, a VOIP system like Aircall, and asynchronous tools like Slack." },
      { q: "How quickly can we get a remote sales stack live?", a: "A standard setup with CRM-integrated VOIP and automated scheduling takes 10-14 days." },
      { q: "What is the ROI of Sales Automation?", a: "Typical ROI is seen in the 'Lead Velocity'—getting to a lead in under 5 minutes vs 24 hours can increase close rates by up to 300%." },
      { q: "What do you need from our sales lead?", a: "A walkthrough of your current manual sales process and a list of the 3 biggest bottlenecks in your daily workflow." },
      { q: "Can this work for a 1-person team?", a: "Absolutely. In fact, automation is most powerful for small teams as it allows one person to do the work of three through efficiency." }
    ],
    painPoints: [
      { title: "The Follow-up Gap", description: "Remote reps are missing calls or failing to follow up because their tools are disconnected." },
      { title: "Visibility Blindness", description: "You have no idea if your remote team is actually making calls or what the successful reps are doing differently." },
      { title: "Tool Fragmentation", description: "Reps waste 30% of their day switching between Gmail, Excel, and their VOIP app." },
    ],
    solutions: [
      { title: "Unified Dialer Ecosystem", description: "Click-to-call directly from the CRM with automatic call logging and sentiment analysis." },
      { title: "Remote Accountability HUD", description: "Real-time leaderboards and activity trackers that keep remote teams focused and motivated." },
      { title: "Automated Hand-off", description: "Seamless transition of leads from Marketing to Sales with zero data loss or delay." },
    ],
    partnerPositioning: "We build 'Distributed Sales Engines'. SparkForge specializes in the technical orchestration of high-performance remote teams, ensuring geography never limits your growth.",
  },
];
