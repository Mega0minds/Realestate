import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesIntro from "@/components/services/ServicesIntro";
import CoreServices from "@/components/services/CoreServices";
import IntegratedApproach from "@/components/services/IntegratedApproach";
import ServicesCta from "@/components/services/ServicesCta";

export const metadata: Metadata = {
  title: "Our Services — STARNOR WEISE",
  description:
    "Integrated property and built-environment solutions across construction, project management, renovation, facilities management, technical maintenance and office fit-outs.",
};

export default function ServicesPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <ServicesHero />
      <ServicesIntro />
      <CoreServices />
      <IntegratedApproach />
      <ServicesCta />
      <Footer />
    </main>
  );
}
