import {
  ArrowRight,
  ChevronDown,
  Pause,
  Play,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useRef, useState} from 'react';
import {BRAND_INFO, HERO_MEDIA_SLOT} from '../data/brandData';

interface HeroSectionProps {
  onOpenQuote: (defaultService?: string) => void;
}

export function HeroSection({onOpenQuote}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="anasayfa"
      className="relative flex min-h-[88vh] flex-col justify-end overflow-hidden bg-[#0A0B0D] pt-28 pb-12 text-white lg:min-h-[92vh] lg:pt-36 lg:pb-16"
    >
      {/* Full-Bleed Background Video */}
      {HERO_MEDIA_SLOT.mediaUrl && (
        <video
          ref={videoRef}
          src={HERO_MEDIA_SLOT.mediaUrl}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {/* Measured Contrast Scrims for 4.5:1+ Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0B0D]/92 via-[#0A0B0D]/72 to-[#0A0B0D]/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-transparent to-[#0A0B0D]/55"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          {/* Primary Copy & Actions */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D91E2A] uppercase">
              My Detailing Gaziantep · Şehitkamil
            </p>

            <h1 className="font-display mt-4 text-[clamp(2.35rem,4.6vw,4.15rem)] leading-[1.06] font-bold tracking-[-0.025em] text-white [text-wrap:balance]">
              Aracınızın Hak Ettiği Özen, My Detailing&apos;de.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D8DCDF] sm:text-lg">
              PPF kaplama, cam filmi ve profesyonel detailing uygulamalarıyla
              aracınızı koruyor, ilk günkü görünümüne kavuşturuyoruz.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#D91E2A] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B81620] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Hemen Teklif Al</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#hizmetlerimiz"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-white/25 bg-[#0A0B0D]/55 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:border-white/50 hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91E2A]"
              >
                <span>Hizmetlerimizi Keşfet</span>
                <ChevronDown className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Compact Video Playback & Audio Controls */}
          <div className="flex items-center gap-2 self-start lg:self-end">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Videoyu duraklat' : 'Videoyu oynat'}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-sm border border-white/20 bg-[#0A0B0D]/70 px-3.5 text-xs font-medium text-[#E6E8EC] backdrop-blur-xs transition-colors hover:border-white/45 hover:text-white"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 text-[#D91E2A]" />
              ) : (
                <Play className="h-3.5 w-3.5 text-[#D91E2A]" />
              )}
              <span>{isPlaying ? 'Duraklat' : 'Oynat'}</span>
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Sesi aç' : 'Sesi kapat'}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-sm border border-white/20 bg-[#0A0B0D]/70 px-3.5 text-xs font-medium text-[#E6E8EC] backdrop-blur-xs transition-colors hover:border-white/45 hover:text-white"
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5 text-[#9AA1A8]" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[#D91E2A]" />
              )}
              <span>{isMuted ? 'Sesi Aç' : 'Sessiz'}</span>
            </button>
          </div>
        </div>

        {/* Full-Width Trust Strip */}
        <motion.div
          initial={{opacity: 0, y: 12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
          className="mt-12 border-t border-white/15 pt-7 lg:mt-16"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/20 bg-[#0A0B0D]/60 text-[#D91E2A]">
                <Star className="h-4 w-4 fill-[#D91E2A]" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white tabular-nums">
                  {BRAND_INFO.googleRating}/5 Google Müşteri Puanı
                </p>
                <p className="mt-0.5 text-xs text-[#C2C7CE]">
                  Google İşletme Profili değerlendirme ortalaması
                </p>
              </div>
            </div>

            <div className="border-white/15 sm:border-l sm:pl-8">
              <p className="font-display text-lg font-bold text-white tabular-nums">
                {BRAND_INFO.googleReviewCount} Google Değerlendirmesi
              </p>
              <p className="mt-0.5 text-xs text-[#C2C7CE]">
                Müşterilerimizin paylaştığı gerçek geri bildirimler
              </p>
            </div>

            <div className="border-white/15 sm:border-l sm:pl-8">
              <p className="font-display text-lg font-bold text-white">
                Gaziantep&apos;te Profesyonel Araç Bakımı
              </p>
              <p className="mt-0.5 text-xs text-[#C2C7CE]">
                {BRAND_INFO.landmark} · Abdulkadir Aksu Blv.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
