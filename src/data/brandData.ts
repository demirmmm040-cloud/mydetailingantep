export type MediaKind = 'image' | 'video' | 'image-or-video';

export interface MediaAssetSlot {
  id: string;
  label: string;
  aspectLabel: string;
  mediaKind: MediaKind;
  mediaUrl: string | null;
  posterUrl?: string | null;
  imagePosition?: string;
  alt: string;
  note: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  highlights: string[];
  mediaSlot?: MediaAssetSlot;
}

export interface GallerySlotItem {
  id: string;
  title: string;
  category: 'PPF Kaplama' | 'Cam Filmi' | 'Pasta Cila' | 'Detaylı Bakım & Onarım';
  layoutClass: string;
  mediaSlot: MediaAssetSlot;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  comment: string;
  sourceLabel: string;
}

export const BRAND_INFO = {
  name: 'My Detailing Gaziantep',
  shortName: 'MY DETAILING',
  logoPath: '/assets/aistudio/my_detailing_1_cace4688.png',
  phoneDisplay: '0541 511 96 27',
  phoneHref: 'tel:+905415119627',
  whatsappNumber: '905415119627',
  whatsappDefaultMessage:
    'Merhaba, My Detailing hizmetleriniz hakkında bilgi almak istiyorum. Aracım için fiyat teklifi alabilir miyim?',
  instagramUrl: 'https://www.instagram.com/my_detailing__/',
  instagramHandle: '@my_detailing__',
  address: 'Pancarlı, Abdulkadir Aksu Blv. No:139/A, 27000 Şehitkamil/Gaziantep',
  landmark: 'Metro Market Karşısı',
  openingNote: '09:00 itibarıyla açılış',
  closingNote: 'Kapanış saati için telefonla bilgi alabilirsiniz',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=My+Detailing+Gaziantep+Pancarl%C4%B1',
  googleRating: '4.7',
  googleReviewCount: 52,
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || BRAND_INFO.whatsappDefaultMessage;
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_MEDIA_SLOT: MediaAssetSlot = {
  id: 'hero-showcase',
  label: 'Hero Stüdyo Videosu',
  aspectLabel: 'Tam Genişlik Arka Plan Videosu',
  mediaKind: 'video',
  mediaUrl: '/assets/aistudio/videoplayback__2__6248903b.mp4',
  alt: 'My Detailing Gaziantep stüdyosunda PPF kaplama ve detailing uygulaması videosu',
  note: 'My Detailing Gaziantep stüdyo tanıtım videosu.',
};

export const CTA_MEDIA_SLOT: MediaAssetSlot = {
  id: 'cta-backdrop',
  label: 'Alt Vurgu Stüdyo Görseli',
  aspectLabel: '1:1',
  mediaKind: 'image',
  mediaUrl:
    '/assets/aistudio/SaveClip.App_621443004_18083250668590027_3978529832771124184_n_49c454c0.jpg',
  imagePosition: 'object-center',
  alt: 'My Detailing ışıklı 3D stüdyo duvar logosu',
  note: 'My Detailing Gaziantep stüdyo duvar tabelası.',
};

export const LOCATION_MEDIA_SLOT: MediaAssetSlot = {
  id: 'location-exterior',
  label: 'İşletme Stüdyo Fotoğrafı',
  aspectLabel: '16:9 Yatay',
  mediaKind: 'image',
  mediaUrl: '/assets/aistudio/unnamed__30__59fdcfbf.webp',
  imagePosition: 'object-center',
  alt: 'My Detailing Gaziantep iç mekan duvar tabelası',
  note: 'My Detailing Gaziantep stüdyo alanı.',
};

export const LOCATION_VIDEO_SLOT: MediaAssetSlot = {
  id: 'location-drone-video',
  label: 'Konumumuz Drone Yol Tarifi Videosu',
  aspectLabel: '9:16 Dikey Video',
  mediaKind: 'video',
  mediaUrl: '/assets/aistudio/instagram_DXE9wifCK2R_321afa6f.mp4',
  alt: 'Abdulkadir Aksu Bulvarı üzerinden My Detailing Gaziantep stüdyosuna ulaşım drone videosu',
  note: 'Abdulkadir Aksu Blv. Metro Market karşısı stüdyo yol tarifi.',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'ppf-kaplama',
    index: '01',
    title: 'PPF Kaplama',
    shortTitle: 'PPF Kaplama',
    description:
      'Aracınızın boyasını dış etkenlere karşı korumaya yardımcı olan profesyonel boya koruma filmi uygulaması.',
    highlights: ['Şeffaf yüzey koruması', 'Hassas kenar işçiliği', 'Uzun ömürlü film yapısı'],
    mediaSlot: {
      id: 'service-ppf',
      label: 'PPF Kaplama Fotoğrafı',
      aspectLabel: '16:10',
      mediaKind: 'image',
      mediaUrl: '/assets/aistudio/Parlak_BMW_de_PPF_Kaplama_Uygulamas__2d0469a5.png',
      imagePosition: 'object-center',
      alt: 'My Detailing stüdyosunda siyah BMW kaputuna şeffaf PPF kaplama uygulaması',
      note: 'PPF uygulama süreci.',
    },
  },
  {
    id: 'cam-filmi',
    index: '02',
    title: 'Cam Filmi',
    shortTitle: 'Cam Filmi',
    description:
      'Daha konforlu bir sürüş ve aracınıza daha estetik bir görünüm kazandıran cam filmi uygulamaları.',
    highlights: ['Net iç görüş kalitesi', 'Isı ve UV azaltımı', 'Tozsuz ortam uygulaması'],
    mediaSlot: {
      id: 'service-tint',
      label: 'Cam Filmi Fotoğrafı',
      aspectLabel: '16:10',
      mediaKind: 'image',
      mediaUrl: '/assets/aistudio/Profesyonel_Cam_Filmi_Uygulamas__7b0663a8.png',
      imagePosition: 'object-center',
      alt: 'My Detailing stüdyosunda siyah aracın yan camına cam filmi uygulama detayı',
      note: 'Cam filmi uygulaması.',
    },
  },
  {
    id: 'pasta-cila',
    index: '03',
    title: 'Pasta Cila (Boya Koruma)',
    shortTitle: 'Pasta Cila',
    description:
      'Araç boyasının görünümünü iyileştirmeye, parlaklığını ortaya çıkarmaya ve yüzeyi korumaya yönelik profesyonel uygulama.',
    highlights: ['Hologramsız finisaj', 'Yüzey derinliği ve parlaklık', 'Boya koruma uygulaması'],
    mediaSlot: {
      id: 'service-polish',
      label: 'Pasta Cila Fotoğrafı',
      aspectLabel: '16:10',
      mediaKind: 'image',
      mediaUrl:
        '/assets/aistudio/Parlak_Siyah_Otomobil_Detayland_rma_St_dyosu__1__4415ba82.png',
      imagePosition: 'object-center',
      alt: 'My Detailing stüdyosunda siyah otomobil kaputuna pasta cila ve boya koruma polisaj uygulaması',
      note: 'Pasta cila ve boya koruma sonrası yüzey parlaklığı.',
    },
  },
  {
    id: 'detayli-temizlik',
    index: '04',
    title: 'Detaylı Temizlik',
    shortTitle: 'Detaylı Temizlik',
    description:
      'Aracınızın iç mekanından dış detaylarına kadar her noktasına uzanan, yüzeye uygun ekipmanlarla yapılan titiz temizlik.',
    highlights: ['İç ve dış detaylı temizlik', 'Deri ve kumaş bakımı', 'Ferah kabin hijyeni'],
    mediaSlot: {
      id: 'service-detailing',
      label: 'Detaylı Temizlik Fotoğrafı',
      aspectLabel: '16:10',
      mediaKind: 'image',
      mediaUrl:
        '/assets/aistudio/Premium_Ara__Detayland_rma_St_dyosu__1__15e74259.png',
      imagePosition: 'object-center',
      alt: 'My Detailing stüdyosunda araç içi detaylı temizlik ve fırça uygulaması',
      note: 'Detaylı iç ve dış temizlik uygulaması.',
    },
  },
  {
    id: 'celik-rotus',
    index: '05',
    title: 'Çelik Rötuş',
    shortTitle: 'Çelik Rötuş',
    description:
      'Aracınızın kaportasındaki taş izi ve noktasal boya kusurlarını renk tonuna uyumlu şekilde onaran hassas çelik rötuş uygulaması.',
    highlights: ['Renk koduna uyumlu', 'Pürüzsüz yüzey tesviyesi', 'Noktasal çizik giderme'],
    mediaSlot: {
      id: 'service-touchup',
      label: 'Çelik Rötuş Fotoğrafı',
      aspectLabel: '16:10',
      mediaKind: 'image',
      mediaUrl:
        '/assets/aistudio/Parlak_BMW_Jant_R_tu_u_Detayland_rma_58f675ac.png',
      imagePosition: 'object-center',
      alt: 'My Detailing stüdyosunda siyah BMW üzerinde hassas çelik rötuş uygulaması',
      note: 'Hassas çelik rötuş uygulaması.',
    },
  },
  {
    id: 'gocuk-onarim',
    index: '06',
    title: 'Göçük Onarım',
    shortTitle: 'Göçük Onarım',
    description:
      'Aracınızın orijinal boyasına zarar vermeden kaporta üzerindeki vuruk ve göçüklerin profesyonel ekipmanlarla düzeltilmesi.',
    highlights: ['Orijinal boya korunur', 'Hızlı ve temiz işlem', 'Değer kaybını önler'],
    mediaSlot: {
      id: 'service-pdr',
      label: 'Göçük Onarım Fotoğrafı',
      aspectLabel: '16:10',
      mediaKind: 'image',
      mediaUrl:
        '/assets/aistudio/Profesyonel_G___k_Onar_m_At_lyesi_af535f54.png',
      imagePosition: 'object-center',
      alt: 'My Detailing stüdyosunda siyah araç kapısında boyasız göçük onarım uygulaması',
      note: 'Boyasız göçük düzeltme uygulaması.',
    },
  },
];

