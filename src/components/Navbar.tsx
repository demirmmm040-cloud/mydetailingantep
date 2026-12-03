import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {BRAND_INFO} from '../data/brandData';

interface NavbarProps {
  onOpenQuote: (defaultService?: string) => void;
}

const NAV_LINKS = [
  {label: 'Ana Sayfa', href: '#anasayfa'},
  {label: 'Uygulamalarımız', href: '#uygulamalarimiz'},
  {label: 'Hizmetlerimiz', href: '#hizmetlerimiz'},
  {label: 'Hakkımızda', href: '#hakkimizda'},
  {label: 'Müşteri Yorumları', href: '#yorumlar'},
  {label: 'Konumumuz', href: '#konumumuz'},
  {label: 'İletişim', href: '#iletisim'},
];

export function Navbar({onOpenQuote}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#anasayfa');

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));

    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const scrollPos = window.scrollY + 140;
      let current = '#anasayfa';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-white/10 bg-[#0A0B0D]/95 backdrop-blur-md'
          : 'border-b border-white/10 bg-[#0A0B0D]/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Zone 1: Official Brand Logo */}
        <a
          href="#anasayfa"
          className="inline-flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D91E2A]"
          aria-label="My Detailing Gaziantep Ana Sayfa"
        >
          <img
            src={BRAND_INFO.logoPath}
            alt="My Detailing Gaziantep"
            className="h-12 w-auto rounded-sm object-contain sm:h-14 lg:h-16"
          />
        </a>

        {/* Zone 2: Single-line Navigation Links with Active State */}
        <nav
          aria-label="Ana menü"
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#D91E2A] after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D91E2A] ${
                  isActive
                    ? 'text-white after:w-full'
                    : 'text-[#B8BEC6] hover:text-white after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="hidden cursor-pointer items-center justify-center rounded-sm bg-[#D91E2A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B81620] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
          >
            Teklif Al
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-white/15 text-white transition-colors hover:border-white/30 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91E2A] lg:hidden"
            aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#0A0B0D] px-4 pt-4 pb-6 lg:hidden">
          <nav aria-label="Mobil menü" className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center justify-between py-3 text-base font-medium text-[#E4E6EA] transition-colors hover:text-[#D91E2A]"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-sm bg-[#D91E2A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B81620]"
            >
              Teklif Al
            </button>
            <a
              href={BRAND_INFO.phoneHref}
              className="flex min-h-[44px] w-full items-center justify-center rounded-sm border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40"
            >
              Ara: {BRAND_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
