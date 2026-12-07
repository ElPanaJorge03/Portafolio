import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { JimBarSpotlight } from "@/components/JimBarSpotlight";
import { ServiceStations } from "@/components/ServiceStations";
import { AboutAndClosing } from "@/components/AboutAndClosing";
import { SpiderThread } from "@/components/SpiderThread";

export default function Home() {
  return (
    <div className="min-h-dvh bg-[var(--ground)] text-[var(--ink)]">
      <Navbar />
      <SpiderThread />
      <main>
        <HeroSection />
        <CapabilitiesSection />
        <JimBarSpotlight />
        <ServiceStations />
      </main>
      <AboutAndClosing />
    </div>
  );
}
