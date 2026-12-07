import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useSite } from '../context/SiteContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  classifyAssetStage,
  getProjectDivision,
  getProjectStage,
  stageToneClass,
} from '../utils/mediaStage';

const LEGACY_SERVICE_ALIASES: Record<string, string> = {
  'public-art-and-installations': 'large-scale-sculptural-works',
  'creative-placemaking': 'concept-development-and-ideation',
  'bespoke-artistic-fabrication': 'art-direction-and-creative-consultancy',
  'bwc-prisms': 'art-direction-and-creative-consultancy',
};

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data } = useSite();

  const resolvedSlug = slug ? LEGACY_SERVICE_ALIASES[slug] || slug : undefined;
  const service = data?.services.find((s) => s.slug === resolvedSlug);
  const targetDivision =
    resolvedSlug === 'large-scale-sculptural-works'
      ? 'Sculptures'
      : resolvedSlug === 'architectural-and-large-scale-murals'
        ? 'Murals'
        : resolvedSlug === 'concept-development-and-ideation'
          ? 'Concept Developments'
          : null;
  const relatedProjects = (data?.projects || [])
    .filter((p) => (targetDivision ? getProjectDivision(p) === targetDivision : p.featured))
    .slice(0, 3);

  useDocumentMeta(
    service ? `${service.title} — BINEY WILSON CONSULT` : 'Service — BINEY WILSON CONSULT',
    service?.summary || 'Detailed architectural and visual arts consultancy service.'
  );

  if (!service) {
    return (
      <div className="pt-32 pb-24 bwc-container">
        <p className="font-serif text-3xl text-[#171717] mb-4">Service discipline not found.</p>
        <Link to="/services" className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1B4D38]">
          Return to Services
        </Link>
      </div>
    );
  }

  const bannerStage = classifyAssetStage(service.banner_image);

  return (
    <div className="pt-20 bg-[#F5F3EF] text-[#171717]">
      {/* Large Visual Banner */}
      <section className="relative min-h-[62vh] flex items-end bg-[#0F261D] text-[#F5F3EF] overflow-hidden">
        <SafeImage
          src={service.banner_image}
          alt={service.title}
          priority
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#081510]/90 via-[#0F261D]/45 to-black/25"
        />
        <div className="relative z-10 bwc-container py-16 lg:py-24 space-y-5">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.14em] text-[#D8D0C4] hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Services
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-xs font-sans uppercase tracking-[0.14em]">
            <span className="text-[#D4AF5A] tabular-nums font-semibold">
              Discipline {service.number_index}
            </span>
            <span aria-hidden="true" className="text-[#D8D0C4]/50">
              ·
            </span>
            <span className={stageToneClass(bannerStage, true)}>{bannerStage}</span>
          </div>
          <h1 className="bwc-page-title max-w-4xl text-[#F5F3EF]">{service.title}</h1>
          <p className="font-serif text-lg sm:text-xl text-[#D8D0C4] max-w-2xl leading-relaxed">
            {service.subtitle}
          </p>
        </div>
      </section>

      {/* Description, Applications, Capabilities & Materials */}
      <section className="py-20 sm:py-24 border-b border-[#B8B6B0]/40">
        <div className="bwc-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="bwc-section-heading text-[#171717]">Consultancy Scope</h2>
            <p className="font-serif text-[18px] text-[#171717]/85 leading-[1.75] max-w-[65ch]">
              {service.full_description}
            </p>
            <div className="pt-4">
              <Link
                to={`/commission?category=${encodeURIComponent(service.related_category)}`}
                className="inline-flex items-center gap-2.5 px-7 py-4 text-xs font-semibold tracking-[0.12em] uppercase bg-[#1B4D38] text-[#F5F3EF] border border-[#C9A24D]/45 hover:bg-[#133828] transition-colors"
              >
                Commission This Discipline
                <ArrowRight className="w-4 h-4 text-[#D4AF5A]" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8 bg-[#ECE8E0] p-8 border border-[#B8B6B0]/50">
            <div>
              <h3 className="text-[11px] font-sans font-semibold tracking-[0.18em] uppercase text-[#8F6B1E] mb-3">
                Capabilities &amp; Process
              </h3>
              <ul className="space-y-2 text-sm text-[#171717]/85">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="pb-2 border-b border-[#B8B6B0]/30 last:border-b-0">
                    {cap}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-sans font-semibold tracking-[0.18em] uppercase text-[#8F6B1E] mb-3">
                Applications &amp; Environments
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#171717]/80">
                {service.applications.map((app) => (
                  <li key={app}>· {app}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-sans font-semibold tracking-[0.18em] uppercase text-[#8F6B1E] mb-3">
                Materials &amp; Specifications
              </h3>
              <p className="text-sm text-[#171717]/80 leading-relaxed">
                {service.materials.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Relevant Case Studies */}
      <section className="py-20 sm:py-24">
        <div className="bwc-container space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#B8B6B0]/50 pb-6">
            <div className="space-y-2">
              <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8F6B1E]">
                Selected Works
              </p>
              <h2 className="bwc-section-heading text-[#171717]">
                Illustrative Works in Practice
              </h2>
            </div>
            <Link
              to="/work"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] hover:text-[#1B4D38]"
            >
              Browse All Projects
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {relatedProjects.map((project) => {
              const stage = getProjectStage(project);
              const division = getProjectDivision(project);
              const isCutout = Boolean(project.is_studio_cutout);
              return (
                <article key={project.id} className="group flex flex-col">
                  <Link
                    to={`/work/${project.slug}`}
                    className={`bwc-gallery-card block ${isCutout ? '!bg-[#f6f4f0]' : ''}`}
                  >
                    <SafeImage
                      src={project.hero_image}
                      alt={project.alt_text || project.brief_summary}
                      isStudioCutout={isCutout}
                      className={`bwc-gallery-img ${isCutout ? 'bwc-studio-cutout' : ''}`}
                    />
                  </Link>
                  <div className="pt-4 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-sans uppercase tracking-[0.12em] text-[#171717]/65">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={stageToneClass(stage)}>
                          {division === 'Concept Developments' ? 'Concept Development (CGI)' : stage}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{division}</span>
                        {division === 'Sculptures' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{project.is_public_work ? 'Public Work' : 'Studio / Private'}</span>
                          </>
                        )}
                      </div>
                      <Link
                        to={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#8F6B1E] hover:text-[#1B4D38] shrink-0"
                      >
                        View
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    <p className="font-serif text-[18px] text-[#171717] group-hover:text-[#1B4D38] transition-colors leading-[1.55]">
                      <Link to={`/work/${project.slug}`}>{project.brief_summary}</Link>
                    </p>
                    <p className="text-[13px] font-sans text-[#171717]/70 leading-relaxed">
                      <span className="font-semibold uppercase tracking-[0.08em] text-[#8F6B1E]">
                        Medium:{' '}
                      </span>
                      {project.materials_techniques}
                    </p>
                    <p className="text-xs text-[#171717]/55">{project.location}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
