import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Instagram,
  Maximize2,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem, GalleryItemType, SITE_CONFIG } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

type GalleryFilter = 'all' | GalleryItemType;

const GALLERY_TABS: { value: GalleryFilter; label: string }[] = [
  { value: 'all', label: 'Баары' },
  { value: 'photo', label: 'Сүрөттөр' },
  { value: 'video', label: 'Видеолор' },
];

export function Gallery() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const { ref, isVisible } = useReveal(0.1);

  const items = useMemo(() => {
    if (filter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.type === filter);
  }, [filter]);

  const activeItem: GalleryItem | null =
    activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
        setZoomed(false);
      } else if (e.key === 'ArrowRight') {
        setZoomed(false);
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (e.key === 'ArrowLeft') {
        setZoomed(false);
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length]);

  const openLightbox = (idx: number) => {
    setZoomed(false);
    setActiveIndex(idx);
  };

  const goPrev = () => {
    setZoomed(false);
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  };

  const goNext = () => {
    setZoomed(false);
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  };

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#090908] scroll-mt-16"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[#C9A24A]/15">
          <div className="max-w-xl">
            <p className="text-[13px] tracking-[0.16em] text-[#C9A24A] mb-3">
              Сүрөт жана видео
            </p>
            <h2
              className="font-display font-semibold text-[#F8F5EE] leading-[1.08]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
            >
              Галерея
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#B9B1A1] leading-relaxed">
              Сүрөттөрдү басып чоңойтуп көрүңүз. Чарбанын жаңы видеолору Instagram
              баракчабызда үзгүлтүксүз жарыяланат.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-[#14120F] border border-[#C9A24A]/20 self-start md:self-auto"
            role="tablist"
            aria-label="Галереяны иргөө"
          >
            {GALLERY_TABS.map((tab) => {
              const active = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveIndex(null);
                    setFilter(tab.value);
                  }}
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

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {items.map((item, idx) => {
            const isWide = item.span === 'wide' && filter === 'all';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => openLightbox(idx)}
                className={`group relative block text-left overflow-hidden bg-[#100F0D] border border-[#C9A24A]/15 hover:border-[#C9A24A]/50 transition-colors duration-300 ${
                  isWide ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-[4/3] sm:aspect-[4/3]'
                }`}
                aria-label={`${item.title} — ${item.type === 'video' ? 'видеону көрүү' : 'сүрөттү чоңойтуу'}`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#090908]/90 via-[#090908]/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                  aria-hidden="true"
                />

                {/* Video center play affordance */}
                {item.type === 'video' && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#090908]/75 border border-[#C9A24A]/80 text-[#DFC073] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-6 h-6 ml-0.5 fill-current" strokeWidth={1.5} />
                    </span>
                  </span>
                )}

                {/* Quiet caption overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                  <div>
                    <span className="block text-[11px] tracking-[0.12em] text-[#C9A24A] mb-1 tabular-nums">
                      {item.type === 'video'
                        ? `Видео${item.duration ? ` · ${item.duration}` : ''}`
                        : 'Сүрөт'}
                    </span>
                    <span className="block font-display text-xl sm:text-2xl font-medium text-[#F8F5EE] leading-snug">
                      {item.title}
                    </span>
                  </div>
                  {item.type === 'photo' && (
                    <span className="shrink-0 w-9 h-9 inline-flex items-center justify-center border border-[#C9A24A]/35 text-[#DFC073] bg-[#090908]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Maximize2 className="w-4 h-4" strokeWidth={1.6} />
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-[80] bg-[#050504]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-tulpar-fade-in"
          onClick={() => {
            setActiveIndex(null);
            setZoomed(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between gap-4 max-w-7xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-xs sm:text-sm text-[#B9B1A1] tabular-nums">
              {activeIndex + 1} / {items.length}
            </span>

            <div className="flex items-center gap-2">
              {activeItem.type === 'photo' && (
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex items-center justify-center w-10 h-10 bg-[#14120F] border border-[#C9A24A]/30 text-[#F8F5EE] hover:border-[#C9A24A] hover:text-[#DFC073] transition-colors"
                  aria-label={zoomed ? 'Кичирейтүү' : 'Чоңойтуу'}
                >
                  {zoomed ? (
                    <ZoomOut className="w-4 h-4" strokeWidth={1.7} />
                  ) : (
                    <ZoomIn className="w-4 h-4" strokeWidth={1.7} />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setActiveIndex(null);
                  setZoomed(false);
                }}
                className="inline-flex items-center justify-center w-10 h-10 bg-[#14120F] border border-[#C9A24A]/30 text-[#F8F5EE] hover:border-[#C9A24A] hover:text-[#DFC073] transition-colors"
                aria-label="Галереяны жабуу"
              >
                <X className="w-5 h-5" strokeWidth={1.7} />
              </button>
            </div>
          </div>

          {/* Main media area */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                className="hidden sm:inline-flex items-center justify-center w-11 h-11 absolute left-0 z-10 bg-[#090908]/75 border border-[#C9A24A]/35 text-[#F8F5EE] hover:border-[#C9A24A] hover:text-[#DFC073] transition-colors"
                aria-label="Мурунку сүрөт"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.7} />
              </button>
            )}

            {activeItem.type === 'video' ? (
              activeItem.videoUrl ? (
                activeItem.videoUrl.endsWith('.mp4') ? (
                  <video
                    src={activeItem.videoUrl}
                    poster={activeItem.image}
                    controls
                    autoPlay
                    className="max-h-[72svh] max-w-full border border-[#C9A24A]/25 bg-black"
                  />
                ) : (
                  <div className="w-full max-w-4xl aspect-video border border-[#C9A24A]/25 bg-black">
                    <iframe
                      src={activeItem.videoUrl}
                      title={activeItem.title}
                      className="w-full h-full"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )
              ) : (
                <div className="relative w-full max-w-4xl aspect-video overflow-hidden border border-[#C9A24A]/30 bg-[#100F0D]">
                  <img
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#090908]/55">
                    <p className="font-display text-2xl sm:text-3xl text-[#F8F5EE] font-semibold">
                      {activeItem.title}
                    </p>
                    <p className="mt-3 text-sm sm:text-base text-[#B9B1A1] max-w-md">
                      Толук видеолорду жана күнүмдүк стористерди биздин расмий Instagram
                      баракчабыздан көрө аласыз.
                    </p>
                    <a
                      href={SITE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold bg-[#C9A24A] text-[#090908] hover:bg-[#DFC073] transition-colors"
                    >
                      <Instagram className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                      <span>{SITE_CONFIG.instagramHandle}</span>
                    </a>
                  </div>
                </div>
              )
            ) : (
              <div className="overflow-auto max-h-[75svh] max-w-full flex items-center justify-center">
                <img
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  referrerPolicy="no-referrer"
                  onClick={() => setZoomed((z) => !z)}
                  className={`max-h-[72svh] w-auto object-contain border border-[#C9A24A]/20 transition-transform duration-300 cursor-zoom-in ${
                    zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                  }`}
                />
              </div>
            )}

            {items.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                className="hidden sm:inline-flex items-center justify-center w-11 h-11 absolute right-0 z-10 bg-[#090908]/75 border border-[#C9A24A]/35 text-[#F8F5EE] hover:border-[#C9A24A] hover:text-[#DFC073] transition-colors"
                aria-label="Кийинки сүрөт"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.7} />
              </button>
            )}
          </div>

          {/* Caption & mobile prev/next */}
          <div
            className="max-w-4xl w-full mx-auto text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-2xl text-[#F8F5EE] font-medium">
              {activeItem.title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#B9B1A1]">
              {activeItem.caption}
            </p>
            {items.length > 1 && (
              <div className="mt-4 flex sm:hidden items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#C9A24A]/35 text-[#F8F5EE]"
                  aria-label="Мурунку"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#C9A24A]/35 text-[#F8F5EE]"
                  aria-label="Кийинки"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
