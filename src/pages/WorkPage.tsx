import { ArrowUpRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useSite } from '../context/SiteContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { Project } from '../types';
import {
  getProjectDivision,
  getProjectStage,
  stageToneClass,
  type ProjectDivision,
} from '../utils/mediaStage';

type ArchiveDivision = 'All' | ProjectDivision;
type SculptureScope = 'All' | 'Public Works' | 'Studio & Private';

const DIVISION_TABS: ArchiveDivision[] = [
  'All',
  'Sculptures',
  'Murals',
  'Concept Developments',
];

const SCULPTURE_SCOPES: { value: SculptureScope; label: string }[] = [
  { value: 'All', label: 'All Sculptures' },
  { value: 'Public Works', label: 'Public Works' },
  { value: 'Studio & Private', label: 'Studio & Private' },
];

function resolveDivisionParam(rawCat: string | null, rawStage: string | null): ArchiveDivision {
  if (rawStage === 'Concept Development (CGI)') return 'Concept Developments';
  if (rawStage === 'Work in Progress') return 'Sculptures';
  if (!rawCat) return 'All';
  const normalized = rawCat.trim().toLowerCase();
  if (normalized === 'murals') return 'Murals';
  if (normalized === 'concepts' || normalized === 'concept developments') {
    return 'Concept Developments';
  }
  if (
    normalized === 'sculptures' ||
    normalized === 'sculpture' ||
    normalized === 'monumental art' ||
    normalized === 'architectural art' ||
    normalized === 'public art' ||
    normalized === 'experimental works'
  ) {
    return 'Sculptures';
  }
  return 'All';
}

