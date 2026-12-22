import { Check } from "lucide-react";
import { BookingButton } from "@/components/booking-button";
import { Reveal } from "@/components/reveal";

const engagements = [
  {
    name: "Marketing Strategy & Quarterly Planning",
    badge: "Strategy",
    description:
      "Positioning, ICP and offer definition translated into a quarterly channel plan with clear pipeline targets.",
    features: [
      "Market, competitor and funnel audit",
      "Quarterly growth plan with channel priorities",
      "Offer and landing-page strategy for B2B services",
      "Weekly reporting against agreed KPIs",
    ],
    cta: "Discuss the Role",
    popular: false,
  },
  {
    name: "Channel & Budget Management",
    badge: "Channels & Budget",
    description:
      "Paid, outbound and content channels managed as one budget — spend follows cost per qualified conversation.",
    features: [
      "Meta, Google and LinkedIn Ads management",
      "B2B outbound email and white-label agency outreach",
      "SEO and content calendar ownership",
      "Budget allocation by CPL and pipeline quality",
    ],
    cta: "Discuss the Role",
    popular: true,
  },
  {
    name: "Team, Tracking & Reporting",
    badge: "Operations",
    description:
      "The measurement layer founders can trust: GA4/GTM/CAPI attribution, CRM pipelines and CPL reporting.",
    features: [
      "GA4, GTM and server-side CAPI attribution",
      "GoHighLevel CRM pipelines and automation",
      "SOPs, team training and handover systems",
      "CPL and pipeline reporting to leadership",
    ],
    cta: "Discuss the Role",
    popular: false,
  },
];

export function PackagesSection() {
  return (
    <section id="packages" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary-hover font-bold text-xs uppercase tracking-widest rounded-full mb-4 border border-primary/30">
              How I Lead
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4 font-display">
              How I <span className="text-gradient">Lead Marketing</span>
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              Strategy first, channels second, measurement always — the
              operating system I bring to a Head of Marketing seat.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {engagements.map((pkg, i) => (
            <Reveal key={pkg.name} delay={i * 100}>
              <div
                className={`relative rounded-3xl p-8 border transition-all duration-300 h-full flex flex-col ${
                  pkg.popular
                    ? "bg-surface/70 border-transparent shadow-xl shadow-primary/20 md:-translate-y-4 ring-2 ring-primary"
                    : "bg-surface/40 border-border shadow-sm hover:border-primary/40"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-primary-dark text-white px-6 py-1.5 rounded-full text-xs font-bold shadow-md whitespace-nowrap">
                    Core Strength
                  </div>
                )}
                <div className="mb-6">
                  <div
                    className={`text-xs font-bold uppercase tracking-widest mb-2 ${
                      pkg.popular ? "text-primary-hover" : "text-accent"
                    }`}
                  >
                    {pkg.badge}
                  </div>
                  <h3 className="text-2xl font-extrabold text-foreground mb-2 font-display tracking-tight">
                    {pkg.name}
                  </h3>
                  <div className="text-muted text-sm leading-relaxed">
                    {pkg.description}
                  </div>
                </div>
                <ul className="space-y-3.5 mb-8 flex-grow">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-[#cbd2e1] min-w-0"
                    >
                      <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span className="break-words">{feature}</span>
                    </li>
                  ))}
                </ul>
                <BookingButton
                  variant={pkg.popular ? "primary" : "secondary"}
                  className="w-full py-3.5 rounded-xl font-semibold text-sm"
                >
                  {pkg.cta}
                </BookingButton>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
