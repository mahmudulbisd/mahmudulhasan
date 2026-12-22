import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for mahmudulhasan.site.",
};

export default function TermsPage() {
  return (
    <section className="pt-36 pb-24">
      <div className="max-w-3xl mx-auto px-6 space-y-6 text-muted leading-relaxed">
        <h1 className="text-4xl font-extrabold text-foreground font-display tracking-tight">
          Terms of Service
        </h1>
        <p>
          Content on this site describes the professional experience and
          services of {siteConfig.name}. Case-study figures are reported as
          measured in the relevant ad and analytics platforms.
        </p>
        <p>
          Any engagement, role or project is governed by a separate written
          agreement. Nothing on this site is a guarantee of specific marketing
          results, which depend on offer, market and budget.
        </p>
        <p>
          Questions:{" "}
          <a className="text-accent" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
