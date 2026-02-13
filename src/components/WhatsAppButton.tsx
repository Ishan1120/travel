import { Phone } from "lucide-react";

export const WHATSAPP_NUMBER = "918817463663"; // Placeholder number

export function getWhatsAppLink(message: string) {
  return `https://wa.me/${8817463663}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppFloatingButton() {
  const message = "Hello, I'd like to know more about your Gwalior tour packages.";
  
  return (
    <a
      href={getWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-lg hover:bg-[#128C7E] transition-all hover:scale-105 font-medium"
      data-testid="btn-whatsapp-floating"
    >
      <Phone className="w-5 h-5 fill-current" />
      <span>Chat with us</span>
    </a>
  );
}
