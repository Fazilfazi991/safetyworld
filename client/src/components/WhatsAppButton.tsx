import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "971585714496"; // Safety World phone number
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Hi%20Safety%20World%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 animate-pulse-glow hover:animate-none"
      title="Chat with us on WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}
