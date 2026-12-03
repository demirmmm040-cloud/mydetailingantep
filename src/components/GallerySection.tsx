import {ArrowUpRight, Play, X} from 'lucide-react';
import {motion} from 'motion/react';
import {useMemo, useState} from 'react';
import {GALLERY_SLOTS, type GallerySlotItem} from '../data/brandData';
import {MediaSlot} from './MediaSlot';

interface GallerySectionProps {
  onSelectServiceQuote: (serviceTitle: string) => void;
}

const CATEGORIES = [
  'Tümü',
  'PPF Kaplama',
  'Pasta Cila',
  'Cam Filmi',
] as const;

type FilterCategory = (typeof CATEGORIES)[number];

export function GallerySection({onSelectServiceQuote}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('Tümü');
  const [lightboxItem, setLightboxItem] = useState<GallerySlotItem | null>(null);

  const filteredSlots = useMemo(() => {
    if (activeCategory === 'Tümü') {
      return GALLERY_SLOTS;
    }
    return GALLERY_SLOTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="uygulamalarimiz"
      className="bg-[#ECEEF1] py-20 text-[#0D0E10] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Filter Bar */}
        <motion.div
          initial={{opacity: 0, y: 14}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col justify-between gap-8 border-b border-[#CFD4DC] pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D91E2A] uppercase">
              Uygulamalarımız · Stüdyodan Kareler
            </p>
            <h2 className="font-display mt-3 text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.12] font-bold tracking-tight text-[#0A0B0D] [text-wrap:balance]">
              İşçiliğimiz Konuşsun.
            </h2>
            <p className="mt-3 text-base text-[#4B525C]">
              Detaylardaki farkı keşfedin. Stüdyomuzdaki gerçek uygulama
              süreçlerinden videoları izleyin.
            </p>
          </div>

          {/* Functional Segmented Filter Buttons */}
          <div
            role="tablist"
            aria-label="Uygulama video kategorileri"
            className="flex flex-wrap items-center gap-1.5 rounded-sm border border-[#CFD4DC] bg-white p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91E2A] ${
                    isActive
                      ? 'bg-[#0A0B0D] text-white'
                      : 'text-[#4B525C] hover:bg-[#F3F4F6] hover:text-[#0A0B0D]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 4-Column Reels / Video Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredSlots.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#CFD4DC] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#0A0B0D]/50"
            >
              <div className={`relative w-full overflow-hidden ${item.layoutClass}`}>
                <MediaSlot
                  slot={item.mediaSlot}
                  variant="dark"
                  interactive
                  onClick={() => setLightboxItem(item)}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-sm border border-white/25 bg-black/75 text-white transition-transform duration-150 group-hover:scale-105 group-hover:border-[#D91E2A] group-hover:bg-[#D91E2A]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-[#E5E7EB] px-5 py-3.5">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#D91E2A]">
                    {item.category}
                  </p>
                  <h3 className="font-display truncate text-sm font-bold text-[#0A0B0D]">
                    {item.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="cursor-pointer text-xs font-semibold text-[#4B525C] transition-colors hover:text-[#D91E2A] whitespace-nowrap shrink-0"
                >
                  İzle
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-sm border border-white/15 bg-[#111316] text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="text-xs font-semibold text-[#D91E2A]">
                  {lightboxItem.category}
                </p>
                <h3
                  id="lightbox-title"
                  className="font-display text-lg font-bold text-white"
                >
                  {lightboxItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-white/15 text-white transition-colors hover:border-white/35 hover:bg-white/5"
                aria-label="Önizlemeyi kapat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex max-h-[72vh] w-full items-center justify-center bg-[#0A0B0D]">
              {lightboxItem.mediaSlot.mediaUrl ? (
                <video
                  src={lightboxItem.mediaSlot.mediaUrl}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[72vh] w-auto max-w-full"
                />
              ) : (
                <div className="aspect-[16/9] w-full">
                  <MediaSlot slot={lightboxItem.mediaSlot} variant="dark" />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-4">
              <p className="text-xs text-[#9AA1A8]">
                {lightboxItem.mediaSlot.note}
              </p>

              <button
                type="button"
                onClick={() => {
                  const mappedService =
                    lightboxItem.category === 'Pasta Cila'
                      ? 'Pasta Cila (Boya Koruma)'
                      : lightboxItem.category;
                  setLightboxItem(null);
                  onSelectServiceQuote(mappedService);
                }}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-sm bg-[#D91E2A] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B81620] whitespace-nowrap shrink-0"
              >
                <span>Bu Uygulama İçin Teklif Al</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
