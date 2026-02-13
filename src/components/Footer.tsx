import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1 space-y-4">
            <h3 className="text-2xl font-serif font-bold text-white">
              Gwalior<span className="text-secondary">Heritage</span>
            </h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Premium guided tours for international travelers. Discover the royal history of India with safety, comfort, and transparency.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">Explore</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li><Link href="/" className="hover:text-white transition-colors cursor-pointer">Home</Link></li>
              <li><Link href="/packages" className="hover:text-white transition-colors cursor-pointer">Tour Packages</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors cursor-pointer">About Gwalior</Link></li>
              <li><Link href="/why-us" className="hover:text-white transition-colors cursor-pointer">Why Choose Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">Contact</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li>WhatsApp: +91 8817463663 </li>
              <li>Email: anuragojhaind2005@gmail.com</li>
              <li>Available 24/7 for enquiries</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">Legal</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>Refund Policy</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Gwalior Heritage Tours. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
