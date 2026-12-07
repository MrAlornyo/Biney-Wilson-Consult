import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useSite } from '../context/SiteContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { classifyAssetStage, stageToneClass } from '../utils/mediaStage';

export function ServicesPage() {
  useDocumentMeta(
    'Services — BINEY WILSON CONSULT',
    'Core services: Monumental Sculptural Pieces, Large Scale Murals, Concept Development and Ideation, and Art & Creative Consultancy and Project Management.'
  );

  const { data } = useSite();
  const services = data?.services || [];

  return (
    <div className="pt-20 bg-[#F5F3EF] text-[#171717]">
      <section className="bg-[#0F261D] text-[#F5F3EF] py-20 lg:py-28 border-b border-[#C9A24D]/25">
        <div className="bwc-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-[11px] font-sans font-semibold tracking-[0.22em] uppercase text-[#D4AF5A]">
              Core Services
            </p>
            <h1 className="bwc-page-title text-[#F5F3EF]">
              Core Artistic &amp; Consultancy Services
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="font-serif text-base sm:text-lg text-[#D8D0C4] leading-relaxed max-w-[42ch]">
              Our four core services span monumental sculptural pieces, large-scale murals, concept
              development and ideation, and full art and creative consultancy and project management.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="bwc-container space-y-20">
          {services.map((service, index) => {
            const reverse = index % 2 === 1;
            const stage = classifyAssetStage(service.banner_image);
            return (
              <article
                key={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pb-20 border-b border-[#B8B6B0]/50 last:border-b-0 last:pb-0"
              >
                <figure className={`lg:col-span-6 space-y-3 ${reverse ? 'lg:order-2' : ''}`}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="bwc-gallery-card block group"
                  >
                    <SafeImage
                      src={service.banner_image}
                      alt={service.title}
                      className="bwc-gallery-img"
                    />
                  </Link>
                  <figcaption className="flex items-center justify-between text-[11px] font-sans uppercase tracking-[0.14em] text-[#171717]/65">
                    <span className={stageToneClass(stage)}>{stage}</span>
                    <span className="tabular-nums">Discipline {service.number_index}</span>
                  </figcaption>
                </figure>

                <div className={`lg:col-span-6 flex flex-col justify-between space-y-6 ${reverse ? 'lg:order-1' : ''}`}>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-xs font-sans text-[#8F6B1E] font-semibold tabular-nums">
                      <span>{service.number_index}</span>
                      <span aria-hidden="true">/</span>
                      <span className="uppercase tracking-[0.14em] text-[#171717]/65">
                        Core Service
                      </span>
                    </div>
                    <h2 className="bwc-section-heading text-[#171717]">
                      <Link to={`/services/${service.slug}`} className="hover:text-[#1B4D38] transition-colors">
                        {service.title}
                      </Link>
                    </h2>
                    <p className="text-sm font-medium text-[#171717]/75">{service.subtitle}</p>
                    <p className="font-serif text-[18px] text-[#171717]/85 leading-[1.7] max-w-[60ch]">
                      {service.full_description}
                    </p>

                    <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#B8B6B0]/40">
                      <div>
                        <h3 className="text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-[#8F6B1E] mb-2.5">
                          Applications
                        </h3>
                        <ul className="space-y-1.5 text-sm text-[#171717]/80">
                          {service.applications.slice(0, 5).map((app) => (
                            <li key={app}>· {app}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-[#8F6B1E] mb-2.5">
                          Key Capabilities
                        </h3>
                        <ul className="space-y-1.5 text-sm text-[#171717]/80">
                          {service.capabilities.slice(0, 5).map((cap) => (
                            <li key={cap}>· {cap}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase bg-[#1B4D38] text-[#F5F3EF] hover:bg-[#133828] transition-colors"
                    >
                      Explore Service Scope
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to={`/commission?category=${encodeURIComponent(service.related_category)}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#8F6B1E] hover:text-[#1B4D38] transition-colors"
                    >
                      Discuss a Commission
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
