import type { Metadata } from "next";
import { CtaSection } from "@/components/home/cta-section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Mahmudul Hasan about Head of Marketing roles, B2B agency growth, CRM automation and paid media leadership.",
};

export default function ContactPage() {
  return (
    <div className="pt-24 md:pt-28">
      <CtaSection />
    </div>
  );
}
