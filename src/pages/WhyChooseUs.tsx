import { CheckCircle2, Map, Users, Wallet } from "lucide-react";
import aboutImage from "@/assets/about-gwalior.png";

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Users,
      title: "English-Speaking Local Guides",
      description: "Our guides are fluent in English, professionally licensed, and passionate about Gwalior's history. No language barriers, just rich storytelling."
    },
    {
      icon: Wallet,
      title: "Transparent, Fixed Pricing",
      description: "We believe in honest pricing. The price you see includes everything listed—no hidden fees, no forced shopping stops, and absolutely no haggling."
    },
    {
      icon: CheckCircle2,
      title: "Designed for Foreign Travelers",
      description: "We understand the unique needs of international guests. From clean restrooms to safe food recommendations, we handle the details that matter to you."
    },
    {
      icon: Map,
      title: "Curated Itineraries",
      description: "Don't waste time planning. We've handpicked the best sights and experiences to maximize your time in Gwalior, ensuring a stress-free journey."
    }
  ];

  return (
    <div className="min-h-screen">
      <div className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={aboutImage} 
            alt="Gwalior Landscape" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
        </div>
        <div className="container relative z-10 px-4 text-center text-white">
          <h1 className="text-5xl font-serif font-bold mb-6">Why Choose Us</h1>
          <p className="text-xl max-w-2xl mx-auto text-white/90">
            We are dedicated to providing a safe, seamless, and sophisticated travel experience for our international guests.
          </p>
        </div>
      </div>

      <div className="py-24 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {reasons.map((reason, index) => (
            <div key={index} className="flex gap-6 group">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-primary/5 group-hover:bg-primary/10 transition-colors flex items-center justify-center text-primary">
                  <reason.icon className="w-8 h-8" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-3">{reason.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
