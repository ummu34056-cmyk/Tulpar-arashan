import { useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { buildWhatsAppLink, Horse } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface HorseModalProps {
  horse: Horse;
  onClose: () => void;
}

export function HorseModal({ horse, onClose }: HorseModalProps) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const whatsappUrl = buildWhatsAppLink(
    `Саламатсызбы! «Тулпар Арашан» сайтынан «${horse.name}» (${horse.color}, ${horse.age}) аттуу жылкы боюнча баасын жана көрүү убактысын тактайын дедим эле.`
  );

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#050504]/90 backdrop-blur-sm animate-tulpar-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="horse-modal-title"
    >
      <div
        className="relative w-full max-w-5xl max-h-[92svh] overflow-y-auto bg-[#100F0D] border border-[#C9A24A]/30 grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 bg-[#090908]/80 text-[#F8F5EE] border border-[#C9A24A]/30 hover:border-[#C9A24A] hover:text-[#DFC073] transition-colors"
          aria-label="Терезени жабуу"
        >
          <X className="w-5 h-5" strokeWidth={1.6} />
        </button>

        {/* Left: High-resolution horse photo */}
        <div className="lg:col-span-7 bg-[#090908]">
          <SafeImage
            src={horse.image}
            alt={horse.imageAlt}
            loading="eager"
            containerClassName="aspect-[4/3] lg:aspect-auto lg:h-full w-full min-h-[260px]"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Right: Horse specifications & WhatsApp CTA */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs tracking-[0.16em] text-[#C9A24A]">
              {horse.origin} · {horse.breed}
            </p>
            <h3
              id="horse-modal-title"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F8F5EE] leading-tight"
            >
              {horse.name}
            </h3>

            <p className="mt-4 text-sm sm:text-[15px] text-[#B9B1A1] leading-relaxed">
              {horse.fullDescription}
            </p>

            {/* Specification list */}
            <dl className="mt-7 divide-y divide-[#C9A24A]/15 border-t border-b border-[#C9A24A]/15 text-sm">
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#827B6F]">Түсү</dt>
                <dd className="text-[#F8F5EE] font-medium">{horse.color}</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#827B6F]">Жашы</dt>
                <dd className="text-[#F8F5EE] font-medium tabular-nums">{horse.age}</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#827B6F]">Бою</dt>
                <dd className="text-[#F8F5EE] font-medium tabular-nums">{horse.height}</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#827B6F]">Багыты</dt>
                <dd className="text-[#F8F5EE] font-medium">{horse.purposeLabel}</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#827B6F]">Баасы</dt>
                <dd className="text-[#DFC073] font-medium">WhatsApp аркылуу сурап билүү</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold bg-[#C9A24A] text-[#090908] hover:bg-[#DFC073] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} />
              <span>Баасын сурап билүү (WhatsApp)</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 text-xs tracking-wide text-[#B9B1A1] hover:text-[#F8F5EE] transition-colors"
            >
              Каталогго кайтуу
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
