export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "CRM & Automation",
    skills: [
      "GoHighLevel Setup & Administration",
      "Workflow & Pipeline Automation",
      "AI Chatbots & Conversational AI",
      "SMS/Email Follow-up Sequences",
    ],
  },
  {
    category: "Paid Media",
    skills: [
      "Meta Ads (Facebook & Instagram)",
      "Google Ads & YouTube",
      "LinkedIn Advertising",
      "Pixel & Server-Side Tracking",
    ],
  },
  {
    category: "Web & Design",
    skills: [
      "High-Converting Funnels",
      "Landing Page Design",
      "WordPress & Shopify",
      "Conversion Copywriting",
    ],
  },
  {
    category: "Operations",
    skills: [
      "Project Management (ClickUp/Asana)",
      "SOP Documentation",
      "CRM Data Migration",
      "Team Training & Handover",
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "Rain Assembly",
    role: "Marketing Operations & Project Manager",
    period: "Sep 2019–Present",
    description:
      "Manage digital & CRM operations across 30+ US client sub-accounts on GoHighLevel, build WordPress (Elementor Pro) sites, handle DNS/SSL/cPanel/Plesk & Microsoft 365 tenant migrations, and lead US-timezone client delivery.",
  },
  {
    company: "Mahmud Digital Solutions",
    role: "Performance Marketing & Automation Specialist",
    period: "Dec 2020–Present",
    description:
      "Deliver Meta Ads, Google Ads, LinkedIn Ads, GA4/GTM/CAPI tracking, Shopify/WordPress funnels, and GoHighLevel CRM automation integrated with Zapier, Make, and n8n.",
  },
  {
    company: "Upwork & Fiverr",
    role: "GoHighLevel, Shopify & Paid Ads Specialist",
    period: "Aug 2019–Present",
    description:
      "200+ completed international projects (100% Upwork Job Success) covering Shopify store optimization, WordPress funnels, paid media, and B2B LinkedIn growth.",
  },
  {
    company: "BRAC — Skill Development Sector",
    role: "Associate Marketing Officer",
    period: "Sep 2018–Sep 2019",
    description:
      "Executed regional outreach, promotional campaigns, and stakeholder coordination for national skill development programs.",
  },
  {
    company: "Paragon Agro · Akij Food · PRAN-RFL",
    role: "Earlier Career in B2B & Territory Sales",
    period: "2014–2018",
    description:
      "Territory management, distributor relations, and customer acquisition across Narayanganj and Sonargaon regions.",
  },
];

export interface CaseStudy {
  title: string;
  industry: string;
  tag: string;
  image: string;
  challenge: string;
  solution: string;
  result: string;
}

export const caseStudies: CaseStudy[] = [
  {
    title: "MuthPump.com — Web & Microsoft 365 Migration",
    industry: "USA B2B Industrial",
    tag: "WordPress + M365 Ops",
    image: "/MuthPump_WordPress_Portfolio.png",
    challenge: "Outdated web presence and email locked in GoDaddy Outlook.",
    solution:
      "Built full Elementor Pro website & migrated to standalone Microsoft 365 tenant.",
    result: "Modern US B2B site + zero-downtime M365 control",
  },
  {
    title: "Meta Ads Creative A/B Testing",
    industry: "E-Commerce & FMCG",
    tag: "Meta Ads + Funnel",
    image: "/FMCG_Campaign_Performance_Case_Study.png",
    challenge:
      "Nov 2026: an organic food/spice combo offer needed predictable WhatsApp inquiries at minimal acquisition cost.",
    solution:
      "WhatsApp messaging objective across 7 ad sets and 29 ads, tracked end to end with Meta Pixel, server-side CAPI and GA4. Scope, stated plainly: largest monthly budget managed is ~$500 — the strength here is measurement, funnel and cost-per-conversation discipline.",
    result: "433 qualified conversations at $0.12 each on $50.71 spend",
  },
  {
    title: "30+ GoHighLevel CRM & Shopify Systems",
    industry: "Agencies & E-Commerce",
    tag: "GHL + Shopify CRO",
    image:
      "https://vibe.filesafe.space/1775282727415477231/assets/45f4a7fe-389b-48b6-a585-6a8ef23430d5.jpg",
    challenge:
      "Fragmented lead follow-ups, tracking gaps, and low store conversion.",
    solution:
      "Deployed GHL pipelines, Zapier/n8n automations, CAPI tracking & Shopify CRO.",
    result: "100% Upwork JSS & 5.0★ repeat client builds",
  },
  {
    title: "B2B Outbound & Agency White-Label Outreach",
    industry: "B2B Services & Agencies",
    tag: "Outbound Email + GHL Workflows",
    image: "",
    challenge:
      "B2B pipeline without paid spend: reaching Australian restaurants and US agencies with deliverable, compliant outbound.",
    solution:
      "MX-verified contact lists, segmented GoHighLevel email workflows with staged follow-ups, and reply handling routed into CRM pipelines.",
    result: "Repeatable outbound system for agency white-label offers",
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Mahmudul is a terrific freelancer! Because of his reliable and timely delivery month after month we are able to grow our business. Unlike others who ask WHY, Mahmudul always answers 'Why Not?'",
    name: "Fred Nilson",
    role: "Chief Commercial Officer, Rain Assembly (USA)",
    initials: "FN",
  },
  {
    quote:
      "It was great working with Mahmudul. This must be the 3rd or 4th job he has completed for me and he always did a great job. He was very responsive.",
    name: "Remzi",
    role: "Repeat Shopify Client (Upwork 5.0★)",
    initials: "RM",
  },
  {
    quote:
      "It was the second time working with Mahmudul and it was a pleasure. Looking forward to continuing working with him in the future — 10/10.",
    name: "Verified Upwork Client",
    role: "Website Optimization Client (5.0★)",
    initials: "UP",
  },
];
