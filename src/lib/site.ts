export const SITE = {
  name: "Spotless Auto",
  city: "Kochi, Kerala",
  phone: "+91 85898 79477",
  whatsapp: "918589879477", // digits only, country code first
  email: "hello@spotlessauto.in",
  address: "Door No. 24/1024, NH Bypass, Kakkanad, Kochi, Kerala 682030",
  instagram: "https://instagram.com/spotlessauto",
  hours: "Mon – Sat · 9:00 AM – 8:00 PM",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
