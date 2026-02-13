import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from "@/assets/hero-gwalior.png";
import packageRoyal from "@/assets/package-royal.png";
import packageHeritage from "@/assets/package-heritage.png";
import packageCulture from "@/assets/package-culture.png";
import { PackageCard } from "@/components/PackageCard";
import { Shield, Clock, Heart, ArrowRight } from "lucide-react";

export default function Home() {
  const featuredPackages = [
    {
      title: "Royal Fort & Palace Tour",
      price: "$80 USD / Person",
      duration: "Full Day (8 Hours)",
      highlights: [
        "Private guided tour of Gwalior Fort",
        "Exclusive entry to Jai Vilas Palace",
        "Sunset view from the ramparts"
      ],
      includes: ["AC Transport", "English Guide", "Entry Tickets", "Lunch"],
      image: packageRoyal
    },
    {
      title: "Spiritual Heritage Walk",
      price: "$55 USD / Person",
      duration: "Half Day (4 Hours)",
      highlights: [
        "Sas Bahu Temple architecture",
        "Teli Ka Mandir exploration",
        "Tansen Tomb music history"
      ],
      includes: ["AC Transport", "English Guide", "Entry Tickets", "Snacks"],
      image: packageHeritage
    },
    {
      title: "Cultural City Experience",
      price: "$65 USD / Person",
      duration: "6 Hours",
      highlights: [
        "Old city heritage walk",
        "Local craft workshops",
        "Authentic culinary tasting"
      ],
      includes: ["Transport", "Local Guide", "Food Tasting", "Souvenir"],
      image: packageCulture
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Gwalior Fort" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        </div>
        
        <div className="container relative z-10 px-4 text-center text-white max-w-4xl mx-auto">
          <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-sm uppercase tracking-widest mb-6 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Welcome to India
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-100 text-shadow-lg">
            Discover Gwalior.<br/>Royal India, Made Easy.
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-light mb-10 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            Premium, fixed-price private tours designed exclusively for international travelers. Safe, transparent, and unforgettable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
            <Button size="lg" className="bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full px-8 h-14 text-lg shadow-xl" asChild>
              <a href="https://wa.me/918817463663?text=Hello%2C%20I'd%20like%20to%20know%20more%20about%20your%20Gwalior%20tour%20packages.">
                Book on WhatsApp
              </a>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/40 backdrop-blur-md rounded-full px-8 h-14 text-lg" asChild>
              <Link href="/packages">View Packages</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4 p-6">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto text-primary mb-6">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif font-semibold">Safe & Trustworthy</h3>
              <p className="text-muted-foreground">
                Verified English-speaking guides and safe transport. We prioritize your comfort and safety above all else.
              </p>
            </div>
            <div className="space-y-4 p-6">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto text-primary mb-6">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif font-semibold">Fixed Price Packages</h3>
              <p className="text-muted-foreground">
                Transparent pricing with no hidden costs. What you see is exactly what you pay. No haggling required.
              </p>
            </div>
            <div className="space-y-4 p-6">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto text-primary mb-6">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif font-semibold">Curated Experiences</h3>
              <p className="text-muted-foreground">
                Handpicked itineraries that showcase the best of Gwalior's history, culture, and music without the hassle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-secondary font-semibold uppercase tracking-wider text-sm">Our Experiences</span>
              <h2 className="text-4xl font-serif font-bold text-primary mt-2">Popular Tour Packages</h2>
            </div>
            <Link href="/packages">
              <a className="hidden md:flex items-center text-primary font-medium hover:text-secondary transition-colors group">
                View all packages <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPackages.map((pkg, index) => (
              <PackageCard key={index} {...pkg} />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Button variant="outline" className="rounded-full w-full" asChild>
              <Link href="/packages">View All Packages</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
