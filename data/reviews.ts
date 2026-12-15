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
  /** Photos the reviewer attached on Google Maps, served from /public (metadata stripped). */
  photos?: string[];
}

// Rating summary shown on the Google Maps listing "Bakırköy Çekici Neon Oto
// Kurtarıcı". Update when the listing changes.
export const GOOGLE_REVIEWS = {
  rating: 5.0,
  count: 13,
  url: 'https://www.google.com/maps?cid=13357453080096310059',
} as const;

// Only real Google Maps reviews belong here. Never add reviews that did not
// come from a customer on the listing.
export const REVIEWS: Review[] = [
  {
    id: 100,
    name: "Mustafa K.",
    rating: 5,
    date: "Aralık 2026",
    comment: "İstanbul Bakırköy bölgesinde çekici hizmeti aldım, çok hızlı geldiler.",
    fullComment:
      "İstanbul Bakırköy bölgesinde çekici hizmeti aldım çok hızlı geldiler ve gayet ilgili davrandılar işlerini düzgün yapan güvenilir bir oto kurtarıcı kesinlikle tavsiye ederim..",
  },
  {
    id: 101,
    name: "Yağmur C.",
    rating: 5,
    date: "Aralık 2026",
    comment: "Aracımızı Furkan Bey'e emanet ettik, aracımızla çok güzel ilgilendi.",
    fullComment:
      "0 araç teslimatı ve ppf işlemleri için aracımızı Furkan Beye emanet ettik aracımızla çok güzel ilgilendi. Bakırköy civarında çekici ihtiyacı olanlara tavsiye ederim, biz çok memnun kaldık.",
    photos: ["/images/yorumlar/yagmur-c-1.jpg"],
  },
  {
    id: 102,
    name: "Görkem T.",
    rating: 5,
    date: "Aralık 2026",
    comment: "Bakırköy E-5'te aracım arıza yaptı, en kısa sürede konumumuza geldi.",
    fullComment:
      "Bakırköy E-5 Aracım arıza yaptı Furkan Bey’e ulaştık teşekkür ederiz en kısa sürede bulunduğumuz konuma gelerek bize yardımcı oldu.",
  },
  {
    id: 103,
    name: "Semih D.",
    rating: 5,
    date: "Aralık 2026",
    comment: "Kötü bir noktada kaldım, kısa bir sürede geldi, memnun kaldım.",
    fullComment:
      "Bakırköy de çekici lazım oldu kötü bir noktada kaldım kısa bir sürede geldi teşekkür ederim memnun kaldım",
  },
  {
    id: 104,
    name: "Ryuju K.",
    rating: 5,
    date: "Aralık 2026",
    comment: "Aracımı Sakarya'ya sorunsuz ve güvenli şekilde götürdü.",
    fullComment:
      "İstanbul Avrupa yakasında yolda kaldım birkaç çekiciyle görüştüm ama aralarında en çok güven veren Furkan bey oldu aracımı Sakarya’ya sorunsuz ve güvenli şekilde götürdü çok teşekkür ederim",
  },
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
