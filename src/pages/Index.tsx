import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeaturedTours from "@/components/FeaturedTours";
import PopularDestinations from "@/components/PopularDestinations";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <FeaturedTours />
      <PopularDestinations />
      <TestimonialsSection />
      <Footer />
    </div>
  );
};

export default Index;
