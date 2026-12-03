import {MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl} from '../data/brandData';

export function MobileWhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp üzerinden teklif al"
      className="fixed right-4 bottom-4 z-40 inline-flex h-11 items-center gap-2 rounded-sm bg-[#D91E2A] px-4 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-[#B81620] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:hidden"
    >
      <MessageCircle className="h-4 w-4" />
      <span>WhatsApp</span>
    </a>
  );
}
