import {BRAND_INFO, WHY_US_PILLARS} from '../data/brandData';

export function AboutSection() {
  return (
    <section
      id="hakkimizda"
      className="bg-[#111316] py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Intro & Studio Summary */}
          <div className="flex flex-col justify-between lg:col-span-5">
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

          {/* Right Column: 4 Architectural Pillar Cards (Photo-Free) */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_US_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="flex flex-col justify-between rounded-sm border border-white/10 bg-[#16191E] p-6 transition-colors duration-200 hover:border-white/20"
              >
                <div className="space-y-3">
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
