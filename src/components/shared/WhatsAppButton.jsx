// components/shared/WhatsAppButton.jsx
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const message = encodeURIComponent("আসসালামু আলাইকুম, আমি কোর্স সম্পর্কে বিস্তারিত জানতে চাই।");
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-lg transition-transform duration-300 hover:scale-110"
      aria-label="Contact on WhatsApp"
    >
      <FaWhatsapp className="w-8 h-8" />
    </a>
  );
}