import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Instagram, MapPin, MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppLink, SITE_CONFIG } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';
import { KyrgyzDivider } from './KyrgyzOrnaments';

export function ContactFooter() {
  const { ref, isVisible } = useReveal(0.1);
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Жылкы сатып алуу');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Сураныч, атыңызды жазыңыз.');
      return;
    }
    setError('');
    const messageLines = [
      `Саламатсызбы! Менин атым ${trimmedName}.`,
      `Тема: ${topic}.`,
      note.trim() ? `Суроом: ${note.trim()}` : 'Маалымат жана баасы тууралуу сүйлөшөйүн дедим эле.',
    ];
    const url = buildWhatsAppLink(messageLines.join('\n'));
    setPreparedUrl(url);
    setSent(true);

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <>
      <section
        id="contact"
        className="relative py-20 sm:py-28 lg:py-32 bg-[#0D0C0A] border-t border-[#C9A24A]/15 scroll-mt-16"
      >
        <div
          ref={ref}
          className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 reveal-section ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Direct Contacts */}
            <div className="lg:col-span-6">
              <p className="text-[13px] tracking-[0.16em] text-[#C9A24A] mb-3">
                Байланыш
              </p>
              <h2
                className="font-display font-semibold text-[#F8F5EE] leading-[1.08]"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
              >
                Биз менен түз байланышыңыз
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#B9B1A1] leading-relaxed max-w-lg">
                Жылкылардын баасы, чарбага келип көрүү же той-топурга буюртма берүү
                боюнча күн сайын жооп беребиз.
              </p>

              <div className="mt-10 divide-y divide-[#C9A24A]/15 border-t border-b border-[#C9A24A]/15">
                {/* WhatsApp */}
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-6 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-11 h-11 inline-flex items-center justify-center bg-[#14120F] border border-[#C9A24A]/30 text-[#C9A24A] group-hover:bg-[#C9A24A] group-hover:text-[#090908] transition-colors shrink-0">
                      <MessageCircle className="w-5 h-5" strokeWidth={1.7} />
                    </span>
                    <div>
                      <span className="block text-xs text-[#827B6F] mb-0.5">WhatsApp</span>
                      <span className="font-display text-2xl sm:text-[1.7rem] font-medium text-[#F8F5EE] group-hover:text-[#DFC073] transition-colors tabular-nums">
                        {SITE_CONFIG.whatsappDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#C9A24A] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                {/* Instagram */}
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-6 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-11 h-11 inline-flex items-center justify-center bg-[#14120F] border border-[#C9A24A]/30 text-[#C9A24A] group-hover:bg-[#C9A24A] group-hover:text-[#090908] transition-colors shrink-0">
                      <Instagram className="w-5 h-5" strokeWidth={1.7} />
                    </span>
                    <div>
                      <span className="block text-xs text-[#827B6F] mb-0.5">Instagram</span>
                      <span className="font-sans text-base sm:text-lg font-medium text-[#F8F5EE] group-hover:text-[#DFC073] transition-colors break-all sm:break-normal">
                        {SITE_CONFIG.instagramHandle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#C9A24A] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                {/* Location */}
                <div className="py-6 flex items-center gap-4">
                  <span className="w-11 h-11 inline-flex items-center justify-center bg-[#14120F] border border-[#C9A24A]/30 text-[#C9A24A] shrink-0">
                    <MapPin className="w-5 h-5" strokeWidth={1.7} />
                  </span>
                  <div>
                    <span className="block text-xs text-[#827B6F] mb-0.5">Дарегибиз</span>
                    <span className="font-sans text-base text-[#F8F5EE]">
                      {SITE_CONFIG.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Direct WhatsApp Inquiry Form */}
            <div className="lg:col-span-6 bg-[#12100D] border border-[#C9A24A]/20 p-6 sm:p-10">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8F5EE]">
                WhatsApp аркылуу кайрылуу
              </h3>
              <p className="mt-2 text-sm text-[#B9B1A1]">
                Төмөнкү маалыматты толтуруп жөнөтсөңүз, билдирүүңүз дароо WhatsApp
                чатында ачылат.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs text-[#B9B1A1] mb-2 tracking-wide"
                  >
                    Атыңыз
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                      if (sent) setSent(false);
                    }}
                    placeholder="Мисалы: Азамат"
                    className="w-full px-4 py-3 text-sm bg-[#090908] text-[#F8F5EE] placeholder-[#827B6F] border border-[#C9A24A]/25 focus:border-[#C9A24A] focus:outline-none transition-colors"
                  />
                  {error && (
                    <p className="mt-2 text-xs text-[#E39A64]" role="alert">
                      {error}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs text-[#B9B1A1] mb-2 tracking-wide"
                  >
                    Кызыккан кызмат
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => {
                      setTopic(e.target.value);
                      if (sent) setSent(false);
                    }}
                    className="w-full px-4 py-3 text-sm bg-[#090908] text-[#F8F5EE] border border-[#C9A24A]/25 focus:border-[#C9A24A] focus:outline-none transition-colors"
                  >
                    <option value="Жылкы сатып алуу">Жылкы сатып алуу</option>
                    <option value="Той-топурга жылкы сунуштоо">
                      Той-топурга жылкы сунуштоо
                    </option>
                    <option value="Баасын сурап билүү">Баасын сурап билүү</option>
                    <option value="Чарбага келип көрүү">Чарбага келип көрүү</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-note"
                    className="block text-xs text-[#B9B1A1] mb-2 tracking-wide"
                  >
                    Кошумча билдирүү (милдеттүү эмес)
                  </label>
                  <textarea
                    id="contact-note"
                    rows={3}
                    value={note}
                    onChange={(e) => {
                      setNote(e.target.value);
                      if (sent) setSent(false);
                    }}
                    placeholder="Кайсы жылкы же кандай дата кызыктырат?"
                    className="w-full px-4 py-3 text-sm bg-[#090908] text-[#F8F5EE] placeholder-[#827B6F] border border-[#C9A24A]/25 focus:border-[#C9A24A] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold tracking-[0.03em] bg-[#C9A24A] text-[#090908] hover:bg-[#DFC073] transition-colors"
                >
                  <Send className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                  <span>WhatsApp чатында жөнөтүү</span>
                </button>

                {sent && preparedUrl && (
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#DFC073]" role="status">
                    <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                    <span>Билдирүү даярдалды.</span>
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[#F8F5EE] transition-colors"
                    >
                      WhatsApp чатын ачуу
                    </a>
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Luxury Footer */}
      <footer className="bg-[#090908] pt-12 pb-10 border-t border-[#C9A24A]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <KyrgyzDivider className="mb-10" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <a
                href="#top"
                className="font-display text-2xl font-semibold tracking-[0.14em] text-[#F8F5EE] hover:text-[#DFC073] transition-colors"
              >
                {SITE_CONFIG.brandFullTitle}
              </a>
              <p className="mt-1.5 text-xs text-[#827B6F]">
                Польшадан келген таза кандуу жылкылар · Бишкек
              </p>
            </div>

            <nav
              className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[13px] text-[#B9B1A1]"
              aria-label="Төмөнкү меню"
            >
              <a href="#catalog" className="hover:text-[#DFC073] transition-colors whitespace-nowrap">
                Каталог
              </a>
              <a href="#about" className="hover:text-[#DFC073] transition-colors whitespace-nowrap">
                Биз жөнүндө
              </a>
              <a href="#gallery" className="hover:text-[#DFC073] transition-colors whitespace-nowrap">
                Галерея
              </a>
              <a href="#contact" className="hover:text-[#DFC073] transition-colors whitespace-nowrap">
                Байланыш
              </a>
            </nav>

            <p className="text-xs text-[#827B6F] tabular-nums">
              © {new Date().getFullYear()} «Тулпар Арашан». Бардык укуктар корголгон.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
