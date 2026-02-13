import { PackageCard } from "@/components/PackageCard";
import packageRoyal from "@/assets/package-royal.png";
import packageHeritage from "@/assets/package-heritage.png";
import packageCulture from "@/assets/package-culture.png";

export default function Packages() {
  const packages = [
    {
      title: "Royal Fort & Palace Tour",
      price: "$80 USD / Person",
      duration: "Full Day (8 Hours)",
      highlights: [
        "Private guided tour of Gwalior Fort",
        "Exclusive entry to Jai Vilas Palace",
        "Sunset view from the ramparts",
        "Visit to Man Singh Palace"
      ],
      includes: ["Private AC Car", "English Speaking Guide", "All Entry Tickets", "Lunch at Heritage Hotel", "Water & Snacks"],
      image: packageRoyal
    },
    {
      title: "Spiritual Heritage Walk",
      price: "$55 USD / Person",
      duration: "Half Day (4 Hours)",
      highlights: [
        "Sas Bahu Temple architecture",
        "Teli Ka Mandir exploration",
        "Tansen Tomb music history",
        "Sun Temple visit"
      ],
      includes: ["Private AC Car", "English Speaking Guide", "Entry Tickets", "Refreshments"],
      image: packageHeritage
    },
    {
      title: "Cultural City Experience",
      price: "$65 USD / Person",
      duration: "6 Hours",
      highlights: [
        "Old city heritage walk",
        "Local craft workshops",
        "Authentic culinary tasting",
        "Visit to Maharaj Bada"
      ],
      includes: ["Transport", "Local Guide", "Food Tasting", "Souvenir", "Tea Session"],
      image: packageCulture
    },
    {
      title: "Gwalior Photography Tour",
      price: "$90 USD / Person",
      duration: "Sunrise to Sunset",
      highlights: [
        "Golden hour at Gwalior Fort",
        "Street photography in Old City",
        "Architecture details shoot",
        "Expert photography guidance"
      ],
      includes: ["Transport", "Photography Guide", "Breakfast & Lunch", "Permits"],
      image: packageRoyal // Reusing image for now, typically would generate another
    }
  ];

  return (
    <div className="min-h-screen py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Our Tour Packages</h1>
          <p className="text-xl text-muted-foreground">
            Explore our curated selection of fixed-price tours. Each experience is designed to offer a safe, comfortable, and authentic insight into Gwalior's royal heritage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <PackageCard key={index} {...pkg} />
          ))}
        </div>
      </div>
    </div>
  );
}
