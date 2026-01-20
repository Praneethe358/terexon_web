import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import InteractiveExperience from "@/components/InteractiveExperience";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950">
      <Navbar />
      <HeroSection />
      <InteractiveExperience />
      <FeaturesGrid />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
