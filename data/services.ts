export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  meta: string[];
  shortDescription: string;
  description: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'ariza-kaza',
    slug: 'ariza-kaza',
    number: '01',
    title: 'OTO ÇEKİCİ (ARIZA / KAZA)',
    meta: ['KAZA VE ARIZA', '7/24'],
    shortDescription: 'Arızalanan veya kaza yapan araçların güvenli şekilde çekilerek adrese taşınması.',
    description:
      'Arızalanan veya kaza yapan araçların güvenli şekilde bulunduğu noktadan alınarak ihtiyaç duyulan adrese taşınmasını sağlıyoruz. Profesyonel ekip ve uygun çekici ekipmanlarıyla araç taşıma sürecini güvenli şekilde yönetiyoruz.',
  },
  {
    id: 'kayar-kasa-ahtapot',
    slug: 'kayar-kasa-ahtapot-cekici',
    number: '02',
    title: 'KAYAR KASA ÇEKİCİ',
    meta: ['ÖZEL EKİPMAN', '7/24'],
    shortDescription: 'Sürülemeyen, hasarlı ya da değerli araçlar için kayar kasa çekici.',
    description:
      'Sürülemeyen, kaza sonrası hasarlı ya da değerli araçları kayar kasa çekici ile tekerlekleri yerde dönmeden taşıyoruz. Aracınızın durumuna göre uygun ekipmanı birlikte belirliyoruz.',
  },
  {
    id: "ahtapot-cekici",
    slug: "ahtapot-cekici",
    number: '03',
    title: 'AHTAPOT ÇEKİCİ',
    meta: ['DAR ALAN', '7/24'],
    shortDescription: "Dar, erişimi zor ya da yoldan çıkmış araçlar için ahtapot çekici.",
    description:
      "Dar sokakta sıkışan, şarampole düşen ya da normal çekicinin yaklaşamadığı yerde kalan araçlar için 7/24 ahtapot çekici hizmeti veriyoruz.",
  },
  {
    id: "aparatli-cekici",
    slug: "aparatli-cekici",
    number: '04',
    title: 'APARATLI ÇEKİCİ',
    meta: ['ARAÇ ÇEKME', '7/24'],
    shortDescription: "Aracın bir aksını kaldırarak taşıyan aparatlı çekici.",
    description:
      "Kısa mesafeli araç çekmede ve dar alanlarda aracın ön ya da arka aksını kaldırarak taşıyan aparatlı çekici hizmeti veriyoruz.",
  },
  {
    id: "kapali-otopark-cekici",
    slug: "kapali-otopark-cekici",
    number: '05',
    title: 'KAPALI OTOPARK ÇEKİCİ',
    meta: ['OTOPARK', '7/24'],
    shortDescription: "Kapalı otoparkta çalışmayan ya da kalan araçlar için otoparktan araç kurtarma.",
    description:
      "AVM, site ve iş merkezi kapalı otoparklarında kalan araçları alçak tavan ve dar rampaya uygun ekipmanla çıkarıp taşıyoruz.",
  },
  {
    id: 'aku-takviye',
    slug: 'aku-takviye',
    number: '06',
    title: 'AKÜ TAKVİYE',
    meta: ['YERİNDE MÜDAHALE', '7/24'],
    shortDescription: 'Bitmiş aküler için bulunduğunuz noktada hızlı 7/24 takviye ve çalıştırma desteği.',
    description:
      'Aküsü biten araçlar için bulunduğunuz noktada akü takviye desteği sağlıyoruz. Uygun ekipmanla gerçekleştirilen müdahale sayesinde aracınızın yeniden çalıştırılmasına yardımcı oluyoruz.',
  },
  {
    id: 'lastik-degisimi',
    slug: 'lastik-degisimi',
    number: '07',
    title: 'LASTİK DEĞİŞİMİ',
    meta: ['YOL YARDIM', '7/24'],
    shortDescription: 'Patlayan veya hasar gören lastikler için yerinde hızlı lastik değişim desteği.',
    description:
      'Patlayan veya hasar gören lastiklerde bulunduğunuz noktaya ulaşarak gerekli lastik değişimi desteğini sağlıyoruz. Amaç, yolda geçirdiğiniz süreyi mümkün olduğunca azaltarak güvenli şekilde hareket etmenizi sağlamak.',
  },
  {
    id: 'vip-transfer',
    slug: 'vip-transfer',
    number: '08',
    title: 'VIP / LÜKS ARAÇ TRANSFERİ',
    meta: ['PREMIUM', '7/24'],
    shortDescription: 'Değerli ve lüks araçların şehir içi ve şehirler arası özel taşıma hizmeti.',
    description:
      'Değerli ve lüks araçların şehirler arası taşınması için özel taşıma hizmeti sunuyoruz. Aracın değerine ve taşıma koşullarına uygun ekipman ve özenli operasyon anlayışıyla güvenli nakil sağlıyoruz.',
  },
  {
    id: "kapali-kasa-arac-tasima",
    slug: "kapali-kasa-arac-tasima",
    number: '09',
    title: 'KAPALI KASA ARAÇ TAŞIMA',
    meta: ['LÜKS ARAÇ', '7/24'],
    shortDescription: "Lüks, klasik ve sıfır araçlar için dış etkenlerden korunan kapalı kasa taşıma.",
    description:
      "Lüks, klasik, koleksiyon ve sıfır araçları üstü kapalı taşıyıcıda, şehir içi ve şehirler arası korumalı olarak taşıyoruz.",
  },
  {
    id: "sehirler-arasi-arac-tasima",
    slug: "sehirler-arasi-arac-tasima",
    number: '10',
    title: 'ŞEHİRLER ARASI ARAÇ TAŞIMA',
    meta: ['İSTANBUL ÇIKIŞLI', '7/24'],
    shortDescription: "İstanbul'dan diğer şehirlere ve diğer şehirlerden İstanbul'a araç taşıma.",
    description:
      "Arızalı, kazalı ya da sürülmesini istemediğiniz araçları İstanbul'dan diğer şehirlere ve diğer şehirlerden İstanbul'a çekici ile taşıyoruz.",
  },
];
