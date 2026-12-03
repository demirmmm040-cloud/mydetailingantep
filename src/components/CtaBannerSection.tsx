import {MessageCircle, Phone} from 'lucide-react';
import {BRAND_INFO, buildWhatsAppUrl, CTA_MEDIA_SLOT} from '../data/brandData';
import {MediaSlot} from './MediaSlot';

export function CtaBannerSection() {
  return (
    <section className="relative overflow-hidden bg-[#0A0B0D] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-sm border border-white/15 bg-[#111316] lg:grid-cols-12">
          {/* Left Content */}
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D91E2A] uppercase">
              Randevu ve Bilgi
            </p>

            <h2 className="font-display mt-3 text-[clamp(1.85rem,3.1vw,2.75rem)] leading-[1.12] font-bold tracking-tight text-white [text-wrap:balance]">
              Aracınıza Bir İyilik Yapmanın Tam Zamanı.
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B8BEC6]">
              Aracınız için en doğru uygulamayı birlikte belirleyelim. Bize
              ulaşın, ihtiyaçlarınızı konuşalım.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#D91E2A] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B81620] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp&apos;tan İletişime Geç</span>
              </a>

              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm border border-white/20 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/40 hover:bg-white/[0.08] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91E2A]"
              >
                <Phone className="h-4 w-4 text-[#D91E2A]" />
                <span>Hemen Ara</span>
              </a>
            </div>
          </div>

          {/* Right Empty Close-Up Media Slot */}
          <div className="min-h-[260px] border-t border-white/10 lg:col-span-5 lg:border-t-0 lg:border-l">
            <MediaSlot slot={CTA_MEDIA_SLOT} variant="dark" />
          </div>
        </div>
      </div>
    </section>
  );
}
