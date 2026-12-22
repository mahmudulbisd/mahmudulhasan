import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for mahmudulhasan.site.",
};

export default function PrivacyPage() {
  return (
    <section className="pt-36 pb-24">
      <div className="max-w-3xl mx-auto px-6 space-y-6 text-muted leading-relaxed">
        <h1 className="text-4xl font-extrabold text-foreground font-display tracking-tight">
          Privacy Policy
        </h1>
        <p>
          This site is operated by {siteConfig.name} ({siteConfig.location}).
          If you contact me through the form, email or WhatsApp, I use the
          details you provide only to reply to your enquiry.
        </p>
        <p>
          The site uses Google Analytics to understand aggregate traffic. No
          personal data is sold or shared with third parties for marketing.
        </p>
        <p>
          To ask about, correct or delete information you have sent me, email{" "}
          <a className="text-accent" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
