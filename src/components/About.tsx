import { ArrowUpRight } from 'lucide-react';
import { ADVANTAGES, buildWhatsAppLink, SITE_CONFIG } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';
import { KyrgyzCornerMark, KyrgyzOrnamentBand } from './KyrgyzOrnaments';
import { SafeImage } from './SafeImage';

export function About() {
  const { ref, isVisible } = useReveal(0.1);

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#0D0C0A] scroll-mt-16"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left column: Alpine heritage photography */}
          <div className="lg:col-span-6 relative flex flex-col justify-between">
            <div className="relative h-full min-h-[320px] sm:min-h-[420px]">
              <KyrgyzCornerMark className="hidden sm:block absolute -top-3 -left-3 z-10" />
              <KyrgyzCornerMark flip className="hidden sm:block absolute -bottom-3 -right-3 z-10" />
              <SafeImage
                src={SITE_CONFIG.aboutImage}
                alt={SITE_CONFIG.aboutImageAlt}
                containerClassName="w-full h-full aspect-[16/10] lg:aspect-auto border border-[#C9A24A]/20"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right column: Editorial narrative & numbered advantages */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[13px] tracking-[0.16em] text-[#C9A24A] mb-3">
              Биз жөнүндө
            </p>
            <h2
              className="font-display font-semibold text-[#F8F5EE] leading-[1.1]"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)' }}
            >
              Салттуу барк жана европалык сапат
            </h2>
            <p className="mt-5 text-base sm:text-[17px] text-[#F8F5EE]/90 leading-relaxed max-w-xl">
              «Тулпар Арашан» — сапаттуу, таза кандуу жана келбеттүү жылкыларды
              сунуштаган жылкы чарбасы.
            </p>

            {/* Clean numbered advantages list */}
            <div className="mt-9 divide-y divide-[#C9A24A]/15 border-t border-b border-[#C9A24A]/15">
              {ADVANTAGES.map((item) => (
                <div
                  key={item.index}
                  className="py-5 grid grid-cols-[40px_1fr] gap-4 items-start"
                >
                  <span className="font-display text-2xl font-medium text-[#C9A24A] leading-none pt-0.5 tabular-nums">
                    {item.index}.
                  </span>
                  <div>
                    <h3 className="font-sans text-[15px] sm:text-base font-semibold text-[#F8F5EE]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#B9B1A1] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href={buildWhatsAppLink(
                  'Саламатсызбы! Чарбаңызга келип жылкыларды жеринен көрүү тууралуу сүйлөшөлү.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#DFC073] hover:text-[#F8F5EE] border-b border-[#C9A24A]/50 hover:border-[#F8F5EE] pb-1 transition-colors"
              >
                <span>Чарбаны жеринен көрүүгө жазылуу</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.6} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <KyrgyzOrnamentBand className="mt-20 sm:mt-24" />
    </section>
  );
}
