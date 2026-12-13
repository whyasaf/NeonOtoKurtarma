import Link from 'next/link';
import { Playfair_Display } from 'next/font/google';
import { SITE_CONFIG } from '@/data/site';
import { REGIONS, type RegionItem } from '@/data/regions';
import { constructMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/Container';
import { TrackedPhoneLink } from '@/components/ui/TrackedPhoneLink';

const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['italic'],
  weight: ['400', '600'],
  display: 'swap',
});

const GROUPS: { key: string; title: string; match: (region: RegionItem) => boolean }[] = [
  { key: 'avrupa', title: 'İstanbul Avrupa Yakası', match: (r) => r.side === 'avrupa' },
  { key: 'anadolu', title: 'İstanbul Anadolu Yakası', match: (r) => r.side === 'anadolu' },
  { key: 'kocaeli', title: 'Kocaeli', match: (r) => r.province === 'Kocaeli' },
  { key: 'tekirdag', title: 'Tekirdağ', match: (r) => r.province === 'Tekirdağ' },
];

// Our base and the province overview pages lead their group; the rest follow the alphabet.
function byPriorityThenName(a: RegionItem, b: RegionItem) {
  const rank = (r: RegionItem) => (r.slug === 'bakirkoy-cekici' || r.name === r.province ? 0 : 1);
  return rank(a) - rank(b) || a.name.localeCompare(b.name, 'tr');
}

export const metadata = constructMetadata({
  title: 'İstanbul Çekici | Tüm İlçelerde 7/24 Oto Çekici – NEON',
  description:
    'NEON Oto Kurtarma hizmet bölgeleri: Bakırköy merkezli, İstanbul\'un tüm ilçeleri ile Kocaeli ve Tekirdağ\'da 7/24 oto çekici ve yol yardım.',
  path: '/hizmet-bolgeleri',
});

export default function HizmetBolgeleriPage() {
  return (
    <main className="bg-white text-black min-h-screen">
      <section className="pt-16 md:pt-24 lg:pt-32 pb-12 md:pb-16 border-b border-[#E5E5E5]">
        <Container size="wide">
          <div className="max-w-4xl space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-black leading-[1.1]">
              İstanbul çekici{' '}
              <span className={`${playfair.className} italic font-normal tracking-normal text-[#00BF63]`}>
                hizmet bölgeleri.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-[#555555] leading-relaxed max-w-2xl font-normal pt-2">
              Bakırköy merkezli olarak İstanbul&apos;un iki yakasında, ayrıca Kocaeli ve Tekirdağ&apos;da 7/24 oto çekici ve oto kurtarma hizmeti veriyoruz. Bulunduğunuz bölgenin sayfasına göz atın.
            </p>
            <TrackedPhoneLink
              location="bolgeler_hero"
              className="inline-block text-2xl font-extrabold text-black hover:text-[#00BF63] transition-colors tracking-tight"
            >
              {SITE_CONFIG.phone}
            </TrackedPhoneLink>
          </div>
        </Container>
      </section>

      {GROUPS.map((group) => (
        <section key={group.key} className="py-10 md:py-16 border-b border-[#E5E5E5] last:border-b-0">
          <Container size="wide">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-black mb-6 md:mb-8">
              {group.title}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {REGIONS.filter((region) => group.match(region) && region.name === region.district)
                .sort(byPriorityThenName)
                .map((region) => {
                const semts = REGIONS.filter((r) => r.district === region.name && r.name !== r.district);
                return (
                  <li key={region.slug} className="border border-[#E5E5E5] p-5 md:p-6 hover:border-black transition-colors">
                    <h3 className="text-lg md:text-xl font-extrabold tracking-tight text-black">
                      <Link href={`/${region.slug}`} className="hover:text-[#00BF63] transition-colors">
                        {region.name} çekici
                      </Link>
                    </h3>
                    {semts.length > 0 ? (
                      <ul className="flex flex-wrap gap-1.5 pt-3">
                        {semts.map((semt) => (
                          <li key={semt.slug}>
                            <Link
                              href={`/${semt.slug}`}
                              className="inline-block border border-[#E5E5E5] px-2 py-0.5 text-[13px] text-[#444444] hover:border-black hover:text-black transition-colors"
                            >
                              {semt.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-[#666666] pt-2">
                        {region.areas.slice(0, 4).join(', ')}
                        {region.areas.length > 4 ? ' ve çevresi' : ''}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>
      ))}
    </main>
  );
}
