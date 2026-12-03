import {Camera, Film, ImagePlus} from 'lucide-react';
import type {MediaAssetSlot} from '../data/brandData';

interface MediaSlotProps {
  slot: MediaAssetSlot;
  variant?: 'dark' | 'light';
  className?: string;
  hideDetails?: boolean;
  interactive?: boolean;
  onClick?: () => void;
}

export function MediaSlot({
  slot,
  variant = 'dark',
  className = '',
  hideDetails = false,
  interactive = false,
  onClick,
}: MediaSlotProps) {
  const isVideo =
    slot.mediaUrl !== null &&
    /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(slot.mediaUrl);

  if (slot.mediaUrl) {
    if (isVideo) {
      const videoElement = (
        <div className={`relative h-full w-full overflow-hidden bg-[#0A0B0D] ${className}`}>
          <video
            src={slot.mediaUrl}
            poster={slot.posterUrl ?? undefined}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          />
        </div>
      );

      if (interactive && onClick) {
        return (
          <button
            type="button"
            onClick={onClick}
            className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91E2A]"
            aria-label={`${slot.alt} oynat`}
          >
            {videoElement}
          </button>
        );
      }

      return videoElement;
    }

    const imageElement = (
      <div className={`relative h-full w-full overflow-hidden bg-[#0A0B0D] ${className}`}>
        <img
          src={slot.mediaUrl}
          alt={slot.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`h-full w-full object-cover ${slot.imagePosition || 'object-center'} ${
            interactive
              ? 'transition-transform duration-300 ease-out group-hover:scale-[1.03]'
              : ''
          }`}
        />
      </div>
    );

    if (interactive && onClick) {
      return (
        <button
          type="button"
          onClick={onClick}
          className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91E2A]"
          aria-label={`${slot.alt} büyük görünümünü aç`}
        >
          {imageElement}
        </button>
      );
    }

    return imageElement;
  }

  const isDark = variant === 'dark';

  const Icon =
    slot.mediaKind === 'video'
      ? Film
      : slot.mediaKind === 'image-or-video'
        ? ImagePlus
        : Camera;

  const content = (
    <div
      className={`group relative flex h-full w-full flex-col items-center justify-center overflow-hidden transition-colors duration-200 ${
        isDark
          ? 'bg-[#0E1013] text-[#E4E6EA] media-slot-grid border border-white/10'
          : 'bg-[#E5E7EB] text-[#14161A] media-slot-grid-light border border-[#C8CDD4]'
      } ${interactive ? 'cursor-pointer hover:border-[#D91E2A]/70' : ''} ${className}`}
    >
      {/* Subtle architectural corner markers */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l ${
          isDark ? 'border-white/25' : 'border-black/25'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r ${
          isDark ? 'border-white/25' : 'border-black/25'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l ${
          isDark ? 'border-white/25' : 'border-black/25'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r ${
          isDark ? 'border-white/25' : 'border-black/25'
        }`}
      />

      {!hideDetails && (
        <div className="relative z-10 flex max-w-xs flex-col items-center px-5 py-6 text-center">
          <div
            className={`mb-3 flex h-11 w-11 items-center justify-center rounded-sm border ${
              isDark
                ? 'border-white/15 bg-white/[0.04] text-[#D91E2A]'
                : 'border-black/15 bg-white/70 text-[#D91E2A]'
            }`}
          >
            <Icon className="h-5 w-5" strokeWidth={1.75} />
          </div>

          <p
            className={`font-display text-xs font-semibold tracking-wide ${
              isDark ? 'text-white/90' : 'text-[#111315]'
            }`}
          >
            {slot.label}
          </p>

          <p
            className={`mt-1.5 text-xs leading-relaxed ${
              isDark ? 'text-[#9AA1A8]' : 'text-[#525862]'
            }`}
          >
            {slot.note}
          </p>

          <p
            className={`mt-2.5 text-[11px] font-medium tabular-nums ${
              isDark ? 'text-[#6E747B]' : 'text-[#6B7280]'
            }`}
          >
            Oran: {slot.aspectLabel}
          </p>
        </div>
      )}
    </div>
  );

  if (interactive && onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D91E2A]"
        aria-label={`${slot.label} önizlemesini aç`}
      >
        {content}
      </button>
    );
  }

  return content;
}