export const GALLERY_SLOTS: GallerySlotItem[] = [
  {
    id: 'video-1',
    title: 'Nissan Qashqai · PPF Kaplama',
    category: 'PPF Kaplama',
    layoutClass: 'aspect-[9/15]',
    mediaSlot: {
      id: 'gal-video-1',
      label: 'PPF Kaplama Videosu',
      aspectLabel: '9:16 Dikey Video',
      mediaKind: 'video',
      mediaUrl: '/assets/aistudio/snapgram.io_ry8h4yj6mht8_1361db2a.mp4',
      alt: 'Nissan Qashqai Weimar PPF boya koruma filmi uygulama videosu',
      note: 'Tam gövde PPF uygulama süreci ve teslim görünümü.',
    },
  },
  {
    id: 'video-2',
    title: 'Chery Tiggo · Pasta Cila & Boya Koruma',
    category: 'Pasta Cila',
    layoutClass: 'aspect-[9/15]',
    mediaSlot: {
      id: 'gal-video-2',
      label: 'Pasta Cila Videosu',
      aspectLabel: '9:16 Dikey Video',
      mediaKind: 'video',
      mediaUrl: '/assets/aistudio/media-download_2e0447ff.mp4',
      alt: 'Siyah Chery Tiggo pasta cila ve boya koruma uygulaması videosu',
      note: 'Polisaj ve derin ayna parlaklığı sağlayan boya koruma uygulaması.',
    },
  },
  {
    id: 'video-3',
    title: 'Kia Rio · Ön & Yan Cam Filmi',
    category: 'Cam Filmi',
    layoutClass: 'aspect-[9/15]',
    mediaSlot: {
      id: 'gal-video-3',
      label: 'Cam Filmi Videosu',
      aspectLabel: '9:16 Dikey Video',
      mediaKind: 'video',
      mediaUrl: '/assets/aistudio/snapgram.io_eeyzcujs7ibl__1__cebfe2f2.mp4',
      alt: 'Kırmızı Kia Rio ön cam ve yan cam filmi uygulama videosu',
      note: 'Isı tabancası ile şekillendirme ve kusursuz cam filmi uygulaması.',
    },
  },
  {
    id: 'video-4',
    title: 'Tesla Model Y · Hassas PPF & Trim İşçiliği',
    category: 'PPF Kaplama',
    layoutClass: 'aspect-[9/15]',
    mediaSlot: {
      id: 'gal-video-4',
      label: 'Hassas PPF & Trim Videosu',
      aspectLabel: '9:16 Dikey Video',
      mediaKind: 'video',
      mediaUrl: '/assets/aistudio/snapgram.io_afglgdh8d2gb_c66f97c0.mp4',
      alt: 'Mavi Tesla Model Y trim söküm ve sıfır hata PPF kaplama videosu',
      note: 'Parça söküm-montaj detaylarıyla görünmez kenar PPF uygulaması.',
    },
  },
];

