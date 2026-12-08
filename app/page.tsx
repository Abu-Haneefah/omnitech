import { ServiceSelectionProvider } from "@/src/components/forms/ServiceSelectionProvider";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";
import AboutSection from "@/src/components/sections/AboutSection";
import CallToAction from "@/src/components/sections/CallToAction";
import ContactSection from "@/src/components/sections/ContactSection";
import Hero from "@/src/components/sections/Hero";
import IndustryStrip from "@/src/components/sections/IndustryStrip";
import ProcessSection from "@/src/components/sections/ProcessSection";
import ProductsSection from "@/src/components/sections/ProductsSection";
import ServicesSection from "@/src/components/sections/ServicesSection";
import SolutionSection from "@/src/components/sections/SolutionSection";

export default function Home() {
  return <ServiceSelectionProvider>
    <main>
      <Navbar />
      <Hero />
      <IndustryStrip />
      <AboutSection />
      <ServicesSection />
      <SolutionSection />
      <ProcessSection />
      <ProductsSection />
      <CallToAction />
      <ContactSection />
      <Footer />
    </main>
  </ServiceSelectionProvider>;
}
