import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useSite } from '../context/SiteContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { Project } from '../types';
import { getProjectDivision, getProjectStage, stageToneClass } from '../utils/mediaStage';

const HERO_SLIDES: {
  src: string;
  alt: string;
  caption: string;
  href: string;
  imgClass?: string;
}[] = [
  {
    src: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_12.34.02__1__da981d74.jpeg',
    alt: 'NKUNIM and BINEY WILSON CONSULT architectural emblem and signage across vertical timber cladding',
    caption: 'Biney Wilson Consult · Monumental Sculptures, Large-Scale Murals & Architectural Consultancy',
    href: '/work',
    imgClass: 'object-cover object-[50%_42%]',
  },
  {
    src: '/assets/aistudio/PHOTO-2024-11-20-22-33-50_ab9ab956.webp',
    alt: 'Flower Pot Interchange underpass murals and monumental golden civic sculpture installed in Accra',
    caption: 'Finished Piece · Painted underpass viaduct piers and gilded civic sculptures',
    href: '/work/flower-pot-plaza-column-and-sculpture-ensemble',
  },
  {
    src: '/assets/aistudio/PHOTO-2024-11-24-12-15-34_67049cad.webp',
    alt: 'Flower Pot Underpass featuring golden horn monument, painted viaduct piers, and green civic vessel in Accra',
    caption: 'Finished Piece · Civic sculptures and painted concrete viaduct columns',
    href: '/work/flower-pot-interchange-viaduct-murals',
  },
  {
    src: '/assets/aistudio/PHOTO-2024-11-20-22-33-53_e262aa57.webp',
    alt: 'Viaduct column murals framing monumental green and gold monument at Flower Pot Interchange',
    caption: 'Finished Piece · Architectural column murals framing polychrome composite monument',
    href: '/work/flower-pot-plaza-column-and-sculpture-ensemble',
  },
  {
    src: '/assets/aistudio/PHOTO-2024-11-20-22-33-52_cc880f84.webp',
    alt: 'Full-height figurative column murals across Flower Pot Interchange bridge piers',
    caption: 'Finished Piece · Exterior mineral and acrylic murals across cylindrical flyover piers',
    href: '/work/flower-pot-interchange-viaduct-murals',
  },
  {
    src: '/assets/aistudio/c07-gold-monument-night_f3653ae8.webp',
    alt: 'Illuminated golden sculptural horn beacon rising from carved stone plinth at dusk (Concept Development CGI)',
    caption: 'Concept Development (CGI) · Brushed metallic gold horn atop split granite piers',
    href: '/work/nkunim-golden-horn-monument',
  },
  {
    src: '/assets/aistudio/c09-pool-pavilion-oblique_5634b569.webp',
    alt: 'Sweeping stone civic promenade pavilion surrounding reflection pool and central fountain (Concept Development CGI)',
    caption: 'Concept Development (CGI) · Elevated stone promenade and circular reflection pool',
    href: '/work/circular-fountain-promenade-pavilion',
  },
];

const LANDMARK_MILESTONES = [
  {
    num: '01',
    title: 'Flagstaff House Monument',
    context: 'State & Presidential Precinct',
    href: '/work/14-carved-column-right',
    image: '/assets/aistudio/14-carved-column-right_db235d2f.webp',
    isStudioCutout: true,
  },
  {
    num: '02',
    title: 'African Union (AU) Summit Commission',
    context: 'Diplomatic & Hospitality Suites',
    href: '/work/10-horn-player-bust',
    image: '/assets/aistudio/10-horn-player-bust_b20c983c.webp',
    isStudioCutout: true,
  },
  {
    num: '03',
    title: 'Kwame Nkrumah Memorial Park (KNMP)',
    context: 'National Heritage Landmark',
    href: '/work/12-framed-portrait-relief',
    image: '/assets/aistudio/12-framed-portrait-relief_8e55e68a.webp',
    isStudioCutout: true,
  },
  {
    num: '04',
    title: 'Flower Pot Complex',
    context: 'Civic Corridor Intervention',
    href: '/work/flower-pot-interchange-viaduct-murals',
    image: '/assets/aistudio/PHOTO-2024-11-20-22-33-52_cc880f84.webp',
    isStudioCutout: false,
  },
];

