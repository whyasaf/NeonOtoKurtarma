export interface Review {
  id: number;
  /** Public Google display name, shortened to first name + initial. */
  name: string;
  rating: number;
  /** Month the review was posted on Google Maps. */
  date: string;
  /** Short preview shown on the card. */
  comment: string;
  /** Full review text, copied from the Google Maps listing (emojis removed). */
  fullComment: string;
}

// Rating summary shown on the Google Maps listing "Bakırköy Çekici Neon Oto
// Kurtarıcı". Update when the listing changes.
export const GOOGLE_REVIEWS = {
  rating: 5.0,
  count: 10,
  url: 'https://www.google.com/maps?cid=13357453080096310059',
} as const;

// Only real Google Maps reviews belong here. Never add reviews that did not
// come from a customer on the listing.
export const REVIEWS: Review[] = [
  {
    id: 2,
    name: "Fırat Ö.",
    rating: 5,
    date: "Kasım 2026",
    comment: "Bakırköy çevresinde çekici arayanlara kesinlikle tavsiye ederim.",
    fullComment:
      "Bakırköy çevresinde çekici arayanlara kesinlikle tavsiye ederim 7-8 dakika içinde yanımıza geldi güler yüzlü işini severek yapan bir esnaf",
  },
  {
    id: 3,
    name: "Zera Ą.",
    rating: 5,
    date: "Kasım 2026",
    comment: "Bakırköyde yolda kaldım, arkadaş çok hızlı şekilde yanımıza geldi.",
    fullComment:
      "bakırköyde yolda kaldım arkadaş çok hızlı şekilde yanımıza geldi bu çevrede çekici ihtiyacı olanlara tavsiye ederim",
  },
  {
    id: 4,
    name: "Mehmet A.",
    rating: 5,
    date: "Ekim 2026",
    comment: "Bakırköy Ömür Plaza önünde kaldım, hem tecrübeli hem dürüst esnaf.",
    fullComment:
      "Bakırköy ömür plaza önünde kaldım arkadaş sağolsun yardımcı oldu hem tecrübeli hemde dürüst esnaf çok teşekkür ederim. Bakırköy civarında çekici, oto kurtarıcı ihtiyacı olana kesinlikle tavsiye ederim",
  },
  {
    id: 5,
    name: "Mine S.",
    rating: 5,
    date: "Ekim 2026",
    comment: "Aracım yolda kaldı, çok hızlı geldi ve fiyat konusunda da yardımcı oldu.",
    fullComment:
      "Bakırköy’de aracım yolda kaldı ve oto kurtarıcı ihtiyacım oldu kendisini aradım çok hızlı geldi ve fiyat konusunda da yardımcı oldu işini düzgün yapan güvenilir bir çekici Bakırköy ve çevresinde yolda kalırsanız kesinlikle tavsiye ediyorum",
  },
  {
    id: 1,
    name: 'Uğur B.',
    rating: 5,
    date: 'Ekim 2026',
    comment: 'Bakırköyde hızlı ve güvenilir çekici arayanlara kesinlikle tavsiye ederim.',
    fullComment:
      'Bakırköyde hızlı ve güvenilir çekici arayanlara kesinlikle tavsiye ederim. Güvenin, kalitenin ve profesyonelliğin adresi Neon Oto Kurtarıcı! Zor anlarda hızlı müdahalesi, güler yüzlü yaklaşımı ve güvenilir hizmet anlayışıyla gerçekten fark yaratan bir işletme. Aracınızı gönül rahatlığıyla emanet edebileceğiniz, işini severek ve hakkıyla yapan kaliteli bir ekip. Müşteri memnuniyetini her zaman ön planda tutan, çözüm odaklı ve son derece ilgili bir hizmet anlayışına sahip. Böyle işini düzgün yapan esnafların her zaman desteklenmesi gerektiğine inanıyorum. Kesinlikle tavsiye ederim! Neon Oto Kurtarıcı’ya bol kazançlar, hayırlı işler ve açık yollar diliyorum.',
  },
];
