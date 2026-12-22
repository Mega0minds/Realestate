import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import HowWeWork from "@/components/HowWeWork";
import WhyChooseUs from "@/components/WhyChooseUs";
import SelectedProjects from "@/components/SelectedProjects";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <Hero />
      <Services />
      <HowWeWork />
      <WhyChooseUs />
      <SelectedProjects />
      <CallToAction />
      <Footer />
    </main>
  );
}
