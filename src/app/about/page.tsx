import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import AboutHero from "@/components/landing/AboutHero";
import OurStory from "@/components/landing/OurStory";
import HowWeEarn from "@/components/landing/HowWeEarn";
import TeamSection from "@/components/landing/TeamSection";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-navy">
      <Navbar />
      <AboutHero />
      <OurStory />
      <HowWeEarn />
      <TeamSection />
      <Footer />
    </main>
  );
}