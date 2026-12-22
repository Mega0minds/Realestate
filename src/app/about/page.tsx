import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutHero from "@/components/about/AboutHero";
import WhoWeAre from "@/components/about/WhoWeAre";
import MissionVision from "@/components/about/MissionVision";
import CoreValues from "@/components/about/CoreValues";
import WhoWeWorkWith from "@/components/about/WhoWeWorkWith";
import AboutCta from "@/components/about/AboutCta";

export const metadata: Metadata = {
  title: "About Us — STARNOR WEISE",
  description:
    "Established in 2013, STARNOR WEISE provides integrated property and built-environment solutions across construction, project management, renovation and facilities management.",
};

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <AboutHero />
      <WhoWeAre />
      <MissionVision />
      <CoreValues />
      <WhoWeWorkWith />
      <AboutCta />
      <Footer />
    </main>
  );
}
