import Navbar from "./components/Navbar";
import Hero from "./components/home/Hero";
import Collections from "./components/home/Collections";
import MapSection from "./components/home/MapSection";
import DigitalBuilds from "./components/home/DigitalBuilds";
import SiteFooter from "./components/home/SiteFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-charcoal text-ink">
      <Navbar />
      <main>
        <Hero />
        <Collections />
        <MapSection />
        <DigitalBuilds />
      </main>
      <SiteFooter />
    </div>
  );
}
