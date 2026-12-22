import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RrHero from "@/components/services/renovation-refurbishment/RrHero";
import RrIntro from "@/components/services/renovation-refurbishment/RrIntro";
import RrCapabilities from "@/components/services/renovation-refurbishment/RrCapabilities";
import RrPropertyTypes from "@/components/services/renovation-refurbishment/RrPropertyTypes";
import RrApproach from "@/components/services/renovation-refurbishment/RrApproach";
import RrCta from "@/components/services/renovation-refurbishment/RrCta";

export const metadata: Metadata = {
  title: "Renovation & Refurbishment — STARNOR WEISE",
  description:
    "Renovation and refurbishment solutions that help property owners and organisations improve existing spaces, upgrade building conditions and enhance property functionality.",
};

export default function RenovationRefurbishmentPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <RrHero />
      <RrIntro />
      <RrCapabilities />
      <RrPropertyTypes />
      <RrApproach />
      <RrCta />
      <Footer />
    </main>
  );
}
