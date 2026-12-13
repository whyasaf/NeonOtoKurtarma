import { SITE_CONFIG } from '@/data/site';
import { REGIONS, type RegionItem } from '@/data/regions';
import { SERVICE_PAGES } from '@/data/service-pages';
import { GOOGLE_REVIEWS } from '@/data/reviews';

// Plain-text summary for AI assistants (llms.txt convention). Built from the same
// data as the site, so phone numbers, services and regions never drift apart.
export const dynamic = 'force-static';

const GROUPS: { title: string; match: (region: RegionItem) => boolean }[] = [
  { title: 'İstanbul Avrupa Yakası', match: (r) => r.side === 'avrupa' },
  { title: 'İstanbul Anadolu Yakası', match: (r) => r.side === 'anadolu' },
  { title: 'Kocaeli', match: (r) => r.province === 'Kocaeli' },
  { title: 'Tekirdağ', match: (r) => r.province === 'Tekirdağ' },
];

export function GET() {
  const url = (path: string) => `${SITE_CONFIG.domain}${path}`;
  const { location } = SITE_CONFIG;

  const lines = [
    '# NEON Oto Kurtarma',
    '',
    `> Bakırköy (İstanbul) merkezli 7/24 oto çekici, oto kurtarma ve yol yardım hizmeti. İstanbul'un tüm ilçelerine, ayrıca Kocaeli ve Tekirdağ'a hizmet verir. Google Haritalar'daki adı: "Bakırköy Çekici Neon Oto Kurtarıcı".`,
    '',
    '## İletişim',
    '',
    `- Telefon: ${SITE_CONFIG.phone} (ana hat, WhatsApp)`,
    `- İkinci hat: ${SITE_CONFIG.phone2}`,
    `- E-posta: ${SITE_CONFIG.email}`,
    `- Adres: ${location.formattedAddress}`,
    '- Çalışma saatleri: 7 gün 24 saat açık',
    `- Google Haritalar: ${location.googleMapsUrl}`,
    `- Google yorumları: ${GOOGLE_REVIEWS.rating.toFixed(1).replace('.', ',')} puan, ${GOOGLE_REVIEWS.count} yorum`,
    '',
    '## Hizmetler',
    '',
    ...SERVICE_PAGES.map((page) => `- [${page.name}](${url(`/hizmetler/${page.slug}`)}): ${page.summary}`),
    '',
    '## Hizmet bölgeleri',
    '',
    `Tüm bölgeler: ${url('/hizmet-bolgeleri')}`,
    '',
    ...GROUPS.flatMap((group) => [
      `### ${group.title}`,
      '',
      ...REGIONS.filter(group.match).map((region) => `- [${region.name} çekici](${url(`/${region.slug}`)})`),
      '',
    ]),
    '## Diğer sayfalar',
    '',
    `- [Ana sayfa](${url('/')})`,
    `- [Hakkımızda](${url('/hakkimizda')})`,
    `- [Müşteri yorumları](${url('/musteri-yorumlari')})`,
    `- [İletişim](${url('/iletisim')})`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
