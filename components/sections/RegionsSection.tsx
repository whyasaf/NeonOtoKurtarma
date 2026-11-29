import Link from 'next/link';
import { getRegion, type RegionItem } from '@/data/regions';

// Base and nearby districts shown on the home page; the full list lives on /hizmet-bolgeleri.
const FEATURED = [
  'bakirkoy-cekici',
  'atakoy-cekici',
  'florya-cekici',
  'yesilkoy-cekici',
  'zeytinburnu-cekici',
  'bahcelievler-cekici',
  'gungoren-cekici',
  'bagcilar-cekici',
  'esenler-cekici',
  'kucukcekmece-cekici',
  'avcilar-cekici',
  'basaksehir-cekici',
  'esenyurt-cekici',
  'fatih-cekici',
  'besiktas-cekici',
  'kadikoy-cekici',
]
  .map((slug) => getRegion(slug))
  .filter((region): region is RegionItem => Boolean(region));
import { Container } from '@/components/ui/Container';

export function RegionsSection() {
  return (
    <section className="py-10 md:py-20 border-t border-[#E5E5E5]">
      <Container size="wide">
        <div className="max-w-xl mb-8">
          <p className="text-xs font-semibold tracking-widest text-[#666666] uppercase mb-3">
            HİZMET BÖLGELERİ
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-black">
            İstanbul&apos;un her yerinde 7/24 oto çekici ve yol yardım
          </h2>
        </div>
        <ul className="flex flex-wrap gap-2 md:gap-3">
          {FEATURED.map((region) => (
            <li key={region.slug}>
              <Link
                href={`/${region.slug}`}
                className="inline-block text-xs md:text-sm font-bold border border-black px-3 md:px-4 py-2 hover:bg-black hover:text-white transition-colors"
              >
                {region.name} çekici
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/hizmet-bolgeleri"
              className="inline-block text-xs md:text-sm font-bold text-[#00BF63] px-3 md:px-4 py-2 hover:text-black transition-colors"
            >
              Tüm hizmet bölgeleri &rarr;
            </Link>
          </li>
        </ul>
      </Container>
    </section>
  );
}
