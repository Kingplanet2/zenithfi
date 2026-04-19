import Navbar from "@/components/shared/Navbar";
import Hero from "@/components/landing/Hero";
import StatsBar from "@/components/landing/StatsBar";
import PackagePreview from "@/components/landing/PackagePreview";
import HowItWorks from "@/components/landing/HowItWorks";
import Footer from "@/components/shared/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-navy">
      <Navbar />
      <Hero />
      <StatsBar />
      <PackagePreview />
      <HowItWorks />
      <Footer />
    </main>
  );
}