export const WHY_US_PILLARS = [
  {
    index: '01',
    title: 'Titiz İşçilik',
    description:
      'Kaporta hatlarından iç trim birleşim noktalarına kadar en küçük detaylara özen gösteren uygulama disiplini.',
  },
  {
    index: '02',
    title: 'Kaliteli Ürünler',
    description:
      'Boya korumadan iç temizliğe kadar her aşamada araç yüzeyine uygun, performansı kanıtlanmış ürün seçenekleri.',
  },
  {
    index: '03',
    title: 'Müşteri Memnuniyeti',
    description:
      'Her müşterimize samimi, şeffaf ve aracın gerçek ihtiyacına odaklanan çözüm odaklı yaklaşım.',
  },
  {
    index: '04',
    title: 'Profesyonel Uygulama',
    description:
      'PPF, renk değişimi, cam filmi ve polisaj süreçlerinde deneyimli ekip ve kontrollü stüdyo ortamı.',
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Mehmet Güler',
    rating: 5,
    comment:
      'Yeni aracım için kaliteli malzemeden çok güzel PPF yaptılar. Müşteriye ilgi ve alakaları çok güzel. Gönül rahatlığıyla tavsiye ederim.',
    sourceLabel: 'Google İşletme Yorumundan Alıntı',
  },
  {
    id: 'rev-2',
    author: 'Davut Güler',
    rating: 5,
    comment:
      '5 yıldızın bile eksik kalabileceği bir yer. Aracınızı güvenle teslim edebilirsiniz.',
    sourceLabel: 'Google İşletme Yorumundan Alıntı',
  },
  {
    id: 'rev-3',
    author: 'Ahmet Kutlu',
    rating: 5,
    comment:
      'Tavsiye üzerine ilk kez gittik çok memnun kaldık. Aracın kaplamasını tam istediğim gibi yaptılar.',
    sourceLabel: 'Google İşletme Yorumundan Alıntı',
  },
  {
    id: 'rev-4',
    author: 'Yunus Akşahin',
    rating: 5,
    comment:
      'İlgi, alaka ve işçilik çok güzel. En ufak kusur bile olmadan tertemiz teslim ettiler.',
    sourceLabel: 'Google İşletme Yorumundan Alıntı',
  },
  {
    id: 'rev-5',
    author: 'Emre Başar',
    rating: 5,
    comment: 'Sonunda aradığım kaliteyi buldum. Gerçekten çok iyiler.',
    sourceLabel: 'Google İşletme Yorumundan Alıntı',
  },
];
