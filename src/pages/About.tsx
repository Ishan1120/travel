import aboutImage from "@/assets/about-gwalior.png";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <span className="text-secondary font-semibold uppercase tracking-wider text-sm">About The City</span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary leading-tight">
              Gwalior: A Symphony of Stone and Music
            </h1>
            
            <div className="prose prose-lg text-muted-foreground">
              <p>
                Nestled in the heart of India, Gwalior is a city where history is etched into every stone. Famous for its massive hilltop fort—described by Mughal Emperor Babur as "the pearl among fortresses in India"—Gwalior offers a glimpse into a glorious past of Tomar, Mughal, and Scindia dynasties.
              </p>
              <p>
                But Gwalior is more than just monuments. It is the birthplace of Tansen, the legendary musician, and remains a center for Indian classical music. The city seamlessly blends its royal heritage with a quiet, small-town charm that is often missed by the rush of typical tourist circuits.
              </p>
              <p>
                For the international traveler, Gwalior offers an authentic Indian experience without the overwhelming chaos. It is a city of stories, waiting to be heard.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <h4 className="text-4xl font-serif font-bold text-secondary mb-2">8th</h4>
                <p className="text-sm text-foreground/80 font-medium">Century Origins</p>
              </div>
              <div>
                <h4 className="text-4xl font-serif font-bold text-secondary mb-2">3</h4>
                <p className="text-sm text-foreground/80 font-medium">Major Dynasties</p>
              </div>
            </div>

            <div className="pt-6">
              <Button size="lg" className="rounded-full" asChild>
                <Link href="/packages">Explore Our Packages</Link>
              </Button>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={aboutImage} 
                alt="Gwalior Scenery" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-2/3 bg-card p-8 shadow-xl rounded-xl hidden md:block">
              <p className="font-serif italic text-lg text-primary">
                "The pearl amongst fortresses in India."
              </p>
              <p className="text-sm text-muted-foreground mt-2">— Emperor Babur</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
