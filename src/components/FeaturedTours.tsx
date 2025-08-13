import { Star, Clock, Users, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import angkorWatHero from "@/assets/angkor-wat-hero.jpg";
import royalPalace from "@/assets/royal-palace.jpg";
import bayonTemple from "@/assets/bayon-temple.jpg";
import kohRongBeach from "@/assets/koh-rong-beach.jpg";

const FeaturedTours = () => {
  const tours = [
    {
      id: 1,
      title: "Angkor Wat Sunrise Tour",
      image: angkorWatHero,
      location: "Siem Reap",
      duration: "1 Day",
      groupSize: "2-15",
      price: 85,
      rating: 4.9,
      reviews: 324,
      description: "Witness the magical sunrise over the iconic Angkor Wat temple complex"
    },
    {
      id: 2,
      title: "Royal Palace & City Tour",
      image: royalPalace,
      location: "Phnom Penh",
      duration: "Half Day",
      groupSize: "2-12",
      price: 45,
      rating: 4.7,
      reviews: 189,
      description: "Explore the magnificent Royal Palace and learn about Cambodian history"
    },
    {
      id: 3,
      title: "Bayon Temple Explorer",
      image: bayonTemple,
      location: "Angkor Thom",
      duration: "1 Day",
      groupSize: "2-10",
      price: 75,
      rating: 4.8,
      reviews: 256,
      description: "Discover the mysterious faces of Bayon temple and ancient Khmer architecture"
    },
    {
      id: 4,
      title: "Island Paradise Getaway",
      image: kohRongBeach,
      location: "Koh Rong",
      duration: "3 Days",
      groupSize: "2-8",
      price: 185,
      rating: 4.9,
      reviews: 412,
      description: "Relax on pristine beaches and enjoy crystal clear waters"
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Featured Tours
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover the most popular and highly-rated tours across Cambodia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tours.map((tour) => (
            <Card key={tour.id} variant="tour" className="group">
              <div className="relative overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-all duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    ${tour.price}
                  </span>
                </div>
                <div className="absolute top-4 right-4 flex items-center bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                  <span className="text-white text-sm font-medium">{tour.rating}</span>
                </div>
              </div>

              <CardContent className="p-4">
                <div className="flex items-center text-muted-foreground text-sm mb-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  {tour.location}
                </div>
                
                <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                  {tour.title}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {tour.description}
                </p>

                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {tour.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {tour.groupSize}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {tour.reviews} reviews
                  </span>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(tour.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-4 pt-0">
                <Button variant="default" className="w-full">
                  Book Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero" size="lg">
            View All Tours
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTours;