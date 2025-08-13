import { MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import angkorWatHero from "@/assets/angkor-wat-hero.jpg";
import royalPalace from "@/assets/royal-palace.jpg";
import kohRongBeach from "@/assets/koh-rong-beach.jpg";
import floatingVillage from "@/assets/floating-village.jpg";

const PopularDestinations = () => {
  const destinations = [
    {
      id: 1,
      name: "Siem Reap",
      description: "Gateway to Angkor Wat and ancient temples",
      image: angkorWatHero,
      tours: 24,
      category: "Cultural"
    },
    {
      id: 2,
      name: "Phnom Penh",
      description: "Capital city rich in history and culture",
      image: royalPalace,
      tours: 18,
      category: "City"
    },
    {
      id: 3,
      name: "Koh Rong",
      description: "Pristine beaches and crystal clear waters",
      image: kohRongBeach,
      tours: 12,
      category: "Beach"
    },
    {
      id: 4,
      name: "Tonle Sap",
      description: "Floating villages and unique ecosystems",
      image: floatingVillage,
      tours: 8,
      category: "Nature"
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Cultural": return "bg-secondary text-secondary-foreground";
      case "City": return "bg-primary text-primary-foreground";
      case "Beach": return "bg-accent text-accent-foreground";
      case "Nature": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Popular Destinations
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore Cambodia's most captivating destinations and create unforgettable memories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {destinations.map((destination) => (
            <Card key={destination.id} variant="tour" className="group cursor-pointer">
              <div className="relative overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(destination.category)}`}>
                    {destination.category}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center mb-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="text-sm opacity-90">{destination.tours} tours available</span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-1">{destination.name}</h3>
                  <p className="text-sm opacity-90 line-clamp-2">{destination.description}</p>
                </div>
              </div>

              <CardContent className="p-4">
                <Button variant="ghost" className="w-full justify-between group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  Explore Tours
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Interactive Map Placeholder */}
        <Card variant="elevated" className="p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Interactive Cambodia Map</h3>
          <p className="text-muted-foreground mb-6">
            Click on any province to discover tours and attractions in that region
          </p>
          <div className="bg-gradient-card rounded-lg h-64 flex items-center justify-center border-2 border-dashed border-border">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-primary mx-auto mb-2" />
              <p className="text-muted-foreground">Interactive map coming soon</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default PopularDestinations;