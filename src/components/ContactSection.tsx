import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {
  BRAND_INFO,
  buildWhatsAppUrl,
  LOCATION_MEDIA_SLOT,
  SERVICES,
} from '../data/brandData';
import {MediaSlot} from './MediaSlot';

export function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const cleanedPhone = phone.replace(/\s+/g, '');
    if (fullName.trim().length < 2) {
      setErrorMessage('Lütfen adınızı ve soyadınızı girin.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorMessage('Lütfen geçerli bir telefon numarası girin (ör. 05XX XXX XX XX).');
      return;
    }
    if (vehicle.trim().length < 2) {
      setErrorMessage('Lütfen aracınızın marka ve model bilgisini yazın.');
      return;
    }

    const messageLines = [
      `Merhaba, My Detailing Gaziantep'ten fiyat teklifi almak istiyorum.`,
      `Ad Soyad: ${fullName.trim()}`,
      `Telefon: ${phone.trim()}`,
      `Araç: ${vehicle.trim()}`,
      `İlgilendiğim Hizmet: ${selectedService}`,
      notes.trim() ? `Not: ${notes.trim()}` : '',
    ].filter(Boolean);

    const waUrl = buildWhatsAppUrl(messageLines.join('\n'));
    setSubmittedUrl(waUrl);
  };

  return (
    <section
      id="iletisim"
      className="bg-[#ECEEF1] py-20 text-[#0D0E10] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D91E2A] uppercase">
            İletişim ve Konum
          </p>
          <h2 className="font-display mt-3 text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.12] font-bold tracking-tight text-[#0A0B0D] [text-wrap:balance]">
            Bize Ulaşın.
          </h2>
          <p className="mt-3 text-base text-[#4B525C]">
            Gaziantep Şehitkamil&apos;deki stüdyomuzu ziyaret edebilir, telefon
            veya WhatsApp üzerinden hızlıca bilgi alabilirsiniz.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Business Contact Details + Location Media Slot */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="rounded-sm border border-[#D4D7DD] bg-white p-6 sm:p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#0A0B0D] text-[#D91E2A]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#68707A]">
                      Telefon
                    </p>
                    <a
                      href={BRAND_INFO.phoneHref}
                      className="font-display mt-1 inline-block text-lg font-bold text-[#0A0B0D] tabular-nums transition-colors hover:text-[#D91E2A]"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-[#ECEEF1] pt-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#0A0B0D] text-[#D91E2A]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#68707A]">
                      Adres &amp; Konum Tarifi
                    </p>
                    <p className="mt-1 text-sm leading-relaxed font-medium text-[#0A0B0D]">
                      {BRAND_INFO.address}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#D91E2A]">
                      {BRAND_INFO.landmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-[#ECEEF1] pt-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#0A0B0D] text-[#D91E2A]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#68707A]">
                      Çalışma Saatleri
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0A0B0D]">
                      {BRAND_INFO.openingNote}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5A616B]">
                      {BRAND_INFO.closingNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-3 border-t border-[#ECEEF1] pt-6">
                <a
                  href={BRAND_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#0A0B0D] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#D91E2A] whitespace-nowrap shrink-0"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Google Maps Yol Tarifi</span>
                </a>

                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#D4D7DD] bg-white px-5 py-2.5 text-xs font-semibold text-[#0A0B0D] transition-colors hover:border-[#0A0B0D] whitespace-nowrap shrink-0"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#D91E2A]" />
                  <span>{BRAND_INFO.instagramHandle}</span>
                  <ExternalLink className="h-3 w-3 text-[#68707A]" />
                </a>
              </div>
            </div>

            {/* Empty Location / Exterior Photo Slot */}
            <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#D4D7DD] bg-white">
              <MediaSlot slot={LOCATION_MEDIA_SLOT} variant="light" />
            </div>
          </div>

          {/* Right Column: Lead Capture Form -> Pre-filled WhatsApp */}
          <div className="lg:col-span-6">
            <div className="h-full rounded-sm border border-[#D4D7DD] bg-white p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-[#0A0B0D]">
                Hızlı Fiyat Teklifi Oluştur
              </h3>
              <p className="mt-1.5 text-sm text-[#5A616B]">
                Araç bilgilerinizi ve talep ettiğiniz uygulamayı seçin; tek
                tıkla WhatsApp üzerinden size özel mesaj oluşturalım.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#2A2E35]"
                  >
                    Ad Soyad
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Örn. Ahmet Yılmaz"
                    className="mt-1.5 w-full rounded-sm border border-[#CFD4DC] bg-[#FAFAFB] px-4 py-3 text-sm text-[#0A0B0D] placeholder-[#8A919B] transition-colors focus:border-[#0A0B0D] focus:bg-white focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#2A2E35]"
                    >
                      Telefon Numaranız
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      className="mt-1.5 w-full rounded-sm border border-[#CFD4DC] bg-[#FAFAFB] px-4 py-3 text-sm text-[#0A0B0D] placeholder-[#8A919B] transition-colors focus:border-[#0A0B0D] focus:bg-white focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-vehicle"
                      className="block text-xs font-semibold text-[#2A2E35]"
                    >
                      Araç Marka / Model
                    </label>
                    <input
                      id="contact-vehicle"
                      type="text"
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      placeholder="Örn. 2024 BMW 320i"
                      className="mt-1.5 w-full rounded-sm border border-[#CFD4DC] bg-[#FAFAFB] px-4 py-3 text-sm text-[#0A0B0D] placeholder-[#8A919B] transition-colors focus:border-[#0A0B0D] focus:bg-white focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-semibold text-[#2A2E35]"
                  >
                    Talep Edilen Hizmet
                  </label>
                  <select
                    id="contact-service"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-[#CFD4DC] bg-[#FAFAFB] px-4 py-3 text-sm text-[#0A0B0D] transition-colors focus:border-[#0A0B0D] focus:bg-white focus:outline-none"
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
                    htmlFor="contact-notes"
                    className="block text-xs font-semibold text-[#2A2E35]"
                  >
                    Ek Not (İsteğe Bağlı)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Özel beklentilerinizi veya tercih ettiğiniz günü paylaşabilirsiniz."
                    className="mt-1.5 w-full resize-none rounded-sm border border-[#CFD4DC] bg-[#FAFAFB] px-4 py-3 text-sm text-[#0A0B0D] placeholder-[#8A919B] transition-colors focus:border-[#0A0B0D] focus:bg-white focus:outline-none"
                  />
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="rounded-sm border border-[#D91E2A]/30 bg-[#D91E2A]/8 px-3.5 py-2.5 text-xs font-medium text-[#B81620]"
                  >
                    {errorMessage}
                  </p>
                )}

                {submittedUrl && (
                  <div className="rounded-sm border border-[#0A0B0D]/15 bg-[#F4F5F7] p-4">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D91E2A]" />
                      <div className="text-xs text-[#14161A]">
                        <p className="font-semibold">
                          Teklif mesajınız hazırlandı.
                        </p>
                        <p className="mt-1 text-[#5A616B]">
                          Aşağıdaki bağlantıya tıklayarak WhatsApp üzerinden
                          doğrudan gönderebilirsiniz.
                        </p>
                        <a
                          href={submittedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-2 rounded-sm bg-[#D91E2A] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#B81620]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>WhatsApp&apos;ta Gönder</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#D91E2A] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B81620] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0B0D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Teklif Mesajı Hazırla</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
