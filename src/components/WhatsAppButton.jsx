import { MessageCircle } from 'lucide-react';
import { business } from '../data/content';

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hi Alpy Shikara, I'd like to book a private shikara ride."
  );
  return (
    <a
      href={`https://wa.me/${business.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Alpy Shikara on WhatsApp"
      className="group fixed bottom-6 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft sm:bottom-8 sm:right-8"
    >
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-60 animate-ripple" />
      <MessageCircle size={26} strokeWidth={2} className="relative z-10" />
    </a>
  );
}
