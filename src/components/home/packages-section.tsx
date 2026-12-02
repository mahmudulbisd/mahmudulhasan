import { Check } from "lucide-react";
import { BookingButton } from "@/components/booking-button";
import { Reveal } from "@/components/reveal";

const engagements = [
  {
    name: "Dedicated Remote Role",
    badge: "Full-Time / Part-Time",
    description:
      "US/UK Timezone Overlap — End-to-end Marketing Ops, GoHighLevel, Paid Ads & Web Execution",
    features: [
      "Full-time or part-time embedded team member",
      "GoHighLevel CRM, funnels & workflow administration",
      "Meta Ads, Google Ads, GA4/GTM & CAPI management",
      "WordPress, Shopify & Microsoft 365 operations",
    ],
    cta: "Discuss Remote Role",
    popular: false,
  },
  {
    name: "Monthly Growth & GHL Retainer",
    badge: "Flexible Monthly Support",
    description:
      "Ongoing CRM Automation, Campaign Optimization, Tracking & Reporting",
    features: [
      "Continuous GoHighLevel pipeline & snapshot updates",
      "Weekly Meta & Google Ads creative testing & scaling",
      "GA4, GTM & server-side CAPI attribution audits",
      "Priority Slack/ClickUp communication & reporting",
    ],
    cta: "Book Retainer Call",
    popular: true,
  },
  {
    name: "Focused Project Sprints",
    badge: "Scoped Deliverables",
    description:
      "GoHighLevel Sub-Account Setup, Shopify Store CRO, WordPress & M365 Migrations",
    features: [
      "GoHighLevel CRM & automation sub-account builds",
      "WordPress (Elementor Pro) & Shopify CRO sprints",
      "Zapier, Make & n8n cross-platform integrations",
      "DNS, SSL, cPanel/Plesk & Microsoft 365 migrations",
    ],
    cta: "Scope a Project",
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
              Engagement Models
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4 font-display">
              Ways We Can <span className="text-gradient">Work Together</span>
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              Whether you&apos;re hiring a remote Marketing Ops specialist or
              scoping a focused CRM, ads, or web sprint — here&apos;s how I
              plug into your team.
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
                    Most Popular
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
