import {ABOUT_MEDIA_SLOT, BRAND_INFO, WHY_US_PILLARS} from '../data/brandData';
import {MediaSlot} from './MediaSlot';

export function AboutSection() {
  return (
    <section
      id="hakkimizda"
      className="bg-[#111316] py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Text & 4 Core Pillars */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#D91E2A] uppercase">
                Neden My Detailing?
              </p>

              <h2 className="font-display mt-3 text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.12] font-bold tracking-tight text-white [text-wrap:balance]">
                Aracınızı Gönül Rahatlığıyla Emanet Edin.
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B8BEC6] sm:text-lg">
                Bizim için detailing yalnızca temizlik değil, her araca aynı
                özenle yaklaşmak demek.
              </p>

              {/* 4 Editorial Pillars without thick left accent bars or pill badges */}
              <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-white/10 pt-8 sm:grid-cols-2">
                {WHY_US_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="space-y-2">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-[#9AA1A8]">
                      <span className="text-[#D91E2A] tabular-nums">
                        {pillar.index}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span className="text-white/60">Standart</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#9AA1A8]">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Studio Location Summary Strip */}
            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="font-display text-sm font-bold text-white">
                My Detailing Gaziantep Stüdyo
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#9AA1A8]">
                {BRAND_INFO.address} · {BRAND_INFO.landmark}
              </p>
            </div>
          </div>

          {/* Right Column: Studio Photo Container */}
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-sm border border-white/15 bg-[#0A0B0D]">
              <MediaSlot slot={ABOUT_MEDIA_SLOT} variant="dark" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
