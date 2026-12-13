import Link from 'next/link';
import { SERVICES_DATA } from '@/data/services';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Heading } from '@/components/ui/Typography';
import { TextLink } from '@/components/ui/TextLink';

export function ServicesSection() {
  return (
    <Section padding="md">
      <Container size="wide">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8 md:mb-12">
          <Heading level="h2" className="max-w-xl text-3xl md:text-4xl">
            Hizmet Alanlarımız
          </Heading>
          <TextLink href="/hizmetler" variant="default" className="text-xs font-semibold uppercase tracking-wider">
            Tüm Hizmet Detayları &rarr;
          </TextLink>
        </div>

        {/* Compact two-column grid: ten services stay scannable on one screen */}
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {SERVICES_DATA.map((service) => (
            <li key={service.id}>
              <Link
                href={`/hizmetler/${service.slug}`}
                className="group flex h-full items-start gap-4 border border-[#E5E5E5] p-5 md:p-6 hover:border-black transition-colors"
              >
                <span className="text-sm font-extrabold text-[#00BF63] pt-0.5 tabular-nums">{service.number}</span>
                <span className="flex-1 min-w-0">
                  <span className="block text-base md:text-lg font-extrabold tracking-tight text-black">
                    {service.title}
                  </span>
                  <span className="block text-sm text-[#555555] leading-relaxed pt-1">
                    {service.shortDescription}
                  </span>
                </span>
                <span className="text-[#00BF63] font-bold group-hover:translate-x-1 transition-transform" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
