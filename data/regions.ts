export interface RegionItem {
  /** URL slug, e.g. "bakirkoy-cekici" */
  slug: string;
  name: string;
  /** İlçe the semt belongs to. Same as `name` for district-level pages. */
  district: string;
  /** True when our base (Bakırköy) covers the area directly. */
  isHome: boolean;
  /** Which side of the Bosphorus, or outside İstanbul; used to group the regions index. */
  side: 'avrupa' | 'anadolu' | 'il-disi';
  /** Province for regions outside İstanbul; defaults to İstanbul. */
  province?: string;
  intro: string;
  areas: string[];
  roads: string[];
  situations: string[];
  neighbors: string[];
  /** Overrides the generated "<name> Çekici & Oto Kurtarma 7/24 | NEON" title. */
  metaTitle?: string;
  /** Extra content blocks, only for regions where we have something real to say. */
  extraSections?: { title: string; paragraphs: string[] }[];
  extraFaqs?: { question: string; answer: string }[];
  updatedAt?: string;
}

// Content is intentionally unique per region. Do not add response-time
// promises here unless they are true for that specific area.
export const REGIONS: RegionItem[] = [
  {
    slug: 'bakirkoy-cekici',
    name: 'Bakırköy',
    district: 'Bakırköy',
    isHome: true,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "NEON Oto Kurtarma'nın merkezi Bakırköy'de, Zuhuratbaba'da bulunuyor. Bakırköy'de çekici, oto kurtarıcı ya da acil yol yardım arıyorsanız ekibi doğrudan merkezimizden yönlendiriyoruz. Telefonla arayabilir ya da WhatsApp'tan konumunuzu gönderebilirsiniz.",
    areas: ["Zuhuratbaba", "Cevizlik", "Kartaltepe", "İncirli", "Yeşilköy", "Yeşilyurt", "Florya", "Ataköy"],
    roads: ['E-5 (D100) Bakırköy hattı', 'Sahil Yolu', 'Bakırköy merkez ana caddeleri'],
    situations: [
      'Dar ve park yoğunluğu yüksek sokaklarda çıkamayan ya da sıkışan araçlar',
      'Site ve apartman otoparklarında aküsü biten araçlar',
      'E-5 ve sahil yolunda arıza ya da kaza sonrası taşıma',
    ],
    neighbors: ['atakoy-cekici', 'yesilkoy-cekici', 'florya-cekici', 'zeytinburnu-cekici', 'bahcelievler-cekici'],
    metaTitle: 'Bakırköy Çekici | 7/24 Nöbetçi Oto Kurtarma – NEON',
    extraSections: [
      {
        title: "Bakırköy'de en yakın çekici",
        paragraphs: [
          "Merkezimiz Bakırköy'de, Zuhuratbaba'da. Bakırköy'de arıza yapan, kaza geçiren ya da çalışmayan aracınız için aradığınızda ekibi merkezden yönlendiriyoruz. Bakırköy'de çekici numarası arayanlar için hat 7/24 açık: 0545 154 19 10.",
          'Telefonda konumunuzu tarif etmek zor olursa WhatsApp üzerinden anlık konum göndermeniz yeterli.',
        ],
      },
      {
        title: 'Bakırköy akü takviye',
        paragraphs: [
          "Aracınız marş basmıyor, farlar ve gösterge ışıkları zayıf yanıyorsa akü bitmiş olabilir. Bakırköy'de akü takviyesi için bulunduğunuz noktaya geliyor, uygun ekipmanla aracınızı çalıştırmanıza yardımcı oluyoruz. Sokakta ya da site otoparkında olması fark etmez.",
          'Takviye aracı çalıştırır ama akünün kendisini yenilemez. Aracınız takviyeden sonra tekrar çalışmaz hale geliyorsa aküyü bir servise kontrol ettirmenizi öneririz.',
        ],
      },
      {
        title: 'Bakırköy yol yardım',
        paragraphs: [
          "Bakırköy'de çekici ve akü takviyesine ek olarak lastik değişimi gibi yol yardım hizmetlerini de veriyoruz. Araç taşıma gerekirse aracınızı servise, otoparka ya da belirttiğiniz adrese güvenle taşıyoruz.",
        ],
      },
    ],
    extraFaqs: [
      {
        question: "Bakırköy'de en yakın çekici hangisi?",
        answer:
          "NEON Oto Kurtarma'nın merkezi Bakırköy'de, Zuhuratbaba'da. Bakırköy içinden aradığınızda ekip doğrudan merkezden yönlendirilir; süre trafik ve konuma göre değişir.",
      },
      {
        question: "Bakırköy'de akü takviyesi için çekici gerekir mi?",
        answer:
          "Hayır. Akü takviyesi yerinde yapılır; aracınız çalışırsa taşıma gerekmez. Çalışmazsa aracı servise ya da istediğiniz adrese taşıyabiliriz.",
      },
    ],
  },
  {
    slug: 'atakoy-cekici',
    name: 'Ataköy',
    district: 'Bakırköy',
    isHome: true,
    updatedAt: '2026-11-30',
    side: 'avrupa',
    intro:
      "Ataköy, Bakırköy'ün sahil kesiminde yer alıyor ve merkezimize yakın. Ataköy'de oto çekici, akü takviye ya da lastik değişimi gerektiğinde konumunuzu gönderin, ekibimiz yönlendirilsin.",
    areas: ['Ataköy 1. Kısım', 'Ataköy 2-5-6. Kısım', 'Ataköy 7-8-9-10. Kısım', 'Ataköy 3-4-11. Kısım', 'Ataköy Marina çevresi'],
    roads: ['E-5 (D100)', 'Ataköy sahil yolu', 'Ataköy iç caddeleri'],
    situations: [
      'Site ve apartman otoparklarında çalışmayan araçlar',
      'Sahil yolunda yaşanan arıza ve küçük kazalar',
      'Marina ve sosyal tesis çevresinde akü takviyesi',
    ],
    neighbors: ['bakirkoy-cekici', 'yesilkoy-cekici', 'zeytinburnu-cekici', 'bahcelievler-cekici'],
  },
  {
    slug: 'florya-cekici',
    name: 'Florya',
    district: 'Bakırköy',
    isHome: true,
    updatedAt: '2026-11-30',
    side: 'avrupa',
    intro:
      "Florya, Bakırköy'ün batı ucunda, Küçükçekmece sınırına yakın. Florya'da yolda kaldığınızda merkezimizden ekip yönlendiriyor; çekici, akü takviye ve lastik değişimi gibi yol yardım hizmetleri veriyoruz.",
    areas: ['Florya sahil çevresi', 'Florya Atatürk Ormanı çevresi', 'Florya iç mahalleleri'],
    roads: ['E-5 (D100)', 'Florya sahil yolu', 'Yeşilköy–Florya hattı'],
    situations: [
      'Sahil yolunda yaz aylarında yoğunlaşan arıza ve kazalar',
      'Orman ve park çevresinde park halinde kalan aracın akü sorunu',
      'E-5 üzerinde yolda kalan araçların güvenle taşınması',
    ],
    neighbors: ['yesilkoy-cekici', 'bakirkoy-cekici', 'sefakoy-cekici', 'kucukcekmece-cekici'],
  },
  {
    slug: 'yesilkoy-cekici',
    name: 'Yeşilköy',
    district: 'Bakırköy',
    isHome: true,
    updatedAt: '2026-11-30',
    side: 'avrupa',
    intro:
      "Yeşilköy, Bakırköy'e bağlı ve merkezimize yakın bir sahil semti. Yeşilköy'de oto kurtarma, nöbetçi çekici ya da akü takviye için 7/24 telefonla veya WhatsApp'tan ulaşabilirsiniz.",
    areas: ['Yeşilköy sahil', 'Yeşilköy çarşı çevresi', 'Yeşilköy iç mahalleleri'],
    roads: ['E-5 (D100)', 'Yeşilköy sahil yolu', 'Florya–Ataköy bağlantısı'],
    situations: [
      'Dar sokaklarda sıkışan ya da park halinde bloke olan araçlar',
      'Sahil bölgesinde yolda kalan araçlar',
      'Sabah erken saatlerde çalışmayan, aküsü biten araçlar',
    ],
    neighbors: ['florya-cekici', 'atakoy-cekici', 'bakirkoy-cekici', 'sefakoy-cekici'],
  },
  {
    slug: 'zeytinburnu-cekici',
    name: 'Zeytinburnu',
    district: 'Zeytinburnu',
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Zeytinburnu, Bakırköy'ün hemen doğusunda yer alıyor. Zeytinburnu oto çekici ve oto kurtarıcı ihtiyacınızda merkezimizden ekip yönlendiriyor; arıza ve kaza sonrası araç taşıma, akü takviye ve lastik değişimi hizmeti veriyoruz. Süre trafiğe ve konuma göre değişir.",
    areas: ["Merkezefendi", "Kazlıçeşme", "Sümer", "Veliefendi", "Telsiz", "Gökalp", "Çırpıcı"],
    roads: ['E-5 (D100) Zeytinburnu hattı', 'Kennedy Caddesi', 'Çırpıcı–Topkapı bağlantıları'],
    situations: [
      'Yoğun trafikte E-5 üzerinde durup kalan araçlar',
      'Sanayi ve iş yerleri çevresinde çalışmayan araçlar',
      'Sahil yolunda yaşanan arıza ve küçük kazalar',
    ],
    neighbors: ['cevizlibag-cekici', 'bakirkoy-cekici', 'fatih-cekici', 'bayrampasa-cekici'],
  },
  {
    slug: 'bahcelievler-cekici',
    name: 'Bahçelievler',
    district: 'Bahçelievler',
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Bahçelievler, Bakırköy'ün kuzeybatısında, merkezimize komşu bir ilçe. Bahçelievler'de en yakın çekici ya da acil yol yardım arıyorsanız Bakırköy'den ekip yönlendiriyoruz. Konumunuzu WhatsApp'tan göndermeniz yeterli.",
    areas: ["Yenibosna", "Şirinevler", "Soğanlı", "Kocasinan", "Siyavuşpaşa", "Hürriyet"],
    roads: ['E-5 (D100)', 'Basın Ekspres Yolu', 'TEM bağlantı yolları'],
    situations: [
      'Yoğun apartman bölgelerinde park halinde aküsü biten araçlar',
      'E-5 ve Basın Ekspres üzerinde arıza ve kaza',
      'Çarşı ve iş merkezi çevresinde bloke olan araçlar',
    ],
    neighbors: ['sefakoy-cekici', 'bakirkoy-cekici', 'gungoren-cekici', 'kucukcekmece-cekici', 'bagcilar-cekici'],
  },
  {
    slug: 'sefakoy-cekici',
    name: 'Sefaköy',
    district: 'Küçükçekmece',
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'avrupa',
    intro:
      "Sefaköy, Küçükçekmece'ye bağlı ve E-5 hattının önemli noktalarından biri. Sefaköy'de oto çekici, oto kurtarma ve akü takviyesi için Bakırköy merkezimizden ekip yönlendiriyoruz; E-5 üzerinde yolda kaldığınızda da arayabilirsiniz.",
    areas: ['Sefaköy merkez', 'E-5 çevresi', 'Sefaköy iç mahalleleri'],
    roads: ['E-5 (D100)', 'Basın Ekspres Yolu', 'Küçükçekmece–Bakırköy hattı'],
    situations: [
      'E-5 üzerinde yolda kalan, çekici bekleyen araçlar',
      'Yoğun ticari bölgelerde çalışmayan araçlar',
      'Alışveriş ve iş yeri otoparklarında akü takviyesi',
    ],
    neighbors: ['kucukcekmece-cekici', 'bahcelievler-cekici', 'florya-cekici', 'bakirkoy-cekici'],
  },
  {
    slug: 'fatih-cekici',
    name: 'Fatih',
    district: 'Fatih',
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Fatih'te dar sokaklar, tarihi yarımada trafiği ve yoğun park durumu araç kurtarmayı zorlaştırabiliyor. Fatih'te oto çekici ya da oto kurtarıcı gerektiğinde merkezimizden ekip yönlendiriyor, uygun ekipmanla araç taşıma ve yol yardım sağlıyoruz.",
    areas: ["Aksaray", "Laleli", "Sultanahmet", "Sirkeci", "Eminönü", "Balat", "Fener", "Çapa", "Vefa", "Karagümrük"],
    roads: ['Kennedy Caddesi (sahil yolu)', 'Vatan Caddesi', 'Millet Caddesi'],
    situations: [
      'Dar sokakta park halinde sıkışan ya da bloke olan araçlar',
      'Sahil yolu ve ana arterlerde arıza ve kaza',
      'Çarşı ve iş yeri çevresinde çalışmayan araçlar',
    ],
    neighbors: ['cevizlibag-cekici', 'zeytinburnu-cekici', 'bayrampasa-cekici', 'bakirkoy-cekici', 'beyoglu-cekici', 'eyupsultan-cekici'],
  },
  {
    slug: 'cevizlibag-cekici',
    name: 'Cevizlibağ',
    district: 'Zeytinburnu',
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'avrupa',
    intro:
      "Cevizlibağ, Zeytinburnu'na bağlı ve Topkapı hattının hemen yakınında. Cevizlibağ'da acil çekici ya da akü takviye gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz. Süre trafik yoğunluğuna göre değişir.",
    areas: ['Cevizlibağ merkez', 'Topkapı çevresi', 'Maltepe hattı'],
    roads: ['Millet Caddesi', 'Topkapı hattı', 'Cevizlibağ metrobüs durağı çevresi'],
    situations: [
      'Yoğun saatlerde trafiğin ortasında durup kalan araçlar',
      'Metrobüs ve ana arter çevresinde arıza ve kaza',
      'İş yeri ve site otoparklarında aküsü biten araçlar',
    ],
    neighbors: ['zeytinburnu-cekici', 'fatih-cekici', 'bayrampasa-cekici', 'merter-cekici'],
  },
  {
    slug: 'merter-cekici',
    name: 'Merter',
    district: 'Güngören',
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'avrupa',
    intro:
      "Merter, Güngören'e bağlı ve tekstil ile iş merkezleriyle yoğun bir bölge. Merter'de arızalanan, kaza yapan ya da aküsü biten araçlar için Bakırköy merkezimizden oto çekici, akü takviye ve yol yardım ekibi yönlendiriyoruz.",
    areas: ['Merter merkez', 'Merter iş merkezleri çevresi', 'Güngören sınırı'],
    roads: ['E-5 (D100) hattı', 'Merter ana caddeleri'],
    situations: [
      'İş merkezi ve plazaların otoparklarında çalışmayan araçlar',
      'Yoğun gün içi trafiğinde arıza ve küçük kazalar',
      'Yükleme-boşaltma yoğunluğunda bloke olan araçlar',
    ],
    neighbors: ['gungoren-cekici', 'bagcilar-cekici', 'cevizlibag-cekici', 'bahcelievler-cekici'],
  },
  {
    slug: 'kucukcekmece-cekici',
    name: 'Küçükçekmece',
    district: 'Küçükçekmece',
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Küçükçekmece, Bakırköy'ün batısında geniş bir ilçe. Küçükçekmece'de araç arızası, kaza ve yolda kalma durumlarında Bakırköy merkezimizden ekip yönlendiriyor; oto çekici, oto kurtarıcı ve lastik değişimi hizmeti veriyoruz.",
    areas: ["Halkalı", "Atakent", "Sefaköy", "Cennet", "Kanarya", "İnönü"],
    roads: ['E-5 (D100)', 'Basın Ekspres Yolu', 'Küçükçekmece sahil yolu'],
    situations: [
      'E-5 ve Basın Ekspres üzerinde arıza ve kaza',
      'Göl ve sahil çevresinde park halinde kalan araçlar',
      'Geniş site bölgelerinde aküsü biten araçlar',
    ],
    neighbors: ['sefakoy-cekici', 'florya-cekici', 'bahcelievler-cekici', 'bakirkoy-cekici', 'basaksehir-cekici', 'avcilar-cekici'],
  },
  {
    slug: 'gungoren-cekici',
    name: 'Güngören',
    district: 'Güngören',
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Güngören, Bakırköy'ün kuzeyinde yoğun yerleşimli bir ilçe. Güngören'de çekici ya da akü takviye arıyorsanız Bakırköy merkezimizden ekip yönlendiriyoruz. Konumunuzu WhatsApp'tan paylaşmanız süreci hızlandırır.",
    areas: ["Merter", "Tozkoparan", "Haznedar", "Güneştepe", "Gençosman", "Sanayi"],
    roads: ['E-5 ve TEM bağlantı yolları', 'Güngören ana caddeleri'],
    situations: [
      'Sıkışık sokaklarda park halinde sıkışan araçlar',
      'İş yeri ve atölye çevresinde çalışmayan araçlar',
      'Ana arterlerde arıza ve küçük kazalar',
    ],
    neighbors: ['merter-cekici', 'bagcilar-cekici', 'bahcelievler-cekici', 'bakirkoy-cekici', 'esenler-cekici'],
  },
  {
    slug: 'bayrampasa-cekici',
    name: 'Bayrampaşa',
    district: 'Bayrampaşa',
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Bayrampaşa, Fatih ve Zeytinburnu hattının kuzeyinde, sanayi ve ticaretin yoğun olduğu bir ilçe. Bayrampaşa'da oto kurtarma, kayar kasa çekici ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz.",
    areas: ["Sağmalcılar", "Kartaltepe", "Terazidere", "Altıntepsi", "Yıldırım"],
    roads: ['E-5 ve TEM bağlantı yolları', 'Bayrampaşa ana caddeleri'],
    situations: [
      'Sanayi ve ticari alanlarda çalışmayan araçlar',
      'Yoğun trafikte arıza ve kaza sonrası araç taşıma',
      'Site ve iş yeri otoparklarında akü takviyesi',
    ],
    neighbors: ['fatih-cekici', 'zeytinburnu-cekici', 'cevizlibag-cekici', 'bagcilar-cekici', 'esenler-cekici', 'gaziosmanpasa-cekici'],
  },
  {
    slug: 'bagcilar-cekici',
    name: 'Bağcılar',
    district: 'Bağcılar',
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Bağcılar, İstanbul'un en yoğun nüfuslu ilçelerinden biri. Bağcılar'da araç arızası, kaza ve yolda kalma durumlarında Bakırköy merkezimizden ekip yönlendiriyor; oto çekici, akü takviye ve acil yol yardım hizmeti veriyoruz.",
    areas: ["Güneşli", "Mahmutbey", "Kirazlı", "Yüzyıl", "Bağlar", "Çınar"],
    roads: ['TEM bağlantı yolları', 'Mahmutbey hattı', 'Bağcılar ana caddeleri'],
    situations: [
      'Yoğun apartman bölgelerinde aküsü biten araçlar',
      'Ana arterlerde ve TEM bağlantılarında arıza ve kaza',
      'İş merkezi ve sanayi çevresinde bloke olan araçlar',
    ],
    neighbors: ['gungoren-cekici', 'merter-cekici', 'bayrampasa-cekici', 'bahcelievler-cekici', 'basaksehir-cekici', 'esenler-cekici'],
  },
  {
    slug: 'basaksehir-cekici',
    name: 'Başakşehir',
    district: 'Başakşehir',
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Başakşehir; Bahçeşehir ve Kayaşehir'deki toplu konutları, İkitelli'deki sanayi bölgesi ve TEM bağlantılarıyla yoğun bir ilçe. Başakşehir'de oto çekici, oto kurtarıcı ya da kayar kasa çekici gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz.",
    areas: ["Bahçeşehir", "Kayaşehir", "İkitelli", "Altınşehir", "Şamlar"],
    roads: ["TEM Otoyolu", "Kuzey Marmara Otoyolu bağlantısı", "Basın Ekspres Yolu"],
    situations: [
      "İkitelli sanayi bölgesinde arıza yapan araçlar",
      "TEM ve bağlantı yollarında arıza ve kaza",
      "Bahçeşehir ve Kayaşehir sitelerinde aküsü biten araçlar",
    ],
    neighbors: ['bagcilar-cekici', 'kucukcekmece-cekici', 'bahcelievler-cekici', 'sefakoy-cekici', 'esenler-cekici', 'esenyurt-cekici', 'arnavutkoy-cekici'],
  },
  {
    slug: 'arnavutkoy-cekici',
    name: "Arnavutköy",
    district: "Arnavutköy",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Arnavutköy, İstanbul Havalimanı'na ve Kuzey Marmara Otoyolu'na yakın, sanayi bölgeleriyle köy yerleşimlerinin bir arada olduğu geniş bir ilçe. Arnavutköy'de oto çekici, kayar kasa çekici ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; ilçe geniş olduğu için varış süresi konuma göre değişir.",
    areas: ["Arnavutköy Merkez", "Hadımköy", "Taşoluk", "Bolluca", "Haraççı", "Durusu"],
    roads: ["Kuzey Marmara Otoyolu", "İstanbul Havalimanı bağlantı yolları", "TEM Otoyolu Hadımköy bağlantısı"],
    situations: [
      "Hadımköy sanayi bölgesinde arıza yapan araçlar",
      "Havalimanı yolunda yolda kalan araçlar",
      "Köy yollarında lastik patlaması ve akü sorunları",
    ],
    neighbors: ["basaksehir-cekici", "esenyurt-cekici", "catalca-cekici", "eyupsultan-cekici"],
  },
  {
    slug: 'avcilar-cekici',
    name: "Avcılar",
    district: "Avcılar",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Avcılar, E-5 hattı üzerinde, Küçükçekmece Gölü ile Marmara kıyısı arasında yer alan yoğun bir ilçe. Avcılar'da çekici, oto kurtarma ya da lastik değişimi gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; E-5 üzerinde yolda kaldığınızda da arayabilirsiniz.",
    areas: ["Ambarlı", "Cihangir", "Denizköşkler", "Gümüşpala", "Firuzköy", "Üniversite"],
    roads: ["E-5 (D100) Avcılar hattı", "Ambarlı liman yolu", "Haramidere bağlantısı"],
    situations: [
      "E-5 üzerinde yoğun trafikte durup kalan araçlar",
      "Liman ve lojistik bölgesi çevresinde arıza yapan araçlar",
      "Sitelerde ve sokakta aküsü biten araçlar",
    ],
    neighbors: ["kucukcekmece-cekici", "beylikduzu-cekici", "esenyurt-cekici", "sefakoy-cekici"],
  },
  {
    slug: 'besiktas-cekici',
    name: "Beşiktaş",
    district: "Beşiktaş",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Beşiktaş, Boğaz kıyısındaki semtleri ve Levent'teki iş merkezleriyle trafiği gün boyu yoğun bir ilçe. Beşiktaş'ta oto çekici ya da acil yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; yoğun saatlerde varış süresi trafiğe göre değişir.",
    areas: ["Etiler", "Bebek", "Levent", "Ortaköy", "Arnavutköy", "Akatlar", "Kuruçeşme", "Gayrettepe"],
    roads: ["Barbaros Bulvarı", "Büyükdere Caddesi (Levent)", "Boğaz sahil yolu (Ortaköy–Bebek)", "Nispetiye Caddesi"],
    situations: [
      "İş merkezleri çevresinde çalışmayan araçlar",
      "Sahil yolunda arıza ya da kaza",
      "Dar ve yokuşlu sokaklarda park halinde kalan araçlar",
    ],
    neighbors: ["sisli-cekici", "sariyer-cekici", "beyoglu-cekici", "kagithane-cekici"],
  },
  {
    slug: 'beylikduzu-cekici',
    name: "Beylikdüzü",
    district: "Beylikdüzü",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Beylikdüzü, E-5 hattı boyunca uzanan, site ve toplu konutların yoğun olduğu bir ilçe. Beylikdüzü'nde akü takviye, oto çekici ya da lastik değişimi gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz.",
    areas: ["Adnan Kahveci", "Gürpınar", "Yakuplu", "Kavaklı", "Barış", "Cumhuriyet"],
    roads: ["E-5 (D100) Beylikdüzü hattı", "TEM bağlantı yolları", "Metrobüs hattı çevresi"],
    situations: [
      "Site içinde aküsü biten araçlar",
      "E-5 üzerinde arıza ve kaza",
      "Sahil kesiminde yolda kalan araçlar",
    ],
    neighbors: ["avcilar-cekici", "esenyurt-cekici", "buyukcekmece-cekici"],
  },
  {
    slug: 'beyoglu-cekici',
    name: "Beyoğlu",
    district: "Beyoğlu",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Beyoğlu'nda dar ve yokuşlu sokaklar, yaya bölgeleri ve yoğun trafik araç kurtarmayı zorlaştırabiliyor. Beyoğlu'nda oto kurtarıcı ya da çekici gerektiğinde Bakırköy merkezimizden ekip yönlendiriyor, araca ulaşılabilecek en uygun noktayı telefonda birlikte netleştiriyoruz.",
    areas: ["Taksim", "Cihangir", "Galata", "Karaköy", "Tophane", "Kasımpaşa", "İstiklal"],
    roads: ["Tarlabaşı Bulvarı", "Kasımpaşa–Hasköy yolu", "Karaköy–Tophane sahil hattı"],
    situations: [
      "Dar ve yokuşlu sokaklarda park halinde kalan araçlar",
      "Yaya bölgelerine yakın noktalarda çalışmayan araçlar",
      "Ana arterlerde arıza ve küçük kazalar",
    ],
    neighbors: ["besiktas-cekici", "sisli-cekici", "fatih-cekici", "kagithane-cekici"],
  },
  {
    slug: 'buyukcekmece-cekici',
    name: "Büyükçekmece",
    district: "Büyükçekmece",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Büyükçekmece, Marmara kıyısı boyunca uzanan, yazlık ve site bölgeleri olan bir ilçe. Büyükçekmece'de yol yardım, akü takviye ya da oto çekici gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe nedeniyle varış süresi konuma göre değişir.",
    areas: ["Mimaroba", "Kumburgaz", "Mimarsinan", "Tepecik", "Celaliye", "Alkent 2000"],
    roads: ["E-5 (D100)", "TEM Otoyolu", "Kumburgaz sahil yolu"],
    situations: [
      "Sahil yolunda yolda kalan araçlar",
      "Yazlık sitelerde uzun süre bekledikten sonra aküsü biten araçlar",
      "E-5 ve TEM üzerinde arıza ve kaza",
    ],
    neighbors: ["beylikduzu-cekici", "silivri-cekici", "catalca-cekici", "esenyurt-cekici"],
  },
  {
    slug: 'catalca-cekici',
    name: "Çatalca",
    district: "Çatalca",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Çatalca, İstanbul'un kuzeybatısında köy yolları ve geniş kırsal alanlarıyla bilinen bir ilçe. Çatalca'da çekici, lastik değişimi ya da araç taşıma gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun olduğu için konumunuzu WhatsApp'tan paylaşmanız işi kolaylaştırır.",
    areas: ["Çatalca Merkez", "İnceğiz", "Karacaköy", "Subaşı", "Çiftlikköy"],
    roads: ["TEM Otoyolu", "Kuzey Marmara Otoyolu", "Çatalca köy yolları"],
    situations: [
      "Köy yollarında lastik patlaması",
      "Uzun yolda arıza yapan araçlar",
      "Kırsal alanlarda yolda kalan araçlar",
    ],
    neighbors: ["buyukcekmece-cekici", "silivri-cekici", "arnavutkoy-cekici"],
  },
  {
    slug: 'esenler-cekici',
    name: "Esenler",
    district: "Esenler",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Esenler, Bayrampaşa ile Bağcılar arasında, TEM bağlantılarına yakın yoğun yerleşimli bir ilçe. Esenler'de oto çekici, oto kurtarıcı ya da akü takviye gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz.",
    areas: ["Davutpaşa", "Menderes", "Turgut Reis", "Oruçreis", "Nine Hatun", "Tuna"],
    roads: ["TEM Otoyolu", "Davutpaşa Caddesi", "Esenler ana caddeleri"],
    situations: [
      "Yoğun sokaklarda park halinde aküsü biten araçlar",
      "TEM bağlantılarında arıza ve kaza",
      "Atölye ve iş yerleri çevresinde çalışmayan araçlar",
    ],
    neighbors: ["bagcilar-cekici", "bayrampasa-cekici", "gungoren-cekici", "gaziosmanpasa-cekici", "basaksehir-cekici"],
  },
  {
    slug: 'esenyurt-cekici',
    name: "Esenyurt",
    district: "Esenyurt",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Esenyurt, İstanbul'un en kalabalık ilçelerinden biri; site ve toplu konutlar ile E-5 ve TEM bağlantıları trafiği yoğunlaştırıyor. Esenyurt'ta çekici ya da oto kurtarıcı arıyorsanız Bakırköy merkezimizden ekip yönlendiriyoruz. Aracınız çalışmıyorsa akü takviye, lastiğiniz patladıysa yol yardım hizmetiyle de yanınızdayız.",
    areas: ["Mehterçeşme", "Saadetdere", "Esenkent", "Kıraç", "Balıkyolu", "Akçaburgaz", "Pınar"],
    roads: ["E-5 (D100)", "TEM Otoyolu", "Kıraç–Hadımköy yolu"],
    situations: [
      "Site ve toplu konut bölgelerinde aküsü biten araçlar",
      "E-5 ve TEM üzerinde arıza ve kaza",
      "Sanayi bölgelerinde çalışmayan araçlar",
    ],
    neighbors: ["avcilar-cekici", "beylikduzu-cekici", "basaksehir-cekici", "arnavutkoy-cekici"],
  },
  {
    slug: 'eyupsultan-cekici',
    name: "Eyüpsultan",
    district: "Eyüpsultan",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Eyüpsultan, Haliç kıyısından Göktürk ve Kemerburgaz'a uzanan, hem yoğun yerleşim hem orman içi alanları olan geniş bir ilçe. Eyüpsultan'da oto çekici, yol yardım ya da lastik değişimi gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz.",
    areas: ["Göktürk", "Kemerburgaz", "Alibeyköy", "Rami", "Yeşilpınar", "Eyüp Merkez", "Çırçır"],
    roads: ["TEM Otoyolu", "Haliç sahil yolu", "Göktürk–Kemerburgaz yolu"],
    situations: [
      "Orman içi ve kırsal yollarda yolda kalan araçlar",
      "Haliç sahil yolunda arıza",
      "Sokakta park halinde aküsü biten araçlar",
    ],
    neighbors: ["gaziosmanpasa-cekici", "kagithane-cekici", "sultangazi-cekici", "bayrampasa-cekici"],
  },
  {
    slug: 'gaziosmanpasa-cekici',
    name: "Gaziosmanpaşa",
    district: "Gaziosmanpaşa",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Gaziosmanpaşa, yokuşlu sokakları ve yoğun yerleşimiyle bilinen bir ilçe. Gaziosmanpaşa'da acil çekici, oto kurtarma ya da akü takviye gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz.",
    areas: ["Küçükköy", "Karadeniz", "Bağlarbaşı", "Sarıgöl", "Mevlana", "Merkez"],
    roads: ["Eski Edirne Asfaltı", "TEM bağlantı yolları", "Gaziosmanpaşa ana caddeleri"],
    situations: [
      "Yokuşlu ve dar sokaklarda çalışmayan araçlar",
      "Yoğun yerleşim bölgelerinde aküsü biten araçlar",
      "Ana caddelerde arıza ve küçük kazalar",
    ],
    neighbors: ["sultangazi-cekici", "esenler-cekici", "bayrampasa-cekici", "eyupsultan-cekici"],
  },
  {
    slug: 'kagithane-cekici',
    name: "Kâğıthane",
    district: "Kâğıthane",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Kâğıthane, Şişli ve Beşiktaş'ın iş merkezlerine komşu, konut ve ofis yapılarının iç içe olduğu bir ilçe. Kâğıthane'de oto çekici ya da akü takviye gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; yol yardım için de 7/24 arayabilirsiniz.",
    areas: ["Çağlayan", "Gültepe", "Seyrantepe", "Çeliktepe", "Nurtepe", "Hamidiye"],
    roads: ["TEM bağlantı yolları", "Cendere Yolu", "Kâğıthane ana caddeleri"],
    situations: [
      "Konut ve ofis bölgelerinde çalışmayan araçlar",
      "Yokuşlu sokaklarda park halinde kalan araçlar",
      "Ana arterlerde arıza ve kaza",
    ],
    neighbors: ["sisli-cekici", "besiktas-cekici", "eyupsultan-cekici", "sariyer-cekici"],
  },
  {
    slug: 'sariyer-cekici',
    name: "Sarıyer",
    district: "Sarıyer",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Sarıyer; Boğaz kıyısı, Maslak'taki iş merkezleri ve Zekeriyaköy gibi orman içi yerleşimleri bir arada barındıran geniş bir ilçe. Sarıyer'de oto kurtarıcı, çekici ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz.",
    areas: ["Tarabya", "İstinye", "Yeniköy", "Emirgan", "Zekeriyaköy", "Maslak", "Büyükdere", "Rumelihisarı", "Bahçeköy"],
    roads: ["Büyükdere Caddesi (Maslak)", "Sarıyer sahil yolu", "FSM Köprüsü bağlantı yolları"],
    situations: [
      "Maslak iş merkezleri çevresinde çalışmayan araçlar",
      "Sahil yolunda arıza ve kaza",
      "Orman içi yollarda yolda kalan araçlar",
    ],
    neighbors: ["besiktas-cekici", "kagithane-cekici", "eyupsultan-cekici"],
  },
  {
    slug: 'silivri-cekici',
    name: "Silivri",
    district: "Silivri",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Silivri, İstanbul'un batı ucunda sahil ve köy yerleşimleri olan geniş bir ilçe. Silivri'de oto çekici, araç taşıma ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun olduğu için varış süresi konuma göre değişir.",
    areas: ["Silivri Merkez", "Selimpaşa", "Gümüşyaka", "Kavaklı", "Ortaköy", "Değirmenköy"],
    roads: ["E-5 (D100)", "TEM Otoyolu", "Silivri sahil yolu"],
    situations: [
      "Uzun yolda arıza yapan araçlar",
      "Sahil ve yazlık bölgelerinde aküsü biten araçlar",
      "Köy yollarında lastik patlaması",
    ],
    neighbors: ["buyukcekmece-cekici", "catalca-cekici", "tekirdag-cekici", "marmaraereglisi-cekici", "corlu-cekici"],
  },
  {
    slug: 'sultangazi-cekici',
    name: "Sultangazi",
    district: "Sultangazi",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Sultangazi, Eski Edirne Asfaltı boyunca uzanan yoğun yerleşimli bir ilçe. Sultangazi'de çekici, oto kurtarma ya da akü takviye gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz.",
    areas: ["Cebeci", "Gazi", "Habibler", "İsmetpaşa", "50. Yıl", "Uğur Mumcu"],
    roads: ["Eski Edirne Asfaltı", "TEM bağlantı yolları", "Sultangazi ana caddeleri"],
    situations: [
      "Yoğun sokaklarda park halinde aküsü biten araçlar",
      "Eski Edirne Asfaltı üzerinde arıza ve kaza",
      "Yokuşlu sokaklarda çalışmayan araçlar",
    ],
    neighbors: ["gaziosmanpasa-cekici", "eyupsultan-cekici", "esenler-cekici", "arnavutkoy-cekici"],
  },
  {
    slug: 'sisli-cekici',
    name: "Şişli",
    district: "Şişli",
    isHome: false,
    side: 'avrupa',
    updatedAt: '2026-11-30',
    intro:
      "Şişli, Mecidiyeköy ve Nişantaşı gibi iş ve alışveriş bölgeleriyle trafiği gün boyu yoğun bir ilçe. Şişli'de oto çekici ya da acil yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; yoğun saatlerde varış süresi trafiğe göre değişir.",
    areas: ["Nişantaşı", "Teşvikiye", "Mecidiyeköy", "Bomonti", "Kurtuluş", "Feriköy", "Osmanbey", "Pangaltı"],
    roads: ["Büyükdere Caddesi", "Halaskargazi Caddesi", "E-5 Mecidiyeköy hattı"],
    situations: [
      "Yoğun trafikte durup kalan araçlar",
      "İş merkezleri çevresinde aküsü biten araçlar",
      "Dar sokaklarda park halinde sıkışan araçlar",
    ],
    neighbors: ["besiktas-cekici", "beyoglu-cekici", "kagithane-cekici"],
  },
  {
    slug: 'atasehir-cekici',
    name: "Ataşehir",
    district: "Ataşehir",
    isHome: false,
    side: 'anadolu',
    updatedAt: '2026-11-30',
    intro:
      "Ataşehir, finans merkezi ve yüksek konut projeleriyle Anadolu Yakası'nın yoğun ilçelerinden biri. Ataşehir oto çekici, akü takviye ve yol yardım ihtiyacınızda Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["İçerenköy", "Kayışdağı", "Küçükbakkalköy", "Barbaros", "Atatürk", "Yeni Sahra", "Ferhatpaşa"],
    roads: ["TEM Otoyolu", "D100 (E-5)", "Kayışdağı Caddesi"],
    situations: [
      "Site ve rezidans çevresinde aküsü biten araçlar",
      "TEM ve E-5 bağlantılarında arıza ve kaza",
      "İş merkezleri çevresinde çalışmayan araçlar",
    ],
    neighbors: ["kadikoy-cekici", "umraniye-cekici", "maltepe-cekici", "sancaktepe-cekici"],
  },
  {
    slug: 'beykoz-cekici',
    name: "Beykoz",
    district: "Beykoz",
    isHome: false,
    side: 'anadolu',
    updatedAt: '2026-11-30',
    intro:
      "Beykoz, Boğaz kıyısından Riva ve Polonezköy'e uzanan, orman ve köy yolları olan geniş bir ilçe. Beykoz'da çekici, lastik değişimi ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi ve mesafe nedeniyle varış süresi trafiğe ve konuma göre değişir.",
    areas: ["Kavacık", "Çubuklu", "Paşabahçe", "Anadolu Hisarı", "Kanlıca", "Riva", "Polonezköy", "Çavuşbaşı"],
    roads: ["Beykoz sahil yolu", "FSM Köprüsü bağlantısı (Kavacık)", "Riva ve Polonezköy yolları"],
    situations: [
      "Orman içi yollarda yolda kalan araçlar",
      "Sahil yolunda arıza",
      "Köy yollarında lastik patlaması",
    ],
    neighbors: ["uskudar-cekici", "umraniye-cekici", "cekmekoy-cekici", "sile-cekici"],
  },
  {
    slug: 'cekmekoy-cekici',
    name: "Çekmeköy",
    district: "Çekmeköy",
    isHome: false,
    side: 'anadolu',
    updatedAt: '2026-11-30',
    intro:
      "Çekmeköy, Anadolu Yakası'nın kuzeyinde site yerleşimleri ile orman alanlarının bir arada olduğu bir ilçe. Çekmeköy'de oto kurtarıcı ya da akü takviye gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Alemdağ", "Taşdelen", "Ömerli", "Çekmeköy Merkez", "Reşadiye"],
    roads: ["Alemdağ Caddesi", "Kuzey Marmara Otoyolu bağlantısı", "Taşdelen yolu"],
    situations: [
      "Site içinde aküsü biten araçlar",
      "Orman içi yollarda yolda kalan araçlar",
      "Ana caddelerde arıza ve küçük kazalar",
    ],
    neighbors: ["umraniye-cekici", "sancaktepe-cekici", "beykoz-cekici"],
  },
  {
    slug: 'kadikoy-cekici',
    name: "Kadıköy",
    district: "Kadıköy",
    isHome: false,
    side: 'anadolu',
    updatedAt: '2026-11-30',
    intro:
      "Kadıköy, Bağdat Caddesi ve sahil hattıyla Anadolu Yakası'nın en hareketli ilçelerinden biri. Kadıköy oto çekici ve acil yol yardım ihtiyacınızda Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi nedeniyle varış süresi trafiğe göre değişir. Arıza, kaza ya da kayar kasa çekici gerektiren durumlarda da arayabilirsiniz.",
    areas: ["Moda", "Fenerbahçe", "Caddebostan", "Bostancı", "Suadiye", "Erenköy", "Göztepe", "Kozyatağı", "Acıbadem", "Hasanpaşa"],
    roads: ["Bağdat Caddesi", "D100 (E-5)", "Fahrettin Kerim Gökay Caddesi"],
    situations: [
      "Bağdat Caddesi ve sahil çevresinde park halinde kalan araçlar",
      "Dar sokaklarda aküsü biten araçlar",
      "E-5 üzerinde arıza ve kaza",
    ],
    neighbors: ["uskudar-cekici", "atasehir-cekici", "maltepe-cekici"],
  },
  {
    slug: 'kartal-cekici',
    name: "Kartal",
    district: "Kartal",
    isHome: false,
    side: 'anadolu',
    updatedAt: '2026-11-30',
    intro:
      "Kartal, sahil hattından Yakacık'a uzanan yerleşimleriyle D100 üzerinde yoğun bir ilçe. Kartal'da oto çekici, oto kurtarma ya da lastik değişimi gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Yakacık", "Soğanlık", "Cevizli", "Orhantepe", "Kordonboyu", "Uğur Mumcu", "Esentepe"],
    roads: ["D100 (E-5)", "TEM Otoyolu", "Kartal sahil yolu"],
    situations: [
      "E-5 üzerinde arıza ve kaza",
      "Yokuşlu sokaklarda çalışmayan araçlar",
      "Sahil çevresinde aküsü biten araçlar",
    ],
    neighbors: ["maltepe-cekici", "pendik-cekici", "sultanbeyli-cekici"],
  },
  {
    slug: 'maltepe-cekici',
    name: "Maltepe",
    district: "Maltepe",
    isHome: false,
    side: 'anadolu',
    updatedAt: '2026-11-30',
    intro:
      "Maltepe, sahil dolgu alanı ve D100 çevresindeki yoğun yerleşimiyle Anadolu Yakası'nın büyük ilçelerinden biri. Maltepe'de çekici, akü takviye ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Küçükyalı", "İdealtepe", "Altıntepe", "Zümrütevler", "Bağlarbaşı", "Cevizli", "Dragos"],
    roads: ["D100 (E-5)", "Maltepe sahil yolu", "Bağdat Caddesi"],
    situations: [
      "Sahil yolunda yolda kalan araçlar",
      "Sokakta park halinde aküsü biten araçlar",
      "E-5 üzerinde arıza ve kaza",
    ],
    neighbors: ["kadikoy-cekici", "kartal-cekici", "atasehir-cekici"],
  },
  {
    slug: 'pendik-cekici',
    name: "Pendik",
    district: "Pendik",
    isHome: false,
    side: 'anadolu',
    updatedAt: '2026-11-30',
    intro:
      "Pendik, Sabiha Gökçen Havalimanı'na ve Kurtköy'e yakın, sahil ile sanayi bölgelerini bir arada barındıran büyük bir ilçe. Pendik'te oto çekici, kayar kasa çekici ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Kurtköy", "Yenişehir", "Kaynarca", "Çamçeşme", "Güzelyalı", "Esenyalı", "Velibaba", "Pendik Merkez"],
    roads: ["D100 (E-5)", "TEM Otoyolu", "Sabiha Gökçen Havalimanı yolu"],
    situations: [
      "Havalimanı yolunda yolda kalan araçlar",
      "Kurtköy çevresinde iş yerlerinde arıza yapan araçlar",
      "Sahil ve site bölgelerinde aküsü biten araçlar",
    ],
    neighbors: ["kartal-cekici", "tuzla-cekici", "sultanbeyli-cekici", "gebze-cekici"],
  },
  {
    slug: 'sancaktepe-cekici',
    name: "Sancaktepe",
    district: "Sancaktepe",
    isHome: false,
    side: 'anadolu',
    updatedAt: '2026-11-30',
    intro:
      "Sancaktepe, Samandıra ve Sarıgazi çevresinde gelişen yoğun yerleşimli bir ilçe. Sancaktepe'de oto kurtarıcı, çekici ya da akü takviye gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Samandıra", "Sarıgazi", "Yenidoğan", "Meclis", "Abdurrahmangazi"],
    roads: ["TEM bağlantı yolları", "Samandıra–Sarıgazi yolu", "Sancaktepe ana caddeleri"],
    situations: [
      "Yeni konut bölgelerinde aküsü biten araçlar",
      "Ana caddelerde arıza ve küçük kazalar",
      "TEM bağlantılarında yolda kalan araçlar",
    ],
    neighbors: ["umraniye-cekici", "cekmekoy-cekici", "sultanbeyli-cekici", "atasehir-cekici"],
  },
  {
    slug: 'sultanbeyli-cekici',
    name: "Sultanbeyli",
    district: "Sultanbeyli",
    isHome: false,
    side: 'anadolu',
    updatedAt: '2026-11-30',
    intro:
      "Sultanbeyli, TEM'e yakın, Fatih Bulvarı çevresinde gelişmiş yoğun yerleşimli bir ilçe. Sultanbeyli'de acil çekici ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Sultanbeyli Merkez", "Mecidiye", "Battalgazi", "Hasanpaşa", "Turgut Reis"],
    roads: ["TEM Otoyolu", "Fatih Bulvarı", "Sultanbeyli ana caddeleri"],
    situations: [
      "Yoğun sokaklarda park halinde aküsü biten araçlar",
      "TEM üzerinde arıza ve kaza",
      "Ana caddelerde çalışmayan araçlar",
    ],
    neighbors: ["sancaktepe-cekici", "pendik-cekici", "kartal-cekici"],
  },
  {
    slug: 'sile-cekici',
    name: "Şile",
    district: "Şile",
    isHome: false,
    side: 'anadolu',
    updatedAt: '2026-11-30',
    intro:
      "Şile, Karadeniz kıyısında Ağva ile birlikte yazlık ve kırsal yerleşimleri olan bir ilçe. Şile'de çekici, araç taşıma ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun ve köprü geçişi olduğu için varış süresi konuma ve trafiğe göre değişir.",
    areas: ["Şile Merkez", "Ağva", "Kabakoz", "Alacalı", "Sahilköy", "Kumbaba"],
    roads: ["Şile yolu", "Ağva yolu", "Şile köy yolları"],
    situations: [
      "Uzun yolda arıza yapan araçlar",
      "Yazlık bölgelerinde uzun süre bekledikten sonra aküsü biten araçlar",
      "Köy yollarında lastik patlaması",
    ],
    neighbors: ["beykoz-cekici", "cekmekoy-cekici"],
  },
  {
    slug: 'tuzla-cekici',
    name: "Tuzla",
    district: "Tuzla",
    isHome: false,
    side: 'anadolu',
    updatedAt: '2026-11-30',
    intro:
      "Tuzla, tersaneleri, sanayi bölgeleri ve sahil yerleşimleriyle Anadolu Yakası'nın doğu ucunda bir ilçe. Tuzla'da oto çekici, kayar kasa çekici ya da oto kurtarma gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe ve köprü geçişi nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["İçmeler", "Aydınlı", "Orhanlı", "Tepeören", "Postane", "Yayla", "Şifa", "Evliya Çelebi"],
    roads: ["D100 (E-5)", "TEM Otoyolu", "Tuzla sahil yolu"],
    situations: [
      "Sanayi ve tersane bölgesinde arıza yapan araçlar",
      "E-5 ve TEM üzerinde arıza ve kaza",
      "Sahil sitelerinde aküsü biten araçlar",
    ],
    neighbors: ["pendik-cekici", "gebze-cekici", "kocaeli-cekici"],
  },
  {
    slug: 'umraniye-cekici',
    name: "Ümraniye",
    district: "Ümraniye",
    isHome: false,
    side: 'anadolu',
    updatedAt: '2026-11-30',
    intro:
      "Ümraniye, Dudullu sanayi bölgesi ve iş merkezleriyle TEM'e yakın yoğun bir ilçe. Ümraniye'de oto çekici, oto kurtarıcı ya da akü takviye gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Çakmak", "Atakent", "Ihlamurkuyu", "Dudullu", "Şerifali", "Site", "Yamanevler", "Armağanevler"],
    roads: ["TEM Otoyolu", "Alemdağ Caddesi", "Dudullu bağlantı yolları"],
    situations: [
      "Dudullu sanayi bölgesinde arıza yapan araçlar",
      "TEM üzerinde arıza ve kaza",
      "Sokakta park halinde aküsü biten araçlar",
    ],
    neighbors: ["atasehir-cekici", "uskudar-cekici", "cekmekoy-cekici", "sancaktepe-cekici"],
  },
  {
    slug: 'uskudar-cekici',
    name: "Üsküdar",
    district: "Üsküdar",
    isHome: false,
    side: 'anadolu',
    updatedAt: '2026-11-30',
    intro:
      "Üsküdar, Boğaz kıyısındaki tarihi semtleri ve Altunizade gibi iş bölgeleriyle köprü bağlantılarının merkezinde bir ilçe. Üsküdar'da çekici ya da acil yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Çengelköy", "Kuzguncuk", "Beylerbeyi", "Kandilli", "Acıbadem", "Altunizade", "Bağlarbaşı", "Bulgurlu", "Ünalan", "Kısıklı"],
    roads: ["Boğaz sahil yolu (Beylerbeyi–Çengelköy)", "15 Temmuz Şehitler Köprüsü bağlantısı", "Altunizade bağlantı yolları"],
    situations: [
      "Sahil yolunda arıza ve kaza",
      "Dar ve yokuşlu sokaklarda park halinde kalan araçlar",
      "İş merkezleri çevresinde aküsü biten araçlar",
    ],
    neighbors: ["kadikoy-cekici", "umraniye-cekici", "beykoz-cekici", "atasehir-cekici"],
  },
  {
    slug: 'kocaeli-cekici',
    name: "Kocaeli",
    district: "Kocaeli",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: "Kocaeli",
    intro:
      "Kocaeli; İzmit merkezli, sanayi bölgeleri ve İstanbul'a bağlanan otoyollarıyla Marmara'nın en yoğun illerinden biri. Kocaeli'nde oto çekici, kayar kasa çekici ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe nedeniyle varış süresi konuma ve trafiğe göre değişir. Kocaeli'nden İstanbul'a araç taşıma için de arayabilirsiniz.",
    areas: ["İzmit", "Derince", "Körfez", "Gölcük", "Kartepe", "Başiskele", "Darıca", "Çayırova", "Dilovası"],
    roads: ["D100 (E-5)", "TEM (Anadolu Otoyolu)", "Kuzey Marmara Otoyolu", "Osmangazi Köprüsü bağlantısı"],
    situations: [
      "Organize sanayi bölgelerinde arıza yapan araçlar",
      "Otoyolda uzun yolda kalan araçlar",
      "Kocaeli'nden İstanbul'a ya da başka bir şehre taşınması gereken araçlar",
    ],
    neighbors: ["gebze-cekici", "tuzla-cekici", "pendik-cekici", "izmit-cekici", "darica-cekici", "korfez-cekici", "golcuk-cekici"],
  },
  {
    slug: 'gebze-cekici',
    name: "Gebze",
    district: "Gebze",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: "Kocaeli",
    intro:
      "Gebze, İstanbul sınırında, organize sanayi bölgeleri ve otoyol bağlantılarıyla Kocaeli'nin en yoğun ilçelerinden biri. Gebze'de oto çekici, oto kurtarıcı ya da akü takviye gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi ve mesafe nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Gebze Merkez", "Güzeller", "Sultan Orhan", "Beylikbağı", "Mevlana", "Pelitli", "Gebze OSB"],
    roads: ["D100 (E-5)", "TEM (Anadolu Otoyolu)", "Kuzey Marmara Otoyolu", "İstanbul–İzmir Otoyolu (Osmangazi Köprüsü yönü)"],
    situations: [
      "Organize sanayi bölgelerinde arıza yapan araçlar",
      "D100 ve TEM üzerinde arıza ve kaza",
      "Gebze'den İstanbul'a taşınması gereken araçlar",
    ],
    neighbors: ["kocaeli-cekici", "tuzla-cekici", "pendik-cekici", "darica-cekici", "cayirova-cekici", "dilovasi-cekici"],
  },
  {
    slug: 'izmit-cekici',
    name: "İzmit",
    district: "İzmit",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Kocaeli',
    intro:
      "İzmit, Kocaeli'nin merkezi; körfez kıyısı, sanayi bölgeleri ve D100 ile TEM bağlantılarıyla ilin en yoğun ilçelerinden biri. İzmit'te oto çekici, oto kurtarıcı ya da akü takviye gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi ve mesafe nedeniyle varış süresi trafiğe göre değişir. İzmit'ten İstanbul'a araç taşıma için de arayabilirsiniz.",
    areas: ["Yahya Kaptan", "Alikahya", "Kuruçeşme", "Yenidoğan", "Kozluk", "Cedit"],
    roads: ["D100 (E-5)", "TEM (Anadolu Otoyolu)", "İzmit sahil yolu"],
    situations: [
      "Şehir merkezinde yoğun trafikte durup kalan araçlar",
      "Sanayi bölgelerinde arıza yapan araçlar",
      "Site ve sokakta aküsü biten araçlar",
    ],
    neighbors: ["derince-cekici", "kartepe-cekici", "basiskele-cekici", "kocaeli-cekici"],
  },
  {
    slug: 'darica-cekici',
    name: "Darıca",
    district: "Darıca",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Kocaeli',
    intro:
      "Darıca, İstanbul sınırına yakın, sahil ve yoğun konut bölgeleriyle Gebze'ye komşu bir ilçe. Darıca'da çekici, akü takviye ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi ve mesafe nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Bayramoğlu", "Osmangazi", "Nenehatun", "Bağlarbaşı", "Sırasöğütler", "Kazım Karabekir"],
    roads: ["Darıca sahil yolu", "Darıca–Gebze yolu", "D100 (E-5) bağlantısı"],
    situations: [
      "Sahil yolunda yolda kalan araçlar",
      "Yoğun konut bölgelerinde aküsü biten araçlar",
      "Ana caddelerde arıza ve küçük kazalar",
    ],
    neighbors: ["gebze-cekici", "cayirova-cekici", "tuzla-cekici"],
  },
  {
    slug: 'cayirova-cekici',
    name: "Çayırova",
    district: "Çayırova",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Kocaeli',
    intro:
      "Çayırova, Şekerpınar ve Akse çevresindeki lojistik ve sanayi alanlarıyla Gebze ile Tuzla arasında yer alan bir ilçe. Çayırova'da oto çekici ya da kayar kasa çekici gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi ve mesafe nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Akse", "Şekerpınar", "Özgürlük", "Yenimahalle", "Emek", "Cumhuriyet"],
    roads: ["D100 (E-5)", "TEM (Anadolu Otoyolu)", "Şekerpınar bağlantısı"],
    situations: [
      "Lojistik ve sanayi alanlarında arıza yapan araçlar",
      "D100 ve TEM üzerinde arıza ve kaza",
      "Site ve sokakta aküsü biten araçlar",
    ],
    neighbors: ["gebze-cekici", "darica-cekici", "tuzla-cekici"],
  },
  {
    slug: 'dilovasi-cekici',
    name: "Dilovası",
    district: "Dilovası",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Kocaeli',
    intro:
      "Dilovası, organize sanayi bölgesi ve Osmangazi Köprüsü bağlantısıyla Kocaeli'nin önemli sanayi ilçelerinden biri. Dilovası'nda kayar kasa çekici, oto kurtarma ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi ve mesafe nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Tavşancıl", "Diliskelesi", "Çerkeşli", "Köseler", "Demirciler"],
    roads: ["D100 (E-5)", "TEM (Anadolu Otoyolu)", "Osmangazi Köprüsü bağlantısı"],
    situations: [
      "Organize sanayi bölgesinde arıza yapan araçlar",
      "Ağır trafikli bağlantı yollarında yolda kalan araçlar",
      "Otoyolda arıza ve kaza",
    ],
    neighbors: ["gebze-cekici", "korfez-cekici", "cayirova-cekici"],
  },
  {
    slug: 'korfez-cekici',
    name: "Körfez",
    district: "Körfez",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Kocaeli',
    intro:
      "Körfez, Hereke ve Yarımca'yı kapsayan, rafineri ve liman bölgeleriyle körfez kıyısında bir ilçe. Körfez'de oto çekici, oto kurtarıcı ya da lastik değişimi gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi ve mesafe nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Hereke", "Yarımca", "Kirazlıyalı", "Tütünçiftlik", "Güney", "Kuzey"],
    roads: ["D100 (E-5)", "TEM (Anadolu Otoyolu)", "Hereke sahil yolu"],
    situations: [
      "Liman ve sanayi bölgesinde arıza yapan araçlar",
      "D100 üzerinde arıza ve kaza",
      "Sahil kesiminde yolda kalan araçlar",
    ],
    neighbors: ["derince-cekici", "dilovasi-cekici", "izmit-cekici"],
  },
  {
    slug: 'derince-cekici',
    name: "Derince",
    district: "Derince",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Kocaeli',
    intro:
      "Derince, limanı ve İzmit'e bitişik konumuyla körfezin kuzey kıyısında bir ilçe. Derince'de çekici, akü takviye ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi ve mesafe nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Çenedağ", "Yenikent", "Çınarlı", "İbni Sina", "Dumlupınar", "Tahtalı"],
    roads: ["D100 (E-5)", "TEM (Anadolu Otoyolu)", "Derince liman yolu"],
    situations: [
      "Liman çevresinde arıza yapan araçlar",
      "Yokuşlu mahallelerde çalışmayan araçlar",
      "Site ve sokakta aküsü biten araçlar",
    ],
    neighbors: ["izmit-cekici", "korfez-cekici", "kocaeli-cekici"],
  },
  {
    slug: 'golcuk-cekici',
    name: "Gölcük",
    district: "Gölcük",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Kocaeli',
    intro:
      "Gölcük, körfezin güney kıyısında, tersane ve sahil yerleşimleriyle bilinen bir ilçe. Gölcük'te oto çekici, lastik değişimi ya da araç taşıma gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi ve mesafe nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Değirmendere", "Halıdere", "İhsaniye", "Ulaşlı", "Donanma", "Yazlık"],
    roads: ["İzmit–Gölcük sahil yolu", "Gölcük ana caddeleri", "Karamürsel yönü sahil yolu"],
    situations: [
      "Sahil yolunda arıza ve kaza",
      "Yazlık bölgelerinde aküsü biten araçlar",
      "Sanayi ve tersane çevresinde çalışmayan araçlar",
    ],
    neighbors: ["basiskele-cekici", "karamursel-cekici", "izmit-cekici"],
  },
  {
    slug: 'kartepe-cekici',
    name: "Kartepe",
    district: "Kartepe",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Kocaeli',
    intro:
      "Kartepe, Maşukiye ve kayak merkezi yoluyla bilinen, köy ve yayla yollarının da bulunduğu bir ilçe. Kartepe'de oto kurtarıcı, çekici ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi ve mesafe nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Köseköy", "Uzuntarla", "Maşukiye", "Arslanbey", "Suadiye", "Uzunçiftlik"],
    roads: ["D100 (E-5)", "TEM (Anadolu Otoyolu)", "Kartepe kayak merkezi yolu"],
    situations: [
      "Yayla ve kayak merkezi yolunda yolda kalan araçlar",
      "Kışın soğukta aküsü biten araçlar",
      "Köy yollarında lastik patlaması",
    ],
    neighbors: ["izmit-cekici", "basiskele-cekici", "kocaeli-cekici"],
  },
  {
    slug: 'basiskele-cekici',
    name: "Başiskele",
    district: "Başiskele",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Kocaeli',
    intro:
      "Başiskele, körfezin güneydoğusunda, Yuvacık Barajı ve sahil yerleşimleriyle İzmit'e komşu bir ilçe. Başiskele'de akü takviye, oto çekici ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; köprü geçişi ve mesafe nedeniyle varış süresi trafiğe göre değişir.",
    areas: ["Yeniköy", "Kullar", "Bahçecik", "Seymen", "Yuvacık"],
    roads: ["Başiskele sahil yolu", "Yuvacık yolu", "İzmit bağlantı yolları"],
    situations: [
      "Site ve sokakta aküsü biten araçlar",
      "Sahil yolunda arıza ve kaza",
      "Baraj ve köy yollarında yolda kalan araçlar",
    ],
    neighbors: ["izmit-cekici", "kartepe-cekici", "golcuk-cekici"],
  },
  {
    slug: 'karamursel-cekici',
    name: "Karamürsel",
    district: "Karamürsel",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Kocaeli',
    intro:
      "Karamürsel, körfezin güney kıyısında, Yalova yolu üzerinde sahil ve köy yerleşimleri olan bir ilçe. Karamürsel'de çekici, araç taşıma ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun olduğu için varış süresi konuma ve trafiğe göre değişir.",
    areas: ["Karamürsel Merkez", "Ereğli", "Yalakdere", "Kayacık"],
    roads: ["Karamürsel–Yalova yolu", "Karamürsel sahil yolu", "Gölcük bağlantısı"],
    situations: [
      "Sahil yolunda yolda kalan araçlar",
      "Uzun yolda arıza yapan araçlar",
      "Köy yollarında lastik patlaması",
    ],
    neighbors: ["golcuk-cekici", "basiskele-cekici"],
  },
  {
    slug: 'kandira-cekici',
    name: "Kandıra",
    district: "Kandıra",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Kocaeli',
    intro:
      "Kandıra, Kocaeli'nin Karadeniz kıyısındaki, Kerpe ve Kefken gibi sahil köyleriyle bilinen geniş bir ilçe. Kandıra'da oto çekici, lastik değişimi ya da araç taşıma gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun ve kırsal yollar olduğu için varış süresi konuma göre değişir.",
    areas: ["Kandıra Merkez", "Kerpe", "Kefken", "Cebeci", "Bağırganlı"],
    roads: ["Kandıra–İzmit yolu", "Kerpe–Kefken sahil yolu", "Kandıra köy yolları"],
    situations: [
      "Köy yollarında lastik patlaması",
      "Yazlık bölgelerinde aküsü biten araçlar",
      "Uzun yolda arıza yapan araçlar",
    ],
    neighbors: ["izmit-cekici", "kocaeli-cekici"],
  },
  {
    slug: 'tekirdag-cekici',
    name: "Tekirdağ",
    district: "Tekirdağ",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: "Tekirdağ",
    intro:
      "Tekirdağ; Süleymanpaşa merkezi, Çorlu ve Çerkezköy'deki sanayi bölgeleri ve Marmara kıyısındaki yerleşimleriyle İstanbul'un batısında geniş bir il. Tekirdağ'da oto çekici, kayar kasa çekici ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun olduğu için varış süresi konuma göre değişir. Tekirdağ'dan İstanbul'a araç taşıma için de arayabilirsiniz.",
    areas: ["Süleymanpaşa", "Çorlu", "Çerkezköy", "Kapaklı", "Ergene", "Marmaraereğlisi", "Saray"],
    roads: ["D100 (E-5) Çorlu hattı", "TEM (Avrupa Otoyolu)", "Kınalı–Tekirdağ yolu (D110)"],
    situations: [
      "Çorlu ve Çerkezköy sanayi bölgelerinde arıza yapan araçlar",
      "Uzun yolda arıza ya da kaza",
      "Tekirdağ'dan İstanbul'a taşınması gereken araçlar",
    ],
    neighbors: ["silivri-cekici", "catalca-cekici", "buyukcekmece-cekici", "suleymanpasa-cekici", "corlu-cekici", "cerkezkoy-cekici", "kapakli-cekici", "marmaraereglisi-cekici"],
  },
  {
    slug: 'suleymanpasa-cekici',
    name: "Süleymanpaşa",
    district: "Süleymanpaşa",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Tekirdağ',
    intro:
      "Süleymanpaşa, Tekirdağ'ın merkez ilçesi; sahil şeridi, Kumbağ ve Barbaros gibi yazlık bölgeleriyle bilinir. Süleymanpaşa'da oto çekici, akü takviye ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun olduğu için varış süresi konuma ve trafiğe göre değişir.",
    areas: ["Hürriyet", "Aydoğdu", "Ertuğrul", "100. Yıl", "Değirmenaltı", "Kumbağ", "Barbaros"],
    roads: ["Kınalı–Tekirdağ yolu (D110)", "Tekirdağ sahil yolu", "Tekirdağ–Malkara yolu"],
    situations: [
      "Sahil yolunda yolda kalan araçlar",
      "Yazlık bölgelerinde uzun süre bekledikten sonra aküsü biten araçlar",
      "Şehir merkezinde arıza ve küçük kazalar",
    ],
    neighbors: ["tekirdag-cekici", "marmaraereglisi-cekici", "malkara-cekici", "muratli-cekici"],
  },
  {
    slug: 'corlu-cekici',
    name: "Çorlu",
    district: "Çorlu",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Tekirdağ',
    intro:
      "Çorlu, D100 üzerinde, sanayi bölgeleri ve yoğun yerleşimiyle Tekirdağ'ın en kalabalık ilçelerinden biri. Çorlu'da oto çekici, kayar kasa çekici ya da oto kurtarma gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun olduğu için varış süresi konuma ve trafiğe göre değişir. Çorlu'dan İstanbul'a araç taşıma için de arayabilirsiniz.",
    areas: ["Reşadiye", "Kazımiye", "Muhittin", "Hatip", "Şeyhsinan", "Önerler", "Hıdırağa"],
    roads: ["D100 (E-5) Çorlu hattı", "TEM bağlantı yolları", "Çorlu–Çerkezköy yolu"],
    situations: [
      "Sanayi bölgelerinde arıza yapan araçlar",
      "D100 üzerinde arıza ve kaza",
      "Şehir içinde aküsü biten araçlar",
    ],
    neighbors: ["tekirdag-cekici", "cerkezkoy-cekici", "ergene-cekici", "marmaraereglisi-cekici"],
  },
  {
    slug: 'cerkezkoy-cekici',
    name: "Çerkezköy",
    district: "Çerkezköy",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Tekirdağ',
    intro:
      "Çerkezköy, organize sanayi bölgesi ve fabrikalarıyla Tekirdağ'ın önemli sanayi merkezlerinden biri. Çerkezköy'de kayar kasa çekici, oto kurtarıcı ya da akü takviye gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun olduğu için varış süresi konuma ve trafiğe göre değişir.",
    areas: ["Gazi Osman Paşa", "Fatih", "Cumhuriyet", "Kızılpınar", "Veliköy", "Çerkezköy OSB"],
    roads: ["Çorlu–Çerkezköy yolu", "TEM bağlantı yolları", "Çerkezköy–Saray yolu"],
    situations: [
      "Organize sanayi bölgesinde arıza yapan araçlar",
      "Vardiya çıkışlarında yolda kalan araçlar",
      "Site ve sokakta aküsü biten araçlar",
    ],
    neighbors: ["kapakli-cekici", "corlu-cekici", "saray-cekici", "tekirdag-cekici"],
  },
  {
    slug: 'kapakli-cekici',
    name: "Kapaklı",
    district: "Kapaklı",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Tekirdağ',
    intro:
      "Kapaklı, Çerkezköy'e bitişik, sanayi çalışanlarının yoğun yaşadığı hızla büyümüş bir ilçe. Kapaklı'da oto çekici, akü takviye ya da lastik değişimi gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun olduğu için varış süresi konuma ve trafiğe göre değişir.",
    areas: ["Bahçelievler", "İsmet Paşa", "Atatürk", "Karaağaç", "Pınarça"],
    roads: ["Çerkezköy–Kapaklı yolu", "TEM bağlantı yolları", "Kapaklı ana caddeleri"],
    situations: [
      "Yoğun konut bölgelerinde aküsü biten araçlar",
      "Sanayi bağlantı yollarında arıza yapan araçlar",
      "Ana caddelerde arıza ve küçük kazalar",
    ],
    neighbors: ["cerkezkoy-cekici", "saray-cekici", "corlu-cekici"],
  },
  {
    slug: 'ergene-cekici',
    name: "Ergene",
    district: "Ergene",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Tekirdağ',
    intro:
      "Ergene, Çorlu'ya komşu, organize sanayi bölgeleri ve D100 bağlantısıyla sanayinin yoğun olduğu bir ilçe. Ergene'de kayar kasa çekici, oto çekici ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun olduğu için varış süresi konuma ve trafiğe göre değişir.",
    areas: ["Velimeşe", "Ulaş", "Marmaracık", "Misinli", "Vakıflar", "Yeşiltepe"],
    roads: ["D100 (E-5)", "Ergene OSB yolları", "Çorlu bağlantı yolları"],
    situations: [
      "Organize sanayi bölgelerinde arıza yapan araçlar",
      "D100 üzerinde arıza ve kaza",
      "Köy yollarında lastik patlaması",
    ],
    neighbors: ["corlu-cekici", "muratli-cekici", "tekirdag-cekici"],
  },
  {
    slug: 'marmaraereglisi-cekici',
    name: "Marmaraereğlisi",
    district: "Marmaraereğlisi",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Tekirdağ',
    intro:
      "Marmaraereğlisi, Tekirdağ ile Silivri arasında, yazlık siteleri ve sahil yerleşimleriyle bilinen bir ilçe. Marmaraereğlisi'nde yol yardım, akü takviye ya da oto çekici gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun olduğu için varış süresi konuma ve trafiğe göre değişir.",
    areas: ["Marmaraereğlisi Merkez", "Yeniçiftlik", "Sultanköy", "Çeşmeli"],
    roads: ["Kınalı–Tekirdağ yolu (D110)", "Marmaraereğlisi sahil yolu", "Çorlu bağlantısı"],
    situations: [
      "Yazlık sitelerde uzun süre bekledikten sonra aküsü biten araçlar",
      "Sahil yolunda yolda kalan araçlar",
      "D110 üzerinde arıza ve kaza",
    ],
    neighbors: ["silivri-cekici", "suleymanpasa-cekici", "corlu-cekici"],
  },
  {
    slug: 'saray-cekici',
    name: "Saray",
    district: "Saray",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Tekirdağ',
    intro:
      "Saray, Tekirdağ'ın kuzeyinde, Vize yönüne uzanan köy ve tarım alanlarıyla geniş bir ilçe. Saray'da çekici, lastik değişimi ya da araç taşıma gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun olduğu için varış süresi konuma ve trafiğe göre değişir.",
    areas: ["Saray Merkez", "Büyükyoncalı", "Küçükyoncalı"],
    roads: ["Çerkezköy–Saray yolu", "Saray–Vize yolu", "Saray köy yolları"],
    situations: [
      "Köy yollarında lastik patlaması",
      "Uzun yolda arıza yapan araçlar",
      "Tarım alanlarında yolda kalan araçlar",
    ],
    neighbors: ["cerkezkoy-cekici", "kapakli-cekici"],
  },
  {
    slug: 'malkara-cekici',
    name: "Malkara",
    district: "Malkara",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Tekirdağ',
    intro:
      "Malkara, Tekirdağ'ın batısında, Keşan yönüne giden yol üzerinde köy yerleşimleri geniş bir ilçe. Malkara'da oto çekici, araç taşıma ya da yol yardım gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun olduğu için varış süresi konuma ve trafiğe göre değişir.",
    areas: ["Malkara Merkez", "Kozyörük"],
    roads: ["Tekirdağ–Malkara yolu (D110)", "Malkara–Keşan yolu", "Malkara köy yolları"],
    situations: [
      "Uzun yolda arıza yapan araçlar",
      "Köy yollarında lastik patlaması",
      "Tarım alanlarında yolda kalan araçlar",
    ],
    neighbors: ["suleymanpasa-cekici", "hayrabolu-cekici", "sarkoy-cekici"],
  },
  {
    slug: 'muratli-cekici',
    name: "Muratlı",
    district: "Muratlı",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Tekirdağ',
    intro:
      "Muratlı, Tekirdağ ile Çorlu arasında, tarım alanları ve köy yerleşimleri olan bir ilçe. Muratlı'da çekici, oto kurtarma ya da akü takviye gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun olduğu için varış süresi konuma ve trafiğe göre değişir.",
    areas: ["Muratlı Merkez", "Yeşilsırt"],
    roads: ["Tekirdağ–Muratlı yolu", "Çorlu–Muratlı yolu", "Muratlı köy yolları"],
    situations: [
      "Köy yollarında lastik patlaması",
      "Uzun yolda arıza yapan araçlar",
      "Sokakta aküsü biten araçlar",
    ],
    neighbors: ["suleymanpasa-cekici", "corlu-cekici", "ergene-cekici", "hayrabolu-cekici"],
  },
  {
    slug: 'hayrabolu-cekici',
    name: "Hayrabolu",
    district: "Hayrabolu",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Tekirdağ',
    intro:
      "Hayrabolu, Tekirdağ'ın iç kesiminde, tarım alanları ve köy yollarıyla geniş bir ilçe. Hayrabolu'da oto çekici, lastik değişimi ya da araç taşıma gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun olduğu için varış süresi konuma ve trafiğe göre değişir.",
    areas: ["Hayrabolu Merkez"],
    roads: ["Tekirdağ–Hayrabolu yolu", "Hayrabolu köy yolları"],
    situations: [
      "Köy yollarında lastik patlaması",
      "Tarım alanlarında yolda kalan araçlar",
      "Uzun yolda arıza yapan araçlar",
    ],
    neighbors: ["muratli-cekici", "malkara-cekici", "suleymanpasa-cekici"],
  },
  {
    slug: 'sarkoy-cekici',
    name: "Şarköy",
    district: "Şarköy",
    isHome: false,
    updatedAt: '2026-11-30',
    side: 'il-disi',
    province: 'Tekirdağ',
    intro:
      "Şarköy, Marmara kıyısında Mürefte ve Hoşköy gibi bağ ve sahil yerleşimleriyle bilinen bir ilçe. Şarköy'de çekici, yol yardım ya da araç taşıma gerektiğinde Bakırköy merkezimizden ekip yönlendiriyoruz; mesafe uzun olduğu için varış süresi konuma ve trafiğe göre değişir.",
    areas: ["Şarköy Merkez", "Mürefte", "Hoşköy", "Gaziköy"],
    roads: ["Tekirdağ–Şarköy yolu", "Şarköy sahil yolu", "Mürefte yolu"],
    situations: [
      "Sahil yolunda yolda kalan araçlar",
      "Yazlık bölgelerinde aküsü biten araçlar",
      "Virajlı sahil yollarında arıza yapan araçlar",
    ],
    neighbors: ["malkara-cekici", "suleymanpasa-cekici"],
  },
];

