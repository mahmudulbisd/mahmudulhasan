import type { Metadata } from "next";
import { AboutMe } from "@/components/home/about-me";
import { ExperienceSection } from "@/components/home/experience-section";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mahmudul Hasan — Head of Marketing profile. 7+ years running marketing operations for a US agency; 10+ years total including FMCG sales and field marketing.",
};

export default function AboutPage() {
  return (
    <div className="pt-24 md:pt-28">
      <AboutMe />
      <ExperienceSection />
    </div>
  );
}
