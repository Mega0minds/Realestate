import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CdHero from "@/components/services/construction-development/CdHero";
import CdIntro from "@/components/services/construction-development/CdIntro";
import CdCapabilities from "@/components/services/construction-development/CdCapabilities";
import CdApproach from "@/components/services/construction-development/CdApproach";
import CdWhoWeSupport from "@/components/services/construction-development/CdWhoWeSupport";
import CdCta from "@/components/services/construction-development/CdCta";

export const metadata: Metadata = {
  title: "Construction & Development — STARNOR WEISE",
  description:
    "STARNOR WEISE provides construction and development support through coordinated project delivery, contractor management, quality monitoring and practical construction oversight.",
};

export default function ConstructionDevelopmentPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <CdHero />
      <CdIntro />
      <CdCapabilities />
      <CdApproach />
      <CdWhoWeSupport />
      <CdCta />
      <Footer />
    </main>
  );
}
