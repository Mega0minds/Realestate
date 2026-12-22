import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PmHero from "@/components/services/project-management/PmHero";
import PmIntro from "@/components/services/project-management/PmIntro";
import PmCapabilities from "@/components/services/project-management/PmCapabilities";
import PmProcess from "@/components/services/project-management/PmProcess";
import PmWhoWeSupport from "@/components/services/project-management/PmWhoWeSupport";
import PmCta from "@/components/services/project-management/PmCta";

export const metadata: Metadata = {
  title: "Construction Project Management — STARNOR WEISE",
  description:
    "Structured construction project management and coordination — helping clients oversee project activities, manage resources and maintain focus on quality, cost and delivery objectives.",
};

export default function ProjectManagementPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <PmHero />
      <PmIntro />
      <PmCapabilities />
      <PmProcess />
      <PmWhoWeSupport />
      <PmCta />
      <Footer />
    </main>
  );
}