export function WorkPage() {
  useDocumentMeta(
    'Projects — BINEY WILSON CONSULT Archive & Case Studies',
    'Browse completed sculptures (public works and studio editions), large-scale murals, and architectural concept developments.'
  );

  const { data } = useSite();
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedDivision, setSelectedDivision] = useState<ArchiveDivision>(() =>
    resolveDivisionParam(searchParams.get('category'), searchParams.get('stage'))
  );
  const [selectedScope, setSelectedScope] = useState<SculptureScope>(() =>
    searchParams.get('scope') === 'Public Works'
      ? 'Public Works'
      : searchParams.get('scope') === 'Studio & Private'
        ? 'Studio & Private'
        : 'All'
  );

  useEffect(() => {
    const nextDiv = resolveDivisionParam(searchParams.get('category'), searchParams.get('stage'));
    setSelectedDivision(nextDiv);
    const paramScope = searchParams.get('scope');
    if (nextDiv === 'Sculptures' && (paramScope === 'Public Works' || paramScope === 'Studio & Private')) {
      setSelectedScope(paramScope);
    } else {
      setSelectedScope('All');
    }
  }, [searchParams]);

  const projects = data?.projects || [];

  const filteredProjects = useMemo(() => {
    return projects.filter((p: Project) => {
      const div = getProjectDivision(p);
      if (selectedDivision !== 'All' && div !== selectedDivision) {
        return false;
      }
      if (selectedDivision === 'Sculptures') {
        if (selectedScope === 'Public Works') return Boolean(p.is_public_work);
        if (selectedScope === 'Studio & Private') return !p.is_public_work;
      }
      return true;
    });
  }, [projects, selectedDivision, selectedScope]);

  const updateParams = (nextDiv: ArchiveDivision, nextScope: SculptureScope) => {
    const next: Record<string, string> = {};
    if (nextDiv !== 'All') next.category = nextDiv;
    if (nextDiv === 'Sculptures' && nextScope !== 'All') next.scope = nextScope;
    setSearchParams(next);
  };

  return (
    <div className="pt-20 bg-[#F5F3EF] text-[#171717]">
      {/* Page Title */}
      <section className="bg-[#0F261D] text-[#F5F3EF] py-20 lg:py-28 border-b border-[#C9A24D]/25">
        <div className="bwc-container space-y-6">
          <p className="text-[13px] font-sans font-medium tracking-[0.18em] uppercase text-[#D4AF5A]">
            Projects Archive · Biney Wilson Consult
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h1 className="lg:col-span-8 bwc-page-title text-[#F5F3EF]">
              Sculptures, Murals &amp; Concept Developments
            </h1>
            <p className="lg:col-span-4 font-serif text-[17px] text-[#D8D0C4] leading-[1.65]">
              Organised across three project divisions: Sculptures (public works and studio pieces),
              Murals, and architectural Concept Developments.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-[#F5F3EF] border-b border-[#B8B6B0]/45 sticky top-16 z-20">
        <div className="bwc-container py-4 space-y-3">
          <div className="overflow-x-auto">
            <div role="tablist" aria-label="Filter projects by division" className="flex items-center gap-2 min-w-max">
              <span className="text-[13px] font-sans uppercase tracking-[0.12em] text-[#171717]/55 mr-2">
                Division
              </span>
              {DIVISION_TABS.map((division) => {
                const active = selectedDivision === division;
                return (
                  <button
                    key={division}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedDivision(division);
                      const nextScope = division === 'Sculptures' ? selectedScope : 'All';
                      setSelectedScope(nextScope);
                      updateParams(division, nextScope);
                    }}
                    className={`px-4 py-2 text-[13px] font-sans uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#1B4D38] ${
                      active
                        ? 'bg-[#1B4D38] text-[#F5F3EF]'
                        : 'text-[#171717]/75 hover:text-[#171717] hover:bg-[#ECE8E0]'
                    }`}
                  >
                    {division}
                  </button>
                );
              })}
            </div>
          </div>

          {selectedDivision === 'Sculptures' && (
            <div className="overflow-x-auto pt-1 border-t border-[#B8B6B0]/30">
              <div role="tablist" aria-label="Filter sculptures by public or studio scope" className="flex items-center gap-2 min-w-max">
                <span className="text-[13px] font-sans uppercase tracking-[0.12em] text-[#171717]/55 mr-2">
                  Sculpture Type
                </span>
                {SCULPTURE_SCOPES.map((opt) => {
                  const active = selectedScope === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setSelectedScope(opt.value);
                        updateParams('Sculptures', opt.value);
                      }}
                      className={`px-3 py-1.5 text-[13px] font-sans tracking-[0.06em] whitespace-nowrap shrink-0 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-[#1B4D38] ${
                        active
                          ? 'border-[#1B4D38] text-[#1B4D38] font-semibold'
                          : 'border-transparent text-[#171717]/65 hover:text-[#171717]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="bwc-container space-y-12">
          <div className="flex items-baseline justify-between border-b border-[#B8B6B0]/40 pb-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#171717]">
              {selectedDivision === 'All'
                ? 'All Projects'
                : selectedDivision === 'Sculptures' && selectedScope !== 'All'
                  ? `Sculptures · ${selectedScope}`
                  : selectedDivision}
            </h2>
            <span className="text-[14px] font-sans text-[#171717]/60 tabular-nums">
              {filteredProjects.length} {filteredProjects.length === 1 ? 'Work' : 'Works'}
            </span>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="py-20 text-center border border-[#B8B6B0]/45 p-10 space-y-4">
              <p className="font-serif text-3xl text-[#171717]">
                No works match this filter combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDivision('All');
                  setSelectedScope('All');
                  setSearchParams({});
                }}
                className="px-6 py-3 text-xs font-sans font-semibold uppercase tracking-[0.14em] bg-[#1B4D38] text-[#F5F3EF] hover:bg-[#133828]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 lg:gap-x-10 lg:gap-y-16">
              {filteredProjects.map((project) => {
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
                        isCutout
                          ? '!aspect-[4/5] !bg-[#f6f4f0] border border-[#B8B6B0]/30'
                          : project.aspect_ratio === '4/5'
                            ? '!aspect-[4/5]'
                            : ''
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
                        className={`bwc-gallery-img ${isCutout ? 'bwc-studio-cutout' : ''}`}
                      />
                    </Link>

                    <div className="pt-4 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-[13px] font-sans text-[#171717]/65">
                        <div className="flex flex-wrap items-center gap-x-2">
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
                        <ArrowUpRight className="w-4 h-4 text-[#171717]/40 group-hover:text-[#1B4D38] shrink-0 transition-colors" />
                      </div>

                      <p className="font-serif text-[18px] sm:text-[19px] font-normal text-[#171717] group-hover:text-[#1B4D38] transition-colors leading-[1.55]">
                        <Link to={`/work/${project.slug}`}>{project.brief_summary}</Link>
                      </p>

                      <p className="text-[13px] font-sans text-[#171717]/70 leading-relaxed pt-0.5">
                        <span className="font-semibold uppercase tracking-[0.08em] text-[#8F6B1E]">
                          Medium:{' '}
                        </span>
                        {project.materials_techniques}
                      </p>

                      <p className="text-[12px] font-sans text-[#171717]/55">
                        {project.location}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
