import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export const WhatsAppFAB = () => (
  <a
    href={whatsappLink("Hi Spotless Auto! I'd like to know more about your detailing services.")}
    target="_blank"
    rel="noreferrer"
    aria-label="Chat with Spotless Auto on WhatsApp"
    className="fixed bottom-6 right-6 z-50 group flex items-center gap-3 bg-primary text-primary-foreground pl-4 pr-5 py-3 rounded-full shadow-[0_10px_40px_-10px_hsl(var(--primary))] hover:scale-110 transition-transform animate-pulse-red"
  >
    <MessageCircle className="h-5 w-5" />
    <span className="hidden md:inline font-display tracking-widest text-sm">CHAT NOW</span>
  </a>
);
