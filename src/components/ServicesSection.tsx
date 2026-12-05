import {ArrowUpRight} from 'lucide-react';
import {motion} from 'motion/react';
import {SERVICES, type ServiceItem} from '../data/brandData';
import {MediaSlot} from './MediaSlot';

interface ServicesSectionProps {
  onSelectServiceQuote: (serviceTitle: string) => void;
}

export function ServicesSection({onSelectServiceQuote}: ServicesSectionProps) {
  const photoServices = SERVICES.filter((s) => Boolean(s.mediaSlot));
  const textServices = SERVICES.filter((s) => !s.mediaSlot);

  const renderPhotoCard = (service: ServiceItem, idx: number) => (
    <motion.article
      key={service.id}
      initial={{opacity: 0, y: 16}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.15}}
      transition={{
        duration: 0.4,
        delay: idx * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col justify-between overflow-hidden rounded-sm border border-[#D4D7DD] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#0A0B0D]/40"
    >
      <div>
        {service.mediaSlot && (
          <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E5E7EB]">
            <MediaSlot slot={service.mediaSlot} variant="light" interactive />
          </div>
        )}

        <div className="p-6">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#D91E2A] tabular-nums">{service.index}</span>
            <span className="h-[1px] w-8 bg-[#D4D7DD] transition-colors duration-200 group-hover:bg-[#D91E2A]" />
          </div>

          <h3 className="font-display mt-3 text-xl font-bold tracking-tight text-[#0A0B0D]">
            {service.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#4B525C]">
            {service.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#5A616B]">
            {service.highlights.map((item, hIdx) => (
              <span key={item} className="inline-flex items-center gap-2.5">
                {hIdx > 0 && (
                  <span aria-hidden="true" className="text-[#D91E2A]">
                    ·
                  </span>
                )}
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[#ECEEF1] px-6 py-4">
        <button
          type="button"
          onClick={() => onSelectServiceQuote(service.title)}
          className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-between text-sm font-semibold text-[#0A0B0D] transition-colors duration-150 hover:text-[#D91E2A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91E2A]"
        >
          <span>{service.shortTitle} İçin Teklif Al</span>
          <ArrowUpRight className="h-4 w-4 text-[#D91E2A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </motion.article>
  );

  const isSplitFive = photoServices.length === 5;
  const topPhotoRow = isSplitFive ? photoServices.slice(0, 3) : photoServices;
  const secondPhotoRow = isSplitFive ? photoServices.slice(3) : [];

  const topPhotoGridClass =
    topPhotoRow.length === 4 || topPhotoRow.length === 2
      ? 'mt-10 grid grid-cols-1 gap-6 md:grid-cols-2'
      : isSplitFive
        ? 'mt-10 grid grid-cols-1 gap-6 md:grid-cols-3'
        : 'mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3';

  const textGridClass =
    textServices.length === 2 || textServices.length === 4
      ? 'mt-6 grid grid-cols-1 gap-6 md:grid-cols-2'
      : textServices.length === 1
        ? 'mt-6 grid grid-cols-1 gap-6'
        : 'mt-6 grid grid-cols-1 gap-6 md:grid-cols-3';

  return (
    <section
      id="hizmetlerimiz"
      className="bg-white py-20 text-[#0D0E10] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{opacity: 0, y: 14}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col justify-between gap-6 border-b border-[#D4D7DD] pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D91E2A] uppercase">
              Hizmetlerimiz
            </p>
            <h2 className="font-display mt-3 text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.12] font-bold tracking-tight text-[#0A0B0D] [text-wrap:balance]">
              Aracınız İçin Her Detayda Mükemmellik.
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed text-[#4B525C]">
            Aracınızın görünümünü güzelleştirmek ve değerini korumak için
            profesyonel çözümler sunuyoruz.
          </p>
        </motion.div>

        {/* Top Row(s): Services with Unique Studio Photography */}
        <div className={topPhotoGridClass}>
          {topPhotoRow.map((service, idx) => renderPhotoCard(service, idx))}
        </div>

        {secondPhotoRow.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {secondPhotoRow.map((service, idx) =>
              renderPhotoCard(service, idx + topPhotoRow.length),
            )}
          </div>
        )}

        {/* Bottom Row: Photo-Free Architectural Service Cards */}
        {textServices.length > 0 && (
          <div className={textGridClass}>
            {textServices.map((service, idx) => {
              const isSingle = textServices.length === 1;
              return (
                <motion.article
                  key={service.id}
                  initial={{opacity: 0, y: 16}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.15}}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={
                    isSingle
                      ? 'group flex flex-col justify-between gap-6 rounded-sm border border-[#D4D7DD] bg-[#F8F9FA] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A0B0D]/40 md:flex-row md:items-center md:justify-between sm:p-8'
                      : 'group flex flex-col justify-between rounded-sm border border-[#D4D7DD] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#0A0B0D]/40 sm:p-7'
                  }
                >
                  <div className={isSingle ? 'max-w-3xl' : undefined}>
                    <div className="flex items-center gap-3 text-xs font-semibold">
                      <span className="text-[#D91E2A] tabular-nums">
                        {service.index}
                      </span>
                      <span className="h-[1px] w-8 bg-[#D4D7DD] transition-colors duration-200 group-hover:bg-[#D91E2A]" />
                    </div>

                    <h3 className="font-display mt-3 text-xl font-bold tracking-tight text-[#0A0B0D]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B525C]">
                      {service.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#5A616B]">
                      {service.highlights.map((item, hIdx) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-2.5"
                        >
                          {hIdx > 0 && (
                            <span aria-hidden="true" className="text-[#D91E2A]">
                              ·
                            </span>
                          )}
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className={
                      isSingle
                        ? 'shrink-0 border-t border-[#E5E7EB] pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-8'
                        : 'mt-6 border-t border-[#ECEEF1] pt-4'
                    }
                  >
                    <button
                      type="button"
                      onClick={() => onSelectServiceQuote(service.title)}
                      className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 text-sm font-semibold whitespace-nowrap text-[#0A0B0D] transition-colors duration-150 hover:text-[#D91E2A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91E2A]"
                    >
                      <span>{service.shortTitle} İçin Teklif Al</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D91E2A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