export function getRegion(slug: string): RegionItem | undefined {
  return REGIONS.find((region) => region.slug === slug);
}

const BACK_VOWELS = 'aıou';
const FRONT_VOWELS = 'eiöü';
const VOICELESS = 'çfhkpsşt';

/** Turkish locative suffix with vowel and consonant harmony: Bakırköy'de, Florya'da, Fatih'te. */
// Names that end in a possessive suffix take a buffer "n": Kocaeli'nde, Dilovası'nda.
const LOCATIVE_OVERRIDES: Record<string, string> = {
  Kocaeli: "Kocaeli'nde",
  Dilovası: "Dilovası'nda",
  Marmaraereğlisi: "Marmaraereğlisi'nde",
};

export function locative(name: string): string {
  if (LOCATIVE_OVERRIDES[name]) return LOCATIVE_OVERRIDES[name];
  const lower = name.toLocaleLowerCase('tr-TR');
  const consonant = VOICELESS.includes(lower[lower.length - 1]) ? 't' : 'd';
  for (let i = lower.length - 1; i >= 0; i--) {
    if (BACK_VOWELS.includes(lower[i])) return `${name}'${consonant}a`;
    if (FRONT_VOWELS.includes(lower[i])) return `${name}'${consonant}e`;
  }
  return `${name}'${consonant}e`;
}
