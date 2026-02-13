import { getWhatsAppLink } from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { MessageCircle, Mail } from "lucide-react";

export default function Contact() {
  const enquiryMessage = "Hello, I have a general enquiry about Gwalior Heritage Tours.";
  const email = "anuragojhaind2005@gmail.com";

  return (
    <div className="min-h-screen bg-muted/30 py-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Contact Us</h1>
          <p className="text-xl text-muted-foreground">
            We are here to answer your questions and help plan your perfect Gwalior experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* WhatsApp Card */}
          <div className="bg-card border border-border/50 rounded-2xl p-10 text-center shadow-lg hover:shadow-xl transition-shadow flex flex-col items-center">
            <div className="w-16 h-16 bg-[#25D366]/10 rounded-full flex items-center justify-center text-[#25D366] mb-6">
              <MessageCircle className="w-8 h-8 fill-current" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">Chat on WhatsApp</h2>
            <p className="text-muted-foreground mb-8">
              The fastest way to reach us. Get instant responses for bookings and quick questions.
            </p>
            <Button 
              className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white h-12 text-lg rounded-full"
              asChild
            >
              <a href={getWhatsAppLink(enquiryMessage)} target="_blank" rel="noopener noreferrer">
                Open WhatsApp
              </a>
            </Button>
          </div>

          {/* Email Card */}
          <div className="bg-card border border-border/50 rounded-2xl p-10 text-center shadow-lg hover:shadow-xl transition-shadow flex flex-col items-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
              <Mail className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-4">Email Us</h2>
            <p className="text-muted-foreground mb-8">
              Prefer email? Send us a message and we'll get back to you within 24 hours.
            </p>
            <Button 
              variant="outline"
              className="w-full h-12 text-lg rounded-full"
              asChild
            >
              <a href={`mailto:${email}`}>
                {email}
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-lg font-semibold text-primary mb-2">Operating Hours</h3>
          <p className="text-muted-foreground">Monday - Sunday: 9:00 AM - 9:00 PM (IST)</p>
        </div>
      </div>
    </div>
  );
}
