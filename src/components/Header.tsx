import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppLink, SITE_CONFIG } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Каталог', href: '#catalog' },
  { label: 'Биз жөнүндө', href: '#about' },
  { label: 'Галерея', href: '#gallery' },
  { label: 'Байланыш', href: '#contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#090908]/95 backdrop-blur-md border-b border-[#C9A24A]/20'
          : 'bg-gradient-to-b from-[#090908]/85 via-[#090908]/40 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="font-display text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#F8F5EE] hover:text-[#DFC073] transition-colors whitespace-nowrap shrink-0"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-[0.06em] text-[#B9B1A1]"
          aria-label="Негизги меню"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#F8F5EE] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#C9A24A] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] bg-[#C9A24A] text-[#090908] hover:bg-[#DFC073] transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F8F5EE] hover:text-[#C9A24A] transition-colors"
            aria-label={menuOpen ? 'Менюну жабуу' : 'Менюну ачуу'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-6 h-6" strokeWidth={1.6} /> : <Menu className="w-6 h-6" strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#090908] border-t border-[#C9A24A]/15 px-5 pt-4 pb-8 animate-tulpar-fade-in">
          <nav className="flex flex-col divide-y divide-[#C9A24A]/10" aria-label="Мобилдик меню">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-4 text-base font-medium tracking-wide text-[#F8F5EE] hover:text-[#C9A24A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-6 w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold bg-[#C9A24A] text-[#090908] hover:bg-[#DFC073] transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            <span>WhatsApp аркылуу жазуу</span>
          </a>
        </div>
      )}
    </header>
  );
}
