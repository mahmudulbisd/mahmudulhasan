import {
  Workflow,
  Bot,
  Rocket,
  Megaphone,
  ShoppingBag,
  ClipboardList,
  Target,
  Search,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  slug: string;
  title: string;
  category: string;
  icon: LucideIcon;
  description: string;
  startingPrice: string;
  deliveryTime: string;
  heroFeatures: string[];
  fullScope: { title: string; features: string[] }[];
  process: { step: string; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: "marketing-strategy-budget-planning",
    title: "Marketing Strategy & Budget Planning",
    category: "Strategy & Leadership",
    icon: Target,
    description:
      "Quarterly marketing strategy for B2B services: positioning, channel mix and budget allocation managed against cost per qualified conversation and pipeline quality.",
    startingPrice: "Leadership Scope",
    deliveryTime: "Quarterly",
    heroFeatures: [
      "Positioning, ICP & Offer Definition",
      "Quarterly Channel & Budget Plan",
      "Paid, Outbound & Content Mix",
      "CPL & Pipeline Reporting",
      "Founder-Level KPI Reviews",
    ],
    fullScope: [
      {
        title: "Strategy",
        features: ["Market & competitor audit", "ICP and offer positioning", "Funnel and message architecture", "Quarterly growth roadmap"],
      },
      {
        title: "Budget Management",
        features: ["Channel budget allocation", "CPL targets by channel", "Weekly spend vs. pipeline review", "Scale / pause decisions with data"],
      },
      {
        title: "Execution Oversight",
        features: ["Campaign briefs and QA", "Creative testing direction", "Landing page and offer iteration", "CRM follow-up accountability"],
      },
      {
        title: "Reporting",
        features: ["GA4/GTM/CAPI attribution", "Pipeline-stage reporting", "Monthly leadership summary", "Next-quarter recommendations"],
      },
    ],
    process: [
      { step: "01", title: "Audit", desc: "Review offer, funnel, ad accounts, CRM and tracking to find leaks." },
      { step: "02", title: "Strategy", desc: "Define ICP, positioning, channel mix and quarterly targets." },
      { step: "03", title: "Budget Plan", desc: "Allocate budget by expected CPL and pipeline quality." },
      { step: "04", title: "Launch & Manage", desc: "Run channels with weekly optimisation and reporting." },
      { step: "05", title: "Review & Scale", desc: "Double down on what produces qualified pipeline; cut the rest." },
    ],
    faqs: [
      { q: "What budget sizes have you managed?", a: "Stated plainly: my largest monthly budget managed is ~$500. My strength is measurement, funnel discipline and cost-per-conversation control, which scales with budget." },
      { q: "Which markets do you focus on?", a: "B2B services and agencies selling into the US, UK, Australia and GCC markets." },
    ],
  },
  {
    slug: "seo-content-strategy",
    title: "SEO & Content Strategy",
    category: "Organic Growth",
    icon: Search,
    description:
      "Search and content systems for B2B services: keyword strategy with Ahrefs/Semrush, content calendars and pages built to rank and convert.",
    startingPrice: "Leadership Scope",
    deliveryTime: "Monthly",
    heroFeatures: [
      "Keyword & Competitor Research (Ahrefs/Semrush)",
      "Content Calendar & Briefs",
      "Service & Landing Page SEO",
      "Technical SEO Fundamentals",
      "Search Console Reporting",
    ],
    fullScope: [
      {
        title: "Research",
        features: ["Keyword mapping by intent", "Competitor content gaps", "Service-page opportunities", "Local and niche terms"],
      },
      {
        title: "Content System",
        features: ["Monthly content calendar", "Writer briefs and outlines", "Internal linking plan", "Content refresh cycles"],
      },
      {
        title: "On-Page & Technical",
        features: ["Titles, headings and schema basics", "Site structure and crawlability", "Core Web Vitals awareness", "Analytics and Search Console setup"],
      },
      {
        title: "Reporting",
        features: ["Rankings and impressions tracking", "Organic leads attribution", "Content performance review", "Next-month priorities"],
      },
    ],
    process: [
      { step: "01", title: "Audit", desc: "Review current rankings, content and technical basics." },
      { step: "02", title: "Keyword Strategy", desc: "Map high-intent terms to services and offers." },
      { step: "03", title: "Calendar", desc: "Plan briefs, pages and publishing cadence." },
      { step: "04", title: "Publish & Optimise", desc: "Ship content with on-page and internal-linking standards." },
      { step: "05", title: "Measure", desc: "Track rankings, traffic quality and organic pipeline." },
    ],
    faqs: [
      { q: "How fast does SEO show results?", a: "SEO compounds over months. I pair it with paid and outbound channels so pipeline does not wait on rankings." },
      { q: "Which tools do you use?", a: "Ahrefs, Semrush, Google Search Console and GA4." },
    ],
  },
  {
    slug: "gohighlevel-setup",
    title: "GoHighLevel & CRM Setup",
    category: "CRM & Automation",
    icon: Workflow,
    description:
      "Professional GoHighLevel workspace built to sell - custom pipeline setup, automated workflows, and conversion elements all done correctly from the first day.",
    startingPrice: "From $250",
    deliveryTime: "7-14",
    heroFeatures: [
      "Custom Pipeline & Stages",
      "Automated SMS/Email Follow-ups",
      "Calendar & Booking Integration",
      "Client Onboarding Workflows",
      "Full handover with training",
    ],
    fullScope: [
      {
        title: "Workspace & Branding",
        features: [
          "Custom domain setup",
          "White-label branding",
          "User roles & permissions",
          "Twilio & Mailgun integration",
        ],
      },
      {
        title: "Pipelines & Automations",
        features: [
          "Sales pipeline creation",
          "Lead capture workflows",
          "Missed call text-back",
          "Appointment reminders",
        ],
      },
      {
        title: "Templates & Funnels",
        features: [
          "High-converting funnel import",
          "Email template design",
          "SMS template library",
          "Form & survey creation",
        ],
      },
      {
        title: "Training & Handover",
        features: [
          "1-on-1 team training",
          "Custom SOP documentation",
          "30 days post-launch support",
          "Strategy consultation",
        ],
      },
    ],
    process: [
      {
        step: "01",
        title: "Discovery & Requirements",
        desc: "Audit of current systems, target market, and workflow requirements confirmed.",
      },
      {
        step: "02",
        title: "Architecture & Strategy",
        desc: "Mapping out pipelines, tags, custom fields, and automation logic.",
      },
      {
        step: "03",
        title: "Build & Integration",
        desc: "Configuring the workspace, connecting domains, and building workflows.",
      },
      {
        step: "04",
        title: "Testing & QA",
        desc: "Rigorous testing of all forms, funnels, and automated sequences.",
      },
      {
        step: "05",
        title: "Launch & Training",
        desc: "System goes live. 60-minute team training session on managing the CRM.",
      },
    ],
    faqs: [
      {
        q: "Do I need a GoHighLevel subscription?",
        a: "Yes, you will need your own GoHighLevel account. I can help you set it up if you don't have one.",
      },
      {
        q: "Can you migrate my data from another CRM?",
        a: "Yes, I handle data migration from ActiveCampaign, HubSpot, Pipedrive, and others.",
      },
      {
        q: "Do you provide ongoing support?",
        a: "I include 30 days of post-launch support, and ongoing support can be scoped as part of a leadership role.",
      },
    ],
  },
  {
    slug: "ai-automation",
    title: "AI Automation & Chatbots",
    category: "AI Solutions",
    icon: Bot,
    description:
      "Intelligent conversational agents that engage prospects 24/7, qualify leads, and book appointments directly to your calendar without human intervention.",
    startingPrice: "From $250",
    deliveryTime: "10-21",
    heroFeatures: [
      "Custom AI Knowledge Base",
      "Website & Social Integration",
      "Lead Qualification Logic",
      "Direct Calendar Booking",
      "Human Handoff Protocols",
    ],
    fullScope: [
      {
        title: "Bot Architecture",
        features: [
          "Custom prompt engineering",
          "Brand voice alignment",
          "Fallback protocols",
          "Multi-language support",
        ],
      },
      {
        title: "Knowledge Base",
        features: [
          "Website scraping",
          "PDF/Document ingestion",
          "FAQ mapping",
          "Dynamic response generation",
        ],
      },
      {
        title: "Integrations",
        features: [
          "Website widget setup",
          "Instagram/FB Messenger",
          "WhatsApp Business API",
          "CRM lead syncing",
        ],
      },
      {
        title: "Optimization",
        features: [
          "Conversation analytics",
          "Drop-off tracking",
          "Response tuning",
          "A/B testing flows",
        ],
      },
    ],
    process: [
      {
        step: "01",
        title: "Use Case Definition",
        desc: "Identifying the core goal (support, lead gen, booking) and target platforms.",
      },
      {
        step: "02",
        title: "Knowledge Training",
        desc: "Feeding the AI with your company data, FAQs, and brand guidelines.",
      },
      {
        step: "03",
        title: "Flow Design",
        desc: "Mapping conversational paths, qualification questions, and human handoff triggers.",
      },
      {
        step: "04",
        title: "Beta Testing",
        desc: "Internal testing to refine responses and ensure accurate information delivery.",
      },
      {
        step: "05",
        title: "Deployment",
        desc: "Going live on your website and social channels with real-time monitoring.",
      },
    ],
    faqs: [
      {
        q: "What AI models do you use?",
        a: "I primarily build on OpenAI and Anthropic Claude, depending on the specific use case and required response speed.",
      },
      {
        q: "Will the bot sound like a robot?",
        a: "No, I carefully prompt and tune the AI to match your specific brand voice, tone, and personality.",
      },
      {
        q: "Can it actually book meetings?",
        a: "Yes, I integrate directly with Calendly, GoHighLevel, or other scheduling tools to book appointments natively in the chat.",
      },
    ],
  },
  {
    slug: "funnels-landing-pages",
    title: "Funnels & Landing Pages",
    category: "Conversion Design",
    icon: Rocket,
    description:
      "Strategically designed sales funnels and opt-in pages optimized for maximum conversion rates. I build pages that turn clicks into booked clients.",
    startingPrice: "From $150",
    deliveryTime: "5-10",
    heroFeatures: [
      "High-Converting Copywriting",
      "Custom Brand Design",
      "Mobile-First Optimization",
      "Fast Loading Speeds",
      "A/B Testing Setup",
    ],
    fullScope: [
      {
        title: "Strategy & Copy",
        features: [
          "Offer positioning",
          "Direct response copywriting",
          "Headline optimization",
          "Trust-building elements",
        ],
      },
      {
        title: "Design & Build",
        features: [
          "Custom UI/UX design",
          "Mobile responsiveness",
          "Custom graphics/icons",
          "Platform setup (GHL, ClickFunnels)",
        ],
      },
      {
        title: "Tracking & Tech",
        features: [
          "Facebook Pixel setup",
          "Google Analytics integration",
          "Conversion tracking",
          "Domain connection",
        ],
      },
      {
        title: "Optimization",
        features: [
          "Speed optimization",
          "SEO fundamentals",
          "A/B test configuration",
          "Heatmap setup",
        ],
      },
    ],
    process: [
      {
        step: "01",
        title: "Offer Breakdown",
        desc: "Analyzing your offer, target audience, and primary conversion goal.",
      },
      {
        step: "02",
        title: "Wireframing & Copy",
        desc: "Drafting the page structure and writing persuasive direct-response copy.",
      },
      {
        step: "03",
        title: "Visual Design",
        desc: "Bringing the wireframe to life with your brand colors, typography, and imagery.",
      },
      {
        step: "04",
        title: "Development",
        desc: "Building the functional page in your chosen platform and ensuring mobile perfection.",
      },
      {
        step: "05",
        title: "Launch & Track",
        desc: "Connecting domains, verifying tracking pixels, and pushing live.",
      },
    ],
    faqs: [
      {
        q: "Do you write the copy?",
        a: "Yes, direct response copywriting is included. I just need details about your offer and audience.",
      },
      {
        q: "What platforms do you build on?",
        a: "I specialize in GoHighLevel, WordPress, ClickFunnels, and custom React/Next.js builds.",
      },
      {
        q: "Do you guarantee conversion rates?",
        a: "While I use proven frameworks that typically convert well above industry averages, specific rates depend heavily on your traffic quality and offer.",
      },
    ],
  },
  {
    slug: "facebook-ads",
    title: "Facebook Ads & Lead Gen",
    category: "Paid Advertising",
    icon: Megaphone,
    description:
      "End-to-end ad campaigns and predictable client acquisition systems to generate qualified appointments on autopilot.",
    startingPrice: "From $250",
    deliveryTime: "7",
    heroFeatures: [
      "Campaign Strategy & Setup",
      "Ad Creative & Copywriting",
      "Advanced Audience Targeting",
      "Pixel & Conversion Tracking",
      "Weekly Performance Reports",
    ],
    fullScope: [
      {
        title: "Campaign Strategy",
        features: [
          "Competitor analysis",
          "Offer formulation",
          "Budget allocation",
          "Funnel mapping",
        ],
      },
      {
        title: "Creative Development",
        features: [
          "Image/Video ad creation",
          "Direct response ad copy",
          "Multiple variations for testing",
          "Thumb-stopping hooks",
        ],
      },
      {
        title: "Technical Setup",
        features: [
          "Business Manager audit",
          "Meta Pixel installation",
          "Conversions API (CAPI) setup",
          "Custom audience creation",
        ],
      },
      {
        title: "Management",
        features: [
          "Daily monitoring",
          "Bid optimization",
          "A/B testing creatives",
          "Scaling winning ads",
        ],
      },
    ],
    process: [
      {
        step: "01",
        title: "Onboarding & Audit",
        desc: "Reviewing past account performance and gaining necessary access.",
      },
      {
        step: "02",
        title: "Strategy & Creative",
        desc: "Developing the campaign angle and producing the ad assets.",
      },
      {
        step: "03",
        title: "Tracking Verification",
        desc: "Ensuring the Pixel and Conversions API are firing correctly.",
      },
      {
        step: "04",
        title: "Campaign Launch",
        desc: "Setting campaigns live in a testing phase to gather initial data.",
      },
      {
        step: "05",
        title: "Optimize & Scale",
        desc: "Killing losing ads, iterating on winners, and increasing budget profitably.",
      },
    ],
    faqs: [
      {
        q: "Does the price include ad spend?",
        a: "No, the quoted rate is my management fee. Ad spend is billed directly to your card by Meta.",
      },
      {
        q: "What is the minimum recommended ad spend?",
        a: "I recommend a minimum of $1,000 - $3,000/month in ad spend to gather enough data for optimization.",
      },
      {
        q: "Do you guarantee leads?",
        a: "I guarantee the implementation of a proven tracking and testing system, though specific lead costs vary by industry, creative, and offer.",
      },
    ],
  },
  {
    slug: "shopify-wordpress",
    title: "Shopify & WordPress Development",
    category: "Web Development",
    icon: ShoppingBag,
    description:
      "Professional e-commerce stores and custom websites. Fast, SEO-ready, and fully manageable platforms built for scale.",
    startingPrice: "From $250",
    deliveryTime: "14-30",
    heroFeatures: [
      "Premium Theme Customization",
      "Mobile-Optimized Design",
      "SEO-Ready Architecture",
      "Speed Optimization",
      "Payment Gateway Setup",
    ],
    fullScope: [
      {
        title: "Design & Layout",
        features: [
          "Custom homepage design",
          "Product/Service page layouts",
          "Responsive mobile design",
          "Brand color integration",
        ],
      },
      {
        title: "E-commerce/Functionality",
        features: [
          "Product uploads",
          "Cart & Checkout optimization",
          "Shipping rules",
          "Tax configuration",
        ],
      },
      {
        title: "Performance",
        features: [
          "Image compression",
          "Code minification",
          "Caching setup",
          "Core Web Vitals optimization",
        ],
      },
      {
        title: "Marketing & SEO",
        features: [
          "On-page SEO fundamentals",
          "Email capture popups",
          "Abandoned cart setup",
          "Analytics integration",
        ],
      },
    ],
    process: [
      {
        step: "01",
        title: "Discovery",
        desc: "Understanding your brand, product catalog, and required functionalities.",
      },
      {
        step: "02",
        title: "Design Phase",
        desc: "Creating mockups for the homepage and key internal pages.",
      },
      {
        step: "03",
        title: "Development",
        desc: "Building the site, installing necessary plugins/apps, and configuring settings.",
      },
      {
        step: "04",
        title: "Content & Products",
        desc: "Uploading your content, products, and setting up collections.",
      },
      {
        step: "05",
        title: "Testing & Launch",
        desc: "Testing purchases, forms, and speed before pointing the domain.",
      },
    ],
    faqs: [
      {
        q: "Which platform is better for me?",
        a: "If you are primarily selling physical products, Shopify is usually best. For service businesses or complex content sites, WordPress is preferred.",
      },
      {
        q: "Will I be able to edit the site myself?",
        a: "Yes, I build using user-friendly builders like Elementor Pro or Shopify's native editor and provide training on how to make updates.",
      },
      {
        q: "Do you provide hosting?",
        a: "Shopify includes hosting. For WordPress, I can recommend reliable hosts or set it up and migrate DNS/SSL on your preferred provider.",
      },
    ],
  },
  {
    slug: "project-management",
    title: "Project Management & SOPs",
    category: "Operations",
    icon: ClipboardList,
    description:
      "Streamlining your team's delivery process, managing remote workflows, and creating clear SOPs to ensure consistent results.",
    startingPrice: "Custom Scope",
    deliveryTime: "14",
    heroFeatures: [
      "Task Management Setup (ClickUp/Asana)",
      "Standard Operating Procedures (SOPs)",
      "Team Onboarding Systems",
      "Delivery Optimization",
      "Automated Status Updates",
    ],
    fullScope: [
      {
        title: "Workspace Setup",
        features: [
          "ClickUp/Asana architecture",
          "Custom statuses & fields",
          "Dashboard creation",
          "Client portals",
        ],
      },
      {
        title: "SOP Creation",
        features: [
          "Process mapping",
          "Step-by-step documentation",
          "Video walkthroughs",
          "Template creation",
        ],
      },
      {
        title: "Automation",
        features: [
          "Task dependencies",
          "Automated assignments",
          "Client update emails",
          "Slack/Discord integration",
        ],
      },
      {
        title: "Team Alignment",
        features: [
          "Role definition",
          "KPI tracking setup",
          "Onboarding flows",
          "Communication guidelines",
        ],
      },
    ],
    process: [
      {
        step: "01",
        title: "Process Audit",
        desc: "Interviewing your team to understand current bottlenecks and workflows.",
      },
      {
        step: "02",
        title: "Architecture Design",
        desc: "Designing the ideal hierarchy in your project management tool.",
      },
      {
        step: "03",
        title: "Documentation",
        desc: "Extracting knowledge from founders and documenting it into actionable SOPs.",
      },
      {
        step: "04",
        title: "System Build",
        desc: "Configuring the software, templates, and automations.",
      },
      {
        step: "05",
        title: "Rollout",
        desc: "Training the team on the new system and enforcing adoption.",
      },
    ],
    faqs: [
      {
        q: "What tools do you work with?",
        a: "I primarily build in ClickUp, Asana, Monday.com, and Notion.",
      },
      {
        q: "Can you manage our team ongoing?",
        a: "Yes, I offer dedicated remote Marketing Operations & Project Management as an embedded leadership role.",
      },
      {
        q: "How do you create SOPs if you don't know our business?",
        a: "I conduct structured interviews and screen-recording sessions with your team to extract the process, then format and document it clearly.",
      },
    ],
  },
];

export const serviceCards = services.map(({ slug, title, icon, description }) => ({
  slug,
  title,
  icon,
  description,
}));
