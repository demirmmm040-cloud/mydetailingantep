import {Instagram, MapPin, Phone} from 'lucide-react';
import {BRAND_INFO, buildWhatsAppUrl, SERVICES} from '../data/brandData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070809] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#anasayfa"
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D91E2A]"
              aria-label="My Detailing Gaziantep Ana Sayfa"
            >
              <img
                src={BRAND_INFO.logoPath}
                alt="My Detailing Gaziantep"
                loading="lazy"
                className="h-16 w-auto rounded-sm object-contain"
              />
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9AA1A8]">
              Gaziantep Şehitkamil&apos;de PPF kaplama, cam filmi, pasta cila
              (boya koruma), detaylı temizlik, çelik rötuş ve göçük onarım
              hizmetlerinde titiz işçilik.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-white/15 px-4 py-2 text-xs font-semibold text-[#E6E8EC] transition-colors hover:border-[#D91E2A] hover:text-white"
              >
                <Instagram className="h-4 w-4 text-[#D91E2A]" />
                <span>{BRAND_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-wider text-white uppercase">
              Hızlı Bağlantılar
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9AA1A8]">
              <li>
                <a href="#anasayfa" className="transition-colors hover:text-white">
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a href="#hizmetlerimiz" className="transition-colors hover:text-white">
                  Hizmetlerimiz
                </a>
              </li>
              <li>
                <a href="#uygulamalarimiz" className="transition-colors hover:text-white">
                  Uygulamalarımız
                </a>
              </li>
              <li>
                <a href="#hakkimizda" className="transition-colors hover:text-white">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="#yorumlar" className="transition-colors hover:text-white">
                  Müşteri Yorumları
                </a>
              </li>
              <li>
                <a href="#konumumuz" className="transition-colors hover:text-white">
                  Konumumuz
                </a>
              </li>
              <li>
                <a href="#iletisim" className="transition-colors hover:text-white">
                  İletişim
                </a>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-wider text-white uppercase">
              Hizmetlerimiz
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9AA1A8]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#hizmetlerimiz"
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-wider text-white uppercase">
              İletişim
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#9AA1A8]">
              <a
                href={BRAND_INFO.phoneHref}
                className="flex items-center gap-2.5 font-semibold text-white tabular-nums transition-colors hover:text-[#D91E2A]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#D91E2A]" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>

              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D91E2A]" />
                <div>
                  <p className="leading-relaxed">{BRAND_INFO.address}</p>
                  <p className="mt-1 text-xs text-[#6E747B]">
                    {BRAND_INFO.landmark} · {BRAND_INFO.openingNote}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center justify-center rounded-sm bg-[#D91E2A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B81620]"
                >
                  WhatsApp İle Teklif Al
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#6E747B] sm:flex-row sm:items-center">
          <p>© 2026 My Detailing Gaziantep. Tüm hakları saklıdır.</p>
          <p>Pancarlı, Şehitkamil · Gaziantep</p>
        </div>
      </div>
    </footer>
  );
}
