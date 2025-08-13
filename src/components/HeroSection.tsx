import { useState } from "react";
import { Search, Calendar, Users, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import angkorWatHero from "@/assets/angkor-wat-hero.jpg";
import floatingVillage from "@/assets/floating-village.jpg";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: angkorWatHero,
      title: "Discover Ancient Wonders",
      subtitle: "Explore the magnificent temples of Angkor Wat",
      location: "Siem Reap"
    },
    {
      image: floatingVillage,
      title: "Floating Villages Adventure",
      subtitle: "Experience life on the water at Tonle Sap Lake",
      location: "Kompong Chhnang"
    }
  ];

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slideshow */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}
      </div>


      {/* Slide Indicators */}
      {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-primary-glow' : 'bg-white/50'
            }`}
          />
        ))}
      </div> */}
    </section>
  );
};

export default HeroSection;