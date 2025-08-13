import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

const Footer = () => {
  const quickLinks = [
    { name: "Destinations", href: "#destinations" },
    { name: "Tours", href: "#tours" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
    { name: "Blog", href: "#blog" },
    { name: "FAQ", href: "#faq" }
  ];

  const tourCategories = [
    { name: "Temple Tours", href: "#temples" },
    { name: "Cultural Tours", href: "#culture" },
    { name: "Beach Tours", href: "#beaches" },
    { name: "Adventure Tours", href: "#adventure" },
    { name: "Food Tours", href: "#food" },
    { name: "Photography Tours", href: "#photography" }
  ];

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "Youtube", icon: Youtube, href: "#" }
  ];

  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter Section */}
      <div className="border-b border-background/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card variant="gradient" className="p-8 bg-gradient-sunset text-center">
            <h3 className="text-2xl font-bold mb-4 text-white">
              Stay Updated with Our Latest Tours
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Subscribe to our newsletter and be the first to know about new destinations, 
              special offers, and travel tips for Cambodia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white/20 border-white/30 text-white placeholder:text-white/70"
              />
              <Button variant="secondary" className="bg-white text-foreground hover:bg-white/90">
                Subscribe
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <MapPin className="w-8 h-8 text-primary-glow" />
              <span className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                Tour Cambodia
              </span>
            </div>
            <p className="text-background/70 mb-6 leading-relaxed">
              Your trusted partner for discovering the wonders of Cambodia. 
              We create authentic experiences that connect you with the rich culture, 
              history, and natural beauty of this amazing country.
            </p>
            <div className="space-y-3">
              <div className="flex items-center text-background/70">
                <Phone className="w-5 h-5 mr-3 text-primary-glow" />
                <span>+855 12 345 678</span>
              </div>
              <div className="flex items-center text-background/70">
                <Mail className="w-5 h-5 mr-3 text-primary-glow" />
                <span>info@tourcambodia.com</span>
              </div>
              <div className="flex items-center text-background/70">
                <MapPin className="w-5 h-5 mr-3 text-primary-glow" />
                <span>Siem Reap, Cambodia</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary-glow">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-primary-glow transition-smooth"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tour Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary-glow">Tour Categories</h4>
            <ul className="space-y-3">
              {tourCategories.map((category) => (
                <li key={category.name}>
                  <a
                    href={category.href}
                    className="text-background/70 hover:text-primary-glow transition-smooth"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-primary-glow">Follow Us</h4>
            <p className="text-background/70 mb-6">
              Stay connected and see the latest from our tours and destinations.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary-glow hover:text-foreground transition-smooth"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-background/70 text-sm mb-4 md:mb-0">
              © 2024 Tour Cambodia. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-background/70 hover:text-primary-glow transition-smooth">
                Privacy Policy
              </a>
              <a href="#" className="text-background/70 hover:text-primary-glow transition-smooth">
                Terms of Service
              </a>
              <a href="#" className="text-background/70 hover:text-primary-glow transition-smooth">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;