const SELECTED_SLUGS = [
  '12-framed-portrait-relief',
  'flower-pot-interchange-viaduct-murals',
  '15-cocoa-monument',
  '16-green-public-sculpture',
  'flower-pot-civic-retaining-wall-murals',
  '14-carved-column-right',
  'nkunim-golden-horn-monument',
  'nkunim-celestial-globe-gateway',
  'sovereign-gold-lattice-facade',
];

const CORE_SERVICE_SLUGS = [
  'large-scale-sculptural-works',
  'architectural-and-large-scale-murals',
  'concept-development-and-ideation',
  'art-direction-and-creative-consultancy',
];

export function HomePage() {
  useDocumentMeta(
    'BINEY WILSON CONSULT — Monumental Sculpture, Large-Scale Murals & Public Art',
    'Founded in 2001 in Accra by Principal Sculptor Yaw Nkunim. Specialising in monumental sculptural pieces, large-scale murals, concept development, and creative consultancy.'
  );

  const { data } = useSite();
  const company = data?.company;
  const allProjects = data?.projects || [];
  const allServices = data?.services || [];

  const featuredCommission =
    allProjects.find((p) => p.slug === 'flower-pot-plaza-column-and-sculpture-ensemble') ||
    allProjects.find((p) => p.slug === 'flower-pot-interchange-viaduct-murals') ||
    allProjects[0];

  const selectedProjects: Project[] = SELECTED_SLUGS.map((slug) =>
    allProjects.find((p) => p.slug === slug)
  ).filter((p): p is Project => Boolean(p));

  const gridProjects =
    selectedProjects.length >= 6
      ? selectedProjects.slice(0, 9)
      : allProjects.slice(0, 9);

  const featuredServices = CORE_SERVICE_SLUGS.map((slug) =>
    allServices.find((s) => s.slug === slug)
  ).filter((s): s is NonNullable<typeof s> => Boolean(s));

  const servicesToDisplay =
    featuredServices.length > 0 ? featuredServices : allServices.slice(0, 4);

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 30000);
    return () => window.clearInterval(timer);
  }, [activeSlide]);

  const goToNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const goToPrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <div className="bg-[#F5F3EF] text-[#171717]">
      {/* A. Large Opening Image Slideshow (Cross-dissolve every 30s or on click) */}
      <section className="relative min-h-[92vh] w-full flex flex-col justify-end bg-[#0F261D] text-[#F5F3EF] overflow-hidden">
        {/* Stacked Slides with Cinema Dissolve */}
        <div
          onClick={goToNextSlide}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              goToNextSlide();
            } else if (e.key === 'ArrowRight') {
              goToNextSlide();
            } else if (e.key === 'ArrowLeft') {
              goToPrevSlide();
            }
          }}
          aria-label={`Advance homepage gallery slide (currently slide ${activeSlide + 1} of ${HERO_SLIDES.length}: ${currentSlide.caption})`}
          className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D4AF5A]"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={slide.src}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-[opacity,transform] duration-[1800ms] ease-in-out will-change-[opacity,transform] ${
                  isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.015] pointer-events-none'
                }`}
              >
                <SafeImage
                  src={slide.src}
                  alt={slide.alt}
                  priority={idx === 0}
                  className={`w-full h-full ${slide.imgClass || 'object-cover object-center'}`}
                />
              </div>
            );
          })}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#081510]/92 via-[#0F261D]/42 to-black/25 pointer-events-none"
          />
        </div>

        <div className="relative z-10 bwc-container pb-12 sm:pb-16 lg:pb-20 pt-32 pointer-events-none">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-4xl space-y-6 pointer-events-auto">
              {/* Approved Bold BWC Logo Lockup */}
              <div className="flex flex-wrap items-center gap-5">
                <div className="w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 bg-[#0F261D] border border-[#D4AF5A]/75 p-1.5 shrink-0">
                  <img
                    src="/assets/aistudio/Refined_Gold_BWC_Emblem-3_1335cbe7.webp"
                    alt="BINEY WILSON CONSULT Official Emblem"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-1.5">
                  <p className="font-display text-lg sm:text-xl tracking-[0.18em] uppercase text-[#D4AF5A]">
                    BINEY WILSON CONSULT
                  </p>
                  <Link
                    to={currentSlide.href}
                    className="inline-block text-[13px] font-sans uppercase tracking-[0.16em] text-[#D8D0C4]/95 hover:text-[#D4AF5A] transition-colors"
                  >
                    {currentSlide.caption}
                  </Link>
                </div>
              </div>

              <h1 className="bwc-hero-title text-[#F5F3EF]">
                Transforming Spaces. Creating Landmarks.
              </h1>

              <p className="font-serif text-[17px] sm:text-[19px] text-[#D8D0C4] max-w-[65ch] leading-[1.65]">
                Biney Wilson Consult is a Ghanaian sculptural and fine art practice founded in 2001 by
                Principal Sculptor Yaw Nkunim, delivering monumental sculpture, large-scale architectural
                murals, and commissioned public art.
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-sans font-semibold tracking-[0.14em] uppercase bg-[#1B4D38] text-[#F5F3EF] border border-[#D4AF5A]/65 hover:bg-[#133828] transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF5A]"
                >
                  Explore Projects
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/commission"
                  className="inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-[0.14em] uppercase text-[#D4AF5A] border-b border-[#D4AF5A]/70 pb-1 hover:text-white hover:border-white transition-colors"
                >
                  Discuss a Commission
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Slideshow Controls (Click Next / Prev / Indicator Bars) */}
            <div className="pointer-events-auto flex flex-col items-start lg:items-end gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-sans tracking-[0.16em] uppercase text-[#D8D0C4]/80 tabular-nums mr-2">
                  {String(activeSlide + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={goToPrevSlide}
                  aria-label="Previous hero artwork"
                  className="w-11 h-11 inline-flex items-center justify-center bg-[#0F261D]/80 text-[#F5F3EF] border border-[#D4AF5A]/45 hover:bg-[#1B4D38] hover:border-[#D4AF5A] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goToNextSlide}
                  aria-label="Next hero artwork"
                  className="w-11 h-11 inline-flex items-center justify-center bg-[#0F261D]/80 text-[#F5F3EF] border border-[#D4AF5A]/45 hover:bg-[#1B4D38] hover:border-[#D4AF5A] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Homepage gallery slides">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeSlide}
                    aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-1.5 transition-all duration-500 ${
                      idx === activeSlide
                        ? 'w-8 bg-[#D4AF5A]'
                        : 'w-4 bg-[#F5F3EF]/35 hover:bg-[#F5F3EF]/65'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Selected Projects (3 cols desktop / 2 tablet / 1 mobile, 9 works) */}
      <section className="bg-[#F5F3EF] py-20 sm:py-24 lg:py-28 border-b border-[#B8B6B0]/40">
        <div className="bwc-container space-y-12 lg:space-y-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[#B8B6B0]/45 pb-6">
            <div className="space-y-2">
              <p className="text-[13px] font-sans font-medium tracking-[0.16em] uppercase text-[#8F6B1E]">
                Portfolio
              </p>
              <h2 className="bwc-section-heading text-[#171717]">
                Selected Projects &amp; Commissions
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-[0.14em] uppercase text-[#1B4D38] hover:text-[#8F6B1E] transition-colors whitespace-nowrap shrink-0"
            >
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 lg:gap-x-10 lg:gap-y-16">
            {gridProjects.map((project) => {
              const stage = getProjectStage(project);
              const division = getProjectDivision(project);
              const isCutout = Boolean(project.is_studio_cutout);
              const hasResponsiveSet =
                isCutout &&
                Boolean(project.thumbnail_image) &&
                Boolean(project.hero_image) &&
                project.thumbnail_image !== project.hero_image;

              return (
                <article key={project.id} className="group flex flex-col">
                  <Link
                    to={`/work/${project.slug}`}
                    className={`bwc-gallery-card block ${
                      isCutout ? '!bg-[#f6f4f0] border border-[#B8B6B0]/30' : ''
                    }`}
                  >
                    <SafeImage
                      src={isCutout ? project.thumbnail_image || project.hero_image : project.hero_image}
                      srcSet={
                        hasResponsiveSet
                          ? `${project.thumbnail_image} 560w, ${project.hero_image} 1122w`
                          : undefined
                      }
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      alt={project.alt_text || project.brief_summary}
                      fallbackLabel={division}
                      isStudioCutout={isCutout}
                      sourcePhoto={project.source_photo}
                      priorityReview={project.priority_review}
                      className={`bwc-gallery-img ${
                        isCutout
                          ? 'bwc-studio-cutout'
                          : project.aspect_ratio === '4/5'
                            ? '!object-contain bg-[#ECE8E0]'
                            : ''
                      }`}
                    />
                  </Link>

                  <div className="pt-4 space-y-2">
                    <div className="flex flex-wrap items-center gap-x-2 text-[13px] font-sans text-[#171717]/65">
                      <span className={`font-medium ${stageToneClass(stage)}`}>
                        {division === 'Concept Developments' ? 'Concept Development (CGI)' : stage}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{division}</span>
                      {division === 'Sculptures' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className={project.is_public_work ? 'text-[#1B4D38] font-medium' : ''}>
                            {project.is_public_work ? 'Public Work' : 'Studio / Private'}
                          </span>
                        </>
                      )}
                    </div>

                    <p className="font-serif text-[18px] sm:text-[19px] font-normal leading-[1.55] text-[#171717] group-hover:text-[#1B4D38] transition-colors">
                      <Link to={`/work/${project.slug}`}>{project.brief_summary}</Link>
                    </p>

                    <p className="text-[13px] font-sans text-[#171717]/70 leading-relaxed">
                      <span className="font-semibold uppercase tracking-[0.08em] text-[#8F6B1E]">
                        Medium:{' '}
                      </span>
                      {project.materials_techniques}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* C. Featured Commission (Wide Spread) */}
      {featuredCommission && (
        <section className="bg-[#ECE8E0]/45 py-20 sm:py-24 lg:py-28 border-b border-[#B8B6B0]/40">
          <div className="bwc-container space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#B8B6B0]/45 pb-6">
              <div className="space-y-1.5">
                <p className="text-[13px] font-sans font-medium tracking-[0.16em] uppercase text-[#8F6B1E]">
                  Featured Commission
                </p>
                <h2 className="bwc-section-heading text-[#171717]">
                  Installed Public Art &amp; Mural Ensemble
                </h2>
              </div>
              <Link
                to={`/work/${featuredCommission.slug}`}
                className="inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-[0.14em] uppercase text-[#1B4D38] hover:text-[#8F6B1E] transition-colors whitespace-nowrap shrink-0"
              >
                Read Dossier
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-8">
                <Link
                  to={`/work/${featuredCommission.slug}`}
                  className="bwc-gallery-card !aspect-[16/9] block"
                >
                  <SafeImage
                    src="/assets/aistudio/PHOTO-2024-11-24-12-15-34_67049cad.webp"
                    alt="Flower Pot Complex roundabout public sculptures and underpass viaduct column murals"
                    className="bwc-gallery-img"
                  />
                </Link>
              </div>

              <div className="lg:col-span-4 space-y-6 pt-1">
                <div className="text-[13px] font-sans uppercase tracking-[0.1em] text-[#171717]/65 space-y-1">
                  <p className="text-[#1B4D38] font-medium">
                    {getProjectStage(featuredCommission)} · {featuredCommission.category}
                  </p>
                  <p>{featuredCommission.location}</p>
                </div>

                <p className="font-serif text-[17px] sm:text-[18px] text-[#171717]/85 leading-[1.7] max-w-[60ch]">
                  {featuredCommission.brief_summary}
                </p>

                <dl className="border-t border-[#B8B6B0]/45 divide-y divide-[#B8B6B0]/35 text-[14px] font-sans">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#171717]/60 shrink-0">Medium</dt>
                    <dd className="text-right text-[#171717]">
                      {featuredCommission.materials_techniques}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#171717]/60 shrink-0">Client</dt>
                    <dd className="text-right text-[#171717] font-medium">
                      {featuredCommission.client_institution}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#171717]/60 shrink-0">Status</dt>
                    <dd className="text-right text-[#1B4D38] font-medium">
                      Installed on Site
                    </dd>
                  </div>
                </dl>

                <div className="pt-2">
                  <Link
                    to={`/work/${featuredCommission.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-sans font-semibold tracking-[0.14em] uppercase bg-[#1B4D38] text-[#F5F3EF] hover:bg-[#133828] transition-colors"
                  >
                    View Full Case Study
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* D. Services (Editorial Practice Disciplines) */}
      <section className="bg-[#F5F3EF] py-20 sm:py-24 lg:py-28 border-b border-[#B8B6B0]/40">
        <div className="bwc-container space-y-12 lg:space-y-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[#B8B6B0]/45 pb-6">
            <div className="space-y-2 max-w-[65ch]">
              <p className="text-[13px] font-sans font-medium tracking-[0.16em] uppercase text-[#8F6B1E]">
                Core Services
              </p>
              <h2 className="bwc-section-heading text-[#171717]">
                Monumental Sculptural Pieces, Large-Scale Murals, Concept Development &amp; Art Consultancy
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-[0.14em] uppercase text-[#1B4D38] hover:text-[#8F6B1E] transition-colors whitespace-nowrap shrink-0"
            >
              All Consultancy Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14 lg:gap-x-12 lg:gap-y-16">
            {servicesToDisplay.map((service) => (
              <article key={service.id} className="group flex flex-col space-y-4">
                <Link to={`/services/${service.slug}`} className="bwc-gallery-card block">
                  <SafeImage
                    src={service.banner_image}
                    alt={service.title}
                    className="bwc-gallery-img"
                  />
                </Link>
                <div className="space-y-2 pt-1 max-w-[62ch]">
                  <p className="text-[13px] font-sans uppercase tracking-[0.1em] text-[#8F6B1E] tabular-nums">
                    Discipline {service.number_index}
                  </p>
                  <h3 className="font-serif text-[24px] sm:text-[26px] font-normal text-[#171717] group-hover:text-[#1B4D38] transition-colors">
                    <Link to={`/services/${service.slug}`}>{service.title}</Link>
                  </h3>
                  <p className="font-serif text-[17px] text-[#171717]/75 leading-[1.65]">
                    {service.summary}
                  </p>
                  <div className="pt-1">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold uppercase tracking-[0.12em] text-[#1B4D38] hover:text-[#8F6B1E] transition-colors"
                    >
                      Explore Scope
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E. Studio & Process (Distinctive Matte Green & Gold Section + Landmark Milestones) */}
      <section className="bg-[#0F261D] text-[#F5F3EF] py-20 sm:py-24 lg:py-28">
        <div className="bwc-container space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-[13px] font-sans font-medium tracking-[0.18em] uppercase text-[#D4AF5A]">
                Studio &amp; Process · Est. 2001
              </p>
              <h2 className="bwc-section-heading text-[#F5F3EF]">
                Concept Development, Material Craft &amp; Site Delivery
              </h2>
              <p className="font-serif text-[17px] sm:text-[18px] text-[#D8D0C4] leading-[1.7] max-w-[60ch]">
                Every monument, mural, and institutional installation is produced through a disciplined
                four-stage workflow—from concept &amp; feasibility and structural engineering in our
                Accra studio to workshop fabrication, site rigging, and final handover.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Link
                  to="/approach"
                  className="inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-[0.14em] uppercase text-[#D4AF5A] border-b border-[#D4AF5A]/65 pb-1 hover:text-white hover:border-white transition-colors"
                >
                  Explore Studio Methodology
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/work?stage=Work%20in%20Progress"
                  className="inline-flex items-center gap-2 text-xs font-sans font-medium tracking-[0.12em] uppercase text-[#D8D0C4] hover:text-[#D4AF5A] transition-colors"
                >
                  Workshop Documentation
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
              <figure className="space-y-2.5 sm:col-span-2">
                <div className="overflow-hidden bg-[#133828]">
                  <SafeImage
                    src="/assets/aistudio/Workers_shaping_an_unfinished_plaster_monument-9_5cb3eb4c.webp"
                    alt="Work in Progress: Sculptors and fabricators shaping a full-scale plaster monument outdoors"
                    className="w-full aspect-[16/9] object-cover"
                  />
                </div>
                <figcaption className="text-[13px] font-sans text-[#D8D0C4]/80">
                  Work in Progress · Full-scale plaster armature sculpting in the fabrication yard.
                </figcaption>
              </figure>

              <figure className="space-y-2.5">
                <div className="overflow-hidden bg-[#133828]">
                  <SafeImage
                    src="/assets/aistudio/Split_cocoa-pod_moulds_in_the_workshop-7_0bd1c40a.webp"
                    alt="Work in Progress: Split cocoa-pod casting moulds inside the workshop"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
                <figcaption className="text-[13px] font-sans text-[#D8D0C4]/80">
                  Work in Progress · Multi-section piece moulds prepared for monumental casting.
                </figcaption>
              </figure>

              <figure className="space-y-2.5">
                <div className="overflow-hidden bg-[#133828]">
                  <SafeImage
                    src="/assets/aistudio/Craftsman_shaping_a_plaster_form-6_acb5391f.webp"
                    alt="Work in Progress: Artisan surface finishing an organic plaster sculpture"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
                <figcaption className="text-[13px] font-sans text-[#D8D0C4]/80">
                  Work in Progress · Studio hand-finishing prior to final architectural surface sealing.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Clickable Selected Landmarks Strip (Preserving Hover Slide & Reveal) */}
          <div className="pt-16 border-t border-[#C9A24D]/25 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <p className="text-[13px] font-sans font-medium tracking-[0.16em] uppercase text-[#D4AF5A]">
                Selected Milestones &amp; Landmarks
              </p>
              <span className="text-[13px] font-sans text-[#D8D0C4]/70">
                Hover to preview · Select to open project
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#C9A24D]/25 border border-[#C9A24D]/25">
              {LANDMARK_MILESTONES.map((item) => (
                <Link
                  key={item.num}
                  to={item.href}
                  aria-label={`${item.num} ${item.title} — ${item.context}`}
                  className="group relative block bg-[#133828] min-h-[280px] sm:min-h-[300px] overflow-hidden focus-visible:outline-2 focus-visible:outline-[#D4AF5A]"
                >
                  <div className="relative z-10 h-full p-6 flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full group-hover:opacity-0 group-focus-visible:-translate-y-full group-focus-visible:opacity-0">
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-[13px] text-[#D4AF5A] tabular-nums">
                        {item.num}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#D4AF5A]/80" />
                    </div>
                    <div className="space-y-2 pt-8">
                      <h3 className="font-serif text-[22px] font-normal text-[#F5F3EF] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[13px] uppercase tracking-[0.08em] text-[#D8D0C4]/75">
                        {item.context}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`absolute inset-0 z-20 translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 ${
                      item.isStudioCutout ? 'bg-[#f6f4f0]' : 'bg-[#0F261D]'
                    }`}
                  >
                    <SafeImage
                      src={item.image}
                      alt={`${item.title} — ${item.context}`}
                      fallbackLabel={item.title}
                      isStudioCutout={item.isStudioCutout}
                      className={`w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${
                        item.isStudioCutout ? 'object-contain p-4 pb-16' : 'object-cover'
                      }`}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081510]/95 via-[#081510]/75 to-transparent px-5 py-4 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[12px] font-sans uppercase tracking-[0.12em] text-[#D4AF5A]">
                          {item.num} · {item.context}
                        </p>
                        <p className="font-serif text-base text-[#F5F3EF] truncate">
                          {item.title}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#D4AF5A] shrink-0" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* F. Commission Enquiry */}
      <section className="bg-[#F5F3EF] py-20 sm:py-24 lg:py-28">
        <div className="bwc-container flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="space-y-4 max-w-[65ch]">
            <p className="text-[13px] font-sans font-medium tracking-[0.18em] uppercase text-[#8F6B1E]">
              Commission Enquiry
            </p>
            <h2 className="bwc-section-heading text-[#171717]">
              Discuss a Sculpture, Mural or Public Art Commission
            </h2>
            <p className="font-serif text-[17px] sm:text-[18px] text-[#171717]/80 leading-[1.7]">
              Biney Wilson Consult collaborates with public institutions, architects, property
              developers, corporations, and private collectors. Share early project specifications
              or request a studio consultation directly.
            </p>
            <p className="text-[14px] font-sans text-[#171717]/65 tabular-nums flex flex-wrap items-center gap-x-2 gap-y-1">
              {(company?.email || 'yawnkunim@ymail.com | alornyobright28@gmail.com')
                .split('|')
                .map((item) => item.trim())
                .filter(Boolean)
                .map((addr, idx) => (
                  <span key={addr} className="inline-flex items-center gap-2">
                    {idx > 0 && <span className="text-[#171717]/40" aria-hidden="true">|</span>}
                    <a
                      href={`mailto:${addr}`}
                      className="text-[#1B4D38] font-medium hover:underline underline-offset-4"
                    >
                      {addr}
                    </a>
                  </span>
                ))}
              <span aria-hidden="true">·</span>
              <span>{company?.telephone || '+233 (0) 24 894 4657 | +233 (0) 59 207 6889'}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 shrink-0">
            <Link
              to="/commission"
              className="inline-flex items-center gap-2.5 px-8 py-4 text-xs font-sans font-semibold tracking-[0.14em] uppercase bg-[#1B4D38] text-[#F5F3EF] hover:bg-[#133828] transition-colors"
            >
              Discuss a Commission
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-[0.14em] uppercase text-[#1B4D38] border-b border-[#1B4D38] pb-1 hover:text-[#8F6B1E] hover:border-[#8F6B1E] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
