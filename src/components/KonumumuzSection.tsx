import {Clock, MapPin, Navigation, Phone} from 'lucide-react';
import {motion} from 'motion/react';
import {BRAND_INFO, LOCATION_VIDEO_SLOT} from '../data/brandData';

const ROUTE_STEPS = [
  {
    index: '01',
    title: 'Abdulkadir Aksu Bulvarı',
    detail: 'Pancarlı Mahallesi ana bulvar aksı üzerinden doğrudan erişim.',
  },
  {
    index: '02',
    title: 'Metro Market Karşısı',
    detail: 'Metro Market hizasından karşı şeride geçerek stüdyo girişine ulaşabilirsiniz.',
  },
  {
    index: '03',
    title: 'Kolay Park ve Teslim',
    detail: 'Shell istasyonu yanındaki girişten stüdyo alanına rahatça araç girişi yapabilirsiniz.',
  },
];

export function KonumumuzSection() {
  return (
    <section
      id="konumumuz"
      className="border-b border-[#E2E5EA] bg-white py-20 text-[#0D0E10] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Vertical 9:16 Drone Directions Video */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex justify-center lg:col-span-5"
          >
            <div className="w-full max-w-[340px] overflow-hidden rounded-sm border border-[#D4D7DD] bg-[#0A0B0D] sm:max-w-[360px]">
              <div className="aspect-[9/16] w-full bg-[#0A0B0D]">
                {LOCATION_VIDEO_SLOT.mediaUrl && (
                  <video
                    src={LOCATION_VIDEO_SLOT.mediaUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    aria-label={LOCATION_VIDEO_SLOT.alt}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div className="flex items-center justify-between border-t border-white/10 bg-[#111316] px-4 py-3 text-xs text-[#C2C7CE]">
                <span>Drone Yol Tarifi</span>
                <span className="font-semibold text-[#D91E2A]">
                  {BRAND_INFO.landmark}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Directions, Landmarks & Google Maps CTA */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D91E2A] uppercase">
              Konumumuz
            </p>

            <h2 className="font-display mt-3 text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.12] font-bold tracking-tight text-[#0A0B0D] [text-wrap:balance]">
              Stüdyomuza Kolayca Ulaşın.
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B525C]">
              Gaziantep Şehitkamil&apos;de, Abdulkadir Aksu Bulvarı üzerinde
              Metro Market karşısındaki stüdyomuza videodaki rotayı takip
              ederek hızlıca ulaşabilirsiniz.
            </p>

            {/* 3 Numbered Route Landmarks */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E2E5EA] pt-8 sm:grid-cols-3">
              {ROUTE_STEPS.map((step) => (
                <div key={step.index} className="space-y-2">
                  <span className="font-display text-xs font-bold text-[#D91E2A] tabular-nums">
                    {step.index}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0A0B0D]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4B525C]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Address & Opening Note */}
            <div className="mt-8 grid grid-cols-1 gap-4 rounded-sm border border-[#D4D7DD] bg-[#F8F9FA] p-5 sm:grid-cols-2 sm:p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D91E2A]" />
                <div>
                  <p className="text-xs font-semibold text-[#68707A]">
                    Açık Adres
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0A0B0D]">
                    {BRAND_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D91E2A]" />
                <div>
                  <p className="text-xs font-semibold text-[#68707A]">
                    Açılış Saati
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#0A0B0D]">
                    {BRAND_INFO.openingNote}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5A616B]">
                    {BRAND_INFO.landmark}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={BRAND_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#D91E2A] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B81620] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0B0D]"
              >
                <Navigation className="h-4 w-4" />
                <span>Google Maps Yol Tarifi</span>
              </a>

              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#0A0B0D] px-6 py-3.5 text-sm font-semibold text-[#0A0B0D] transition-colors duration-150 hover:bg-[#0A0B0D] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91E2A]"
              >
                <Phone className="h-4 w-4 text-[#D91E2A]" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
