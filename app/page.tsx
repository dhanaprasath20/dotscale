import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Results from "@/components/Results";
import WhyDotScale from "@/components/WhyDotScale";
import Process from "@/components/Process";
import Founder from "@/components/Founder";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="bg-[#080810] text-white overflow-x-hidden">
      <Navigation />
      <Hero />
      <Services />
      <Results />
      <WhyDotScale />
      <Process />
      <Founder />
      <Pricing />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
