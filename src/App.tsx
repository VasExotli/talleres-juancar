import { useState } from "react";
import { PreviewBanner } from "./components/PreviewBanner";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ServicesSection } from "./components/ServicesSection";
import { WhyUsSection } from "./components/WhyUsSection";
import { ReviewsSection } from "./components/ReviewsSection";
import { LocationSection } from "./components/LocationSection";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { LegalModal, type LegalDocType } from "./components/LegalModal";
import { clientConfig } from "./data/clientConfig";

export function App() {
  const [showPreviewBanner, setShowPreviewBanner] = useState(true);
  const [selectedService, setSelectedService] = useState<string>(
    clientConfig.services[0].shortLabel
  );
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocType>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <PreviewBanner
        visible={showPreviewBanner}
        onClose={() => setShowPreviewBanner(false)}
      />
      <Navbar />
      <main className="flex-1">
        <Hero
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
        <ServicesSection onSelectService={setSelectedService} />
        <WhyUsSection />
        <ReviewsSection />
        <LocationSection />
      </main>
      <Footer onOpenLegal={setActiveLegalDoc} />
      <FloatingWhatsApp />
      <LegalModal
        doc={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />
    </div>
  );
}

export default App;
