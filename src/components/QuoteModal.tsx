import {MessageCircle, Phone, X} from 'lucide-react';
import {type FormEvent, useEffect, useState} from 'react';
import {BRAND_INFO, buildWhatsAppUrl, SERVICES} from '../data/brandData';

interface QuoteModalProps {
  isOpen: boolean;
  defaultService?: string;
  onClose: () => void;
}

export function QuoteModal({isOpen, defaultService, onClose}: QuoteModalProps) {
  const [selectedService, setSelectedService] = useState(
    defaultService || SERVICES[0].title,
  );
  const [vehicleInfo, setVehicleInfo] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (defaultService) {
      setSelectedService(defaultService);
    }
  }, [defaultService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (vehicleInfo.trim().length < 2) {
      setError('Lütfen aracınızın marka ve modelini yazın.');
      return;
    }

    const lines = [
      `Merhaba, My Detailing hizmetleriniz hakkında bilgi almak istiyorum.`,
      `Hizmet: ${selectedService}`,
      `Araç: ${vehicleInfo.trim()}`,
      customerName.trim() ? `Ad Soyad: ${customerName.trim()}` : '',
      `Aracım için fiyat teklifi alabilir miyim?`,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-sm border border-white/15 bg-[#111316] text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-white/10 px-6 py-5">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#D91E2A] uppercase">
              My Detailing Gaziantep
            </p>
            <h2
              id="quote-modal-title"
              className="font-display mt-1 text-xl font-bold text-white"
            >
              Hızlı Fiyat Teklifi Alın
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-white/15 text-[#B8BEC6] transition-colors hover:border-white/35 hover:text-white"
            aria-label="Teklif penceresini kapat"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6" noValidate>
          <div>
            <label
              htmlFor="modal-service"
              className="block text-xs font-semibold text-[#D8DCDF]"
            >
              İlgilendiğiniz Hizmet
            </label>
            <select
              id="modal-service"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0A0B0D] px-4 py-3 text-sm text-white focus:border-[#D91E2A] focus:outline-none"
            >
              {SERVICES.map((service) => (
                <option key={service.id} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="modal-vehicle"
              className="block text-xs font-semibold text-[#D8DCDF]"
            >
              Araç Marka / Model / Yıl
            </label>
            <input
              id="modal-vehicle"
              type="text"
              value={vehicleInfo}
              onChange={(e) => setVehicleInfo(e.target.value)}
              placeholder="Örn. 2023 Audi A4"
              className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0A0B0D] px-4 py-3 text-sm text-white placeholder-[#6E747B] focus:border-[#D91E2A] focus:outline-none"
              required
            />
          </div>

          <div>
            <label
              htmlFor="modal-name"
              className="block text-xs font-semibold text-[#D8DCDF]"
            >
              Adınız (İsteğe Bağlı)
            </label>
            <input
              id="modal-name"
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Örn. Mehmet"
              className="mt-1.5 w-full rounded-sm border border-white/15 bg-[#0A0B0D] px-4 py-3 text-sm text-white placeholder-[#6E747B] focus:border-[#D91E2A] focus:outline-none"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-sm border border-[#D91E2A]/40 bg-[#D91E2A]/15 px-3.5 py-2 text-xs text-[#FF8A91]"
            >
              {error}
            </p>
          )}

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <button
              type="submit"
              className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#D91E2A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B81620]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp&apos;tan Teklif Al</span>
            </button>

            <a
              href={BRAND_INFO.phoneHref}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40"
            >
              <Phone className="h-4 w-4 text-[#D91E2A]" />
              <span>Ara</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
