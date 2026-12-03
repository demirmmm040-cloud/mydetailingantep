import {ChevronLeft, ChevronRight, ExternalLink, Star} from 'lucide-react';
import {useRef} from 'react';
import {BRAND_INFO, CUSTOMER_REVIEWS} from '../data/brandData';

export function ReviewsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const distance = Math.min(container.clientWidth * 0.85, 420);
    container.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="yorumlar"
      className="bg-[#F6F7F8] py-20 text-[#0D0E10] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with Google Rating Summary */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#E2E5EA] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D91E2A] uppercase">
              Müşteri Yorumları
            </p>
            <h2 className="font-display mt-3 text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.12] font-bold tracking-tight text-[#0A0B0D] [text-wrap:balance]">
              Müşterilerimiz Ne Diyor?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5 text-[#D91E2A]" aria-hidden="true">
                  {Array.from({length: 5}).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#D91E2A]" />
                  ))}
                </div>
                <span className="font-display text-xl font-bold text-[#0A0B0D] tabular-nums">
                  {BRAND_INFO.googleRating}/5
                </span>
              </div>
              <p className="mt-1 text-xs text-[#5A616B] tabular-nums">
                {BRAND_INFO.googleReviewCount} Google değerlendirmesi üzerinden seçilen örnek yorumlar
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard('prev')}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#D4D7DD] bg-white text-[#0A0B0D] transition-colors hover:border-[#0A0B0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91E2A]"
                aria-label="Önceki yorumlar"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard('next')}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#D4D7DD] bg-white text-[#0A0B0D] transition-colors hover:border-[#0A0B0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91E2A]"
                aria-label="Sonraki yorumlar"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scrollable Review Carousel */}
        <div
          ref={scrollContainerRef}
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex w-[86%] shrink-0 snap-start flex-col justify-between rounded-sm border border-[#D4D7DD] bg-[#F8F9FA] p-6 transition-colors duration-200 hover:border-[#0A0B0D]/40 sm:w-[380px] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1 text-[#D91E2A]"
                    aria-label={`${review.rating} üzerinden 5 yıldız`}
                  >
                    {Array.from({length: review.rating}).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-[#D91E2A]" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#5A616B] tabular-nums">
                    {review.rating}/5
                  </span>
                </div>

                <blockquote className="mt-5 text-base leading-relaxed text-[#14161A]">
                  &ldquo;{review.comment}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 border-t border-[#E2E5EA] pt-4">
                <p className="font-display text-sm font-bold text-[#0A0B0D]">
                  {review.author}
                </p>
                <p className="mt-0.5 text-xs text-[#68707A]">
                  {review.sourceLabel}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Link to Full Google Business Profile Reviews */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#E2E5EA] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#5A616B]">
            Buradaki yorumlar Google İşletme Profilinden seçilmiş örneklerdir;
            tüm değerlendirmeleri Google üzerinden inceleyebilirsiniz.
          </p>

          <a
            href={BRAND_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#0A0B0D] px-5 py-2.5 text-xs font-semibold text-[#0A0B0D] transition-colors duration-150 hover:bg-[#0A0B0D] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91E2A]"
          >
            <span>Google Yorumlarını Görüntüle</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
