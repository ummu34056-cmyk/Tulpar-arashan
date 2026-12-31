import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../data/siteData';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp аркылуу түз байланышуу: +996 700 042 870"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center gap-2.5 h-12 w-12 sm:w-auto sm:px-5 rounded-full bg-[#C9A24A] text-[#090908] shadow-[0_8px_28px_rgba(0,0,0,0.55)] hover:bg-[#DFC073] hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 border border-[#DFC073]/60"
    >
      <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={1.9} />
      <span className="hidden sm:inline text-[13px] font-semibold tracking-[0.03em] whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
