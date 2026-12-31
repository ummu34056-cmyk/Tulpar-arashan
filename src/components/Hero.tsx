import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import { KyrgyzCornerMark } from './KyrgyzOrnaments';

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-[#090908]"
    >
      {/* Full-bleed Hero Horse Photograph */}
      <div className="absolute inset-0">
        <img
          src={SITE_CONFIG.heroImage}
          alt={SITE_CONFIG.heroImageAlt}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center sm:object-[center_35%] animate-tulpar-hero-img"
        />
        {/* Measured luxury dark scrims for crisp legibility while keeping horse majestic */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#090908] via-[#090908]/45 to-[#090908]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#090908]/85 via-[#090908]/25 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Subtle Kyrgyz corner brackets */}
      <KyrgyzCornerMark className="hidden lg:block absolute top-24 left-10 z-10" />
      <KyrgyzCornerMark flip className="hidden lg:block absolute bottom-10 right-10 z-10" />

      {/* Main Hero Copy */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-16 sm:pb-20 lg:pb-24">
        <div className="max-w-2xl">
          <p className="text-[13px] sm:text-sm tracking-[0.18em] text-[#DFC073] mb-4 animate-tulpar-fade-up">
            Бишкек · Арашан
          </p>

          <h1
            className="font-display font-semibold tracking-[0.04em] text-[#F8F5EE] leading-[1.03] animate-tulpar-fade-up"
            style={{
              fontSize: 'clamp(2.5rem, 5.5vw, 4.75rem)',
              animationDelay: '100ms',
            }}
          >
            «ТУЛПАР АРАШАН»
          </h1>

          <p
            className="mt-4 font-display text-2xl sm:text-3xl lg:text-[2.15rem] text-[#F8F5EE]/95 leading-snug animate-tulpar-fade-up"
            style={{ animationDelay: '180ms' }}
          >
            Кыргызстандын алдыңкы аттары!
          </p>

          <p
            className="mt-3 text-base sm:text-lg text-[#B9B1A1] leading-relaxed max-w-xl animate-tulpar-fade-up"
            style={{ animationDelay: '260ms' }}
          >
            Польшадан келген таза кандуу жылкылар.
          </p>

          <div
            className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4 animate-tulpar-fade-up"
            style={{ animationDelay: '340ms' }}
          >
            <a
              href="#catalog"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-[0.04em] bg-[#C9A24A] text-[#090908] hover:bg-[#DFC073] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Жылкыларды көрүү</span>
              <ArrowDown className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium tracking-[0.04em] border border-[#F8F5EE]/35 text-[#F8F5EE] hover:border-[#C9A24A] hover:text-[#DFC073] bg-[#090908]/35 backdrop-blur-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>Биз менен байланышуу</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </div>

      {/* Hairline bottom divider */}
      <div className="relative z-10 w-full ornament-hairline" aria-hidden="true" />
    </section>
  );
}
