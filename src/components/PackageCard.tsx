import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Check, MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/components/WhatsAppButton";

interface PackageCardProps {
  title: string;
  price: string;
  duration: string;
  highlights: string[];
  includes: string[];
  image: string;
}

export function PackageCard({ title, price, duration, highlights, includes, image }: PackageCardProps) {
  const message = `Hello, I am interested in the ${title} package. Please share details.`;

  return (
    <Card className="overflow-hidden border-border/50 hover:shadow-lg transition-all duration-300 group h-full flex flex-col bg-card">
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className="bg-white/90 text-primary backdrop-blur-sm shadow-sm font-semibold px-3 py-1">
            {duration}
          </Badge>
        </div>
      </div>

      <CardHeader className="pb-2">
        <h3 className="font-serif text-2xl font-bold text-primary">{title}</h3>
        <p className="text-xl font-medium text-secondary-foreground mt-1">{price}</p>
      </CardHeader>

      <CardContent className="space-y-6 flex-grow">
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Highlights</h4>
          <ul className="space-y-2">
            {highlights.map((highlight, index) => (
              <li key={index} className="flex items-start gap-2 text-foreground/80 text-sm">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">Includes</h4>
          <div className="flex flex-wrap gap-2">
            {includes.map((item, index) => (
              <Badge key={index} variant="outline" className="bg-accent/20 border-accent text-foreground/80 font-normal">
                <Check className="w-3 h-3 mr-1 text-green-600" />
                {item}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-2 pb-6">
        <Button 
          className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white gap-2 h-12 text-base font-medium rounded-md shadow-sm transition-all"
          asChild
        >
          <a href={getWhatsAppLink(message)} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-5 h-5 fill-current" />
            Book Now on WhatsApp
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
