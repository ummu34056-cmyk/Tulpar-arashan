import { useMemo, useState } from 'react';
import { ArrowUpRight, Maximize2, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, Horse, HORSES } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';
import { KyrgyzDivider } from './KyrgyzOrnaments';
import { SafeImage } from './SafeImage';
import { HorseModal } from './HorseModal';

type FilterValue = 'all' | 'сатуу' | 'той-топурга';

const FILTER_TABS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'Баары' },
  { value: 'сатуу', label: 'Сатуу' },
  { value: 'той-топурга', label: 'Той-топурга' },
];

export function Catalog() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [selectedHorse, setSelectedHorse] = useState<Horse | null>(null);
  const { ref, isVisible } = useReveal(0.1);

  const filteredHorses = useMemo(() => {
    if (filter === 'all') return HORSES;
    return HORSES.filter(
      (horse) => horse.purpose === filter || horse.purpose === 'экөө тең'
    );
  }, [filter]);

  return (
    <section
      id="catalog"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#090908] scroll-mt-16"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[#C9A24A]/15">
          <div className="max-w-xl">
            <p className="text-[13px] tracking-[0.16em] text-[#C9A24A] mb-3">
              Таза кандуу тандоо
            </p>
            <h2
              className="font-display font-semibold text-[#F8F5EE] tracking-[0.02em] leading-[1.08]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
            >
              Жылкылар каталогу
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#B9B1A1] leading-relaxed">
              Ар бир тулпардын мүнөзү, түсү жана курагы менен таанышыңыз. Баасын
              тактоо жана жеринен көрүү үчүн WhatsApp аркылуу түз байланышыңыз.
            </p>
          </div>

          {/* Interactive filter tabs */}
          <div
            className="inline-flex items-center gap-1 p-1 bg-[#14120F] border border-[#C9A24A]/20 self-start md:self-auto"
            role="tablist"
            aria-label="Жылкыларды иргөө"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.value)}
                  className={`px-4 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#C9A24A] text-[#090908]'
                      : 'text-[#B9B1A1] hover:text-[#F8F5EE]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horse Cards Grid — Large 2-column showcase so photos dominate */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-10 gap-y-12 lg:gap-y-14">
          {filteredHorses.map((horse) => {
            const inquiryMessage = `Саламатсызбы! «Тулпар Арашан» сайтынан «${horse.name}» (${horse.color}, ${horse.age}) аттуу жылкы тууралуу баасын жана кошумча маалымат сурайын дедим эле.`;
            const whatsappUrl = buildWhatsAppLink(inquiryMessage);

            return (
              <article
                key={horse.id}
                className="group flex flex-col bg-[#100F0D] border border-[#C9A24A]/15 hover:border-[#C9A24A]/45 transition-colors duration-300"
              >
                {/* Large Horse Photo */}
                <button
                  type="button"
                  onClick={() => setSelectedHorse(horse)}
                  className="relative block w-full text-left overflow-hidden focus-visible:outline-offset-[-3px]"
                  aria-label={`${horse.name} — сүрөтүн чоңойтуп жана толук маалымат көрүү`}
                >
                  <SafeImage
                    src={horse.image}
                    alt={horse.imageAlt}
                    containerClassName="aspect-[4/3] w-full"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#090908]/65 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#090908]/75 text-[#F8F5EE] border border-[#C9A24A]/35 backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5 text-[#C9A24A]" strokeWidth={1.6} />
                    <span>Толук көрүү</span>
                  </span>
                </button>

                {/* Card Body */}
                <div className="flex flex-col flex-1 p-6 sm:p-8">
                  {/* Quiet unboxed metadata (zero pills) */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#C9A24A]">
                    <span>{horse.color}</span>
                    <span className="text-[#827B6F]" aria-hidden="true">
                      ·
                    </span>
                    <span className="tabular-nums">{horse.age}</span>
                    <span className="text-[#827B6F]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#B9B1A1]">{horse.purposeLabel}</span>
                  </div>

                  {/* Horse Name */}
                  <h3 className="mt-2.5 font-display text-3xl sm:text-[2.1rem] font-semibold text-[#F8F5EE] leading-tight">
                    <button
                      type="button"
                      onClick={() => setSelectedHorse(horse)}
                      className="text-left hover:text-[#DFC073] transition-colors"
                    >
                      {horse.name}
                    </button>
                  </h3>

                  {/* Short description */}
                  <p className="mt-3 text-sm sm:text-[15px] text-[#B9B1A1] leading-relaxed flex-1">
                    {horse.shortDescription}
                  </p>

                  {/* Hairline divider + Price Inquiry & WhatsApp actions */}
                  <div className="mt-7 pt-5 border-t border-[#C9A24A]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="block text-xs text-[#827B6F] mb-0.5">Баасы</span>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#DFC073] hover:text-[#F8F5EE] transition-colors whitespace-nowrap"
                      >
                        <span>Сурап билүү</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} />
                      </a>
                    </div>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[13px] font-semibold tracking-[0.03em] bg-[#C9A24A] text-[#090908] hover:bg-[#DFC073] transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                      <span>WhatsApp аркылуу байланышуу</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <KyrgyzDivider className="mt-20 sm:mt-24" />
      </div>

      {/* Full Horse Profile Modal */}
      {selectedHorse && (
        <HorseModal horse={selectedHorse} onClose={() => setSelectedHorse(null)} />
      )}
    </section>
  );
}
