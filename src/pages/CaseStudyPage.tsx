import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { Lightbox } from '../components/Lightbox';
import { SafeImage } from '../components/SafeImage';
import { useSite } from '../context/SiteContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  classifyAssetStage,
  getProjectDivision,
  getProjectStage,
  stageToneClass,
} from '../utils/mediaStage';

export function CaseStudyPage() {
  const { slug } = useParams();
  const { data } = useSite();
  const projects = data?.projects || [];
  const project = projects.find((p) => p.slug === slug);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setSelectedIndex(0);
    setLightboxIndex(null);
  }, [slug]);

  const division = project ? getProjectDivision(project) : 'Sculptures';

  useDocumentMeta(
    project
      ? `${division} · ${getProjectStage(project)} — BINEY WILSON CONSULT`
      : 'Project — BINEY WILSON CONSULT',
    project?.brief_summary || 'Monumental sculpture, architectural mural, and public art commission by BINEY WILSON CONSULT.'
  );

  if (!project) {
    return (
      <div className="pt-32 pb-24 bwc-container">
        <p className="font-serif text-3xl text-[#171717] mb-4">Project dossier not found.</p>
        <Link
          to="/work"
          className="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[#1B4D38]"
        >
          Return to Projects
        </Link>
      </div>
    );
  }

  const isCutout = Boolean(project.is_studio_cutout);
  const stage = getProjectStage(project);

  const allImages = Array.from(
    new Set(
      [
        project.hero_image,
        ...(project.gallery_images || []),
        ...(project.behind_the_scenes_images || []),
      ].filter(Boolean)
    )
  );

  const activeImg = allImages[selectedIndex] || project.hero_image;
  const activePlateStage = classifyAssetStage(activeImg);
  const renderContain = isCutout && activePlateStage === 'Finished Piece';

  const hasResponsivePrimary =
    isCutout &&
    selectedIndex === 0 &&
    Boolean(project.thumbnail_image) &&
    Boolean(project.hero_image) &&
    project.thumbnail_image !== project.hero_image;

  const narrativeSections = [
    { index: '01', label: 'Project Context', body: project.background },
    { index: '02', label: 'Creative Brief', body: project.creative_brief },
    { index: '03', label: 'Artistic Concept', body: project.artistic_concept },
    { index: '04', label: 'Design Development', body: project.design_development },
    { index: '05', label: 'Materials & Craft', body: project.materials_techniques },
    { index: '06', label: 'Fabrication & Execution', body: project.fabrication_execution },
    { index: '07', label: 'Installation', body: project.installation_process },
    { index: '08', label: 'Final Outcome', body: project.final_work },
  ].filter((sec) => Boolean(sec.body));

  const relatedProjects = projects
    .filter((p) => p.slug !== project.slug && getProjectDivision(p) === division)
    .slice(0, 3);

  const relatedFallback =
    relatedProjects.length > 0
      ? relatedProjects
      : projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div className="pt-20 bg-[#F5F3EF] text-[#171717]">
      {/* Top Return Navigation */}
      <div className="border-b border-[#B8B6B0]/35 py-4">
        <div className="bwc-container flex items-center justify-between gap-4">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.14em] text-[#171717]/75 hover:text-[#1B4D38] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Projects
          </Link>
          <span className={`text-xs font-sans uppercase tracking-[0.12em] font-medium ${stageToneClass(stage)}`}>
            {division === 'Concept Developments' ? 'Concept Development (CGI)' : `${stage} · ${division}`}
            {division === 'Sculptures'
              ? ` · ${project.is_public_work ? 'Public Work' : 'Studio / Private'}`
              : ''}
          </span>
        </div>
      </div>

      {/* Gallery Detail Stage: 2/3 Artwork Viewer + 1/3 Information Column on Desktop */}
      <section className="py-12 sm:py-16 lg:py-20 border-b border-[#B8B6B0]/40">
        <div className="bwc-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left / Top: Large Primary Artwork Viewer (8 cols = ~67%) */}
          <div className="lg:col-span-8 space-y-4">
            <div
              className={`relative overflow-hidden border border-[#B8B6B0]/30 ${
                renderContain ? 'bg-[#f6f4f0]' : 'bg-[#ECE8E0]'
              }`}
            >
              <SafeImage
                src={activeImg}
                srcSet={
                  hasResponsivePrimary
                    ? `${project.thumbnail_image} 560w, ${project.hero_image} 1122w`
                    : undefined
                }
                sizes="(max-width: 1024px) 100vw, 66vw"
                alt={project.alt_text || `${project.brief_summary} (${activePlateStage})`}
                fallbackLabel={project.category}
                isStudioCutout={renderContain}
                sourcePhoto={project.source_photo}
                priorityReview={project.priority_review}
                priority
                className={`w-full ${
                  renderContain
                    ? 'aspect-[4/3] sm:aspect-[5/4] object-contain p-6 sm:p-10'
                    : project.aspect_ratio === '4/5'
                      ? 'aspect-[4/5] max-h-[720px] object-contain mx-auto'
                      : 'aspect-[16/10] object-cover'
                }`}
              />

              {allImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) => (prev - 1 + allImages.length) % allImages.length)
                    }
                    aria-label="Previous project image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-[#0F261D]/85 text-[#F5F3EF] border border-[#D4AF5A]/50 hover:bg-[#1B4D38] transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF5A]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((prev) => (prev + 1) % allImages.length)}
                    aria-label="Next project image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-[#0F261D]/85 text-[#F5F3EF] border border-[#D4AF5A]/50 hover:bg-[#1B4D38] transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF5A]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption + Fullscreen Trigger */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <p className="text-[14px] font-sans text-[#171717]/75">
                <span className={`font-medium ${stageToneClass(activePlateStage)}`}>
                  {activePlateStage}
                </span>
                {' · '}
                <span className="tabular-nums">
                  Fig. {String(selectedIndex + 1).padStart(2, '0')} of{' '}
                  {String(allImages.length).padStart(2, '0')}
                </span>
                {` · Medium: ${project.materials_techniques}`}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(selectedIndex)}
                className="inline-flex items-center gap-2 self-start sm:self-auto text-xs font-sans font-semibold uppercase tracking-[0.12em] text-[#1B4D38] hover:text-[#8F6B1E] transition-colors"
              >
                <Expand className="w-3.5 h-3.5" />
                Fullscreen Viewer
              </button>
            </div>

            {/* Thumbnail Strip */}
            {allImages.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pt-2 pb-1">
                {allImages.map((imgUrl, idx) => {
                  const thumbStage = classifyAssetStage(imgUrl);
                  const thumbCutout = isCutout && thumbStage === 'Finished Piece';
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`Select Fig. ${idx + 1} (${thumbStage})`}
                      className={`w-20 h-16 shrink-0 overflow-hidden border transition-opacity ${
                        thumbCutout ? 'bg-[#f6f4f0] p-1' : 'bg-[#ECE8E0]'
                      } ${
                        active
                          ? 'border-[#1B4D38] ring-1 ring-[#1B4D38] opacity-100'
                          : 'border-[#B8B6B0]/50 opacity-65 hover:opacity-100'
                      }`}
                    >
                      <SafeImage
                        src={imgUrl}
                        alt={`Thumbnail ${idx + 1}`}
                        className={`w-full h-full ${thumbCutout ? 'object-contain' : 'object-cover'}`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right / Below on Mobile: Quieter Information Column (4 cols = ~33%) */}
          <aside className="lg:col-span-4 space-y-7">
            <div className="space-y-3">
              <p className={`text-[13px] font-sans font-semibold uppercase tracking-[0.14em] ${stageToneClass(stage)}`}>
                {division === 'Concept Developments' ? 'Concept Development (CGI)' : `${stage} · ${division}`}
                {division === 'Sculptures'
                  ? ` · ${project.is_public_work ? 'Public Work' : 'Studio / Private'}`
                  : ''}
              </p>
              <h1 className="font-serif text-2xl sm:text-[28px] font-normal leading-[1.4] text-[#171717]">
                {project.brief_summary}
              </h1>
            </div>

            <div className="bg-[#ECE8E0] p-4 border-l-2 border-[#C9A24D] space-y-1">
              <p className="text-[11px] font-sans font-semibold uppercase tracking-[0.16em] text-[#8F6B1E]">
                Medium
              </p>
              <p className="text-[15px] font-sans text-[#171717] leading-relaxed">
                {project.materials_techniques}
              </p>
            </div>

            <dl className="border-t border-b border-[#B8B6B0]/45 divide-y divide-[#B8B6B0]/35 text-[14px] font-sans">
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#171717]/60">Division</dt>
                <dd className="text-right text-[#171717] font-medium">{division}</dd>
              </div>
              {division === 'Sculptures' && (
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-[#171717]/60">Classification</dt>
                  <dd className="text-right text-[#1B4D38] font-medium">
                    {project.is_public_work ? 'Public Work' : 'Studio / Private'}
                  </dd>
                </div>
              )}
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#171717]/60">Client</dt>
                <dd className="text-right text-[#171717]">{project.client_institution}</dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#171717]/60">Location</dt>
                <dd className="text-right text-[#171717]">{project.location}</dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-[#171717]/60">Status / Year</dt>
                <dd className="text-right text-[#171717]">{project.year}</dd>
              </div>
            </dl>

            <div className="pt-1">
              <Link
                to={`/commission?category=${encodeURIComponent(project.category)}`}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-xs font-sans font-semibold uppercase tracking-[0.14em] bg-[#1B4D38] text-[#F5F3EF] hover:bg-[#133828] transition-colors"
              >
                Discuss a Commission
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Editorial Monograph Text */}
      <section className="py-16 sm:py-20 lg:py-24 border-b border-[#B8B6B0]/40">
        <div className="bwc-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[13px] font-sans font-medium tracking-[0.16em] uppercase text-[#8F6B1E]">
              Commission Dossier
            </p>
            <h2 className="bwc-section-heading text-[#171717]">
              Material, Context &amp; Execution
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#B8B6B0]/40 border-t border-b border-[#B8B6B0]/40">
            {narrativeSections.map((sec) => (
              <div key={sec.index} className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-4 space-y-1">
                  <span className="text-xs font-sans font-medium text-[#8F6B1E] tabular-nums">
                    {sec.index}
                  </span>
                  <h3 className="font-serif text-[22px] font-normal text-[#171717]">
                    {sec.label}
                  </h3>
                </div>
                <div className="sm:col-span-8">
                  <p className="font-serif text-[17px] text-[#171717]/80 leading-[1.7] max-w-[65ch] whitespace-pre-line">
                    {sec.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After Visual Comparison when available */}
      {project.before_image && project.after_image && (
        <section className="bg-[#ECE8E0]/45 py-16 sm:py-20 border-b border-[#B8B6B0]/40">
          <div className="bwc-container space-y-6">
            <div className="space-y-1.5">
              <p className="text-[13px] font-sans font-medium tracking-[0.16em] uppercase text-[#8F6B1E]">
                Process &amp; Concept Comparison
              </p>
              <h2 className="bwc-section-heading text-[#171717]">
                Workshop Fabrication vs. Concept Study
              </h2>
            </div>
            <BeforeAfterSlider
              beforeImage={project.before_image}
              afterImage={project.after_image}
              beforeLabel={classifyAssetStage(project.before_image)}
              afterLabel={classifyAssetStage(project.after_image)}
            />
          </div>
        </section>
      )}

      {/* Embedded Video if configured */}
      {project.video_url && (
        <section className="py-16 border-b border-[#B8B6B0]/40">
          <div className="bwc-container space-y-4">
            <h2 className="bwc-section-heading text-[#171717]">Commission Documentation Film</h2>
            <div className="aspect-video bg-[#171717] overflow-hidden border border-[#B8B6B0]/40">
              {project.video_url.includes('youtube.com') || project.video_url.includes('vimeo.com') ? (
                <iframe
                  src={project.video_url}
                  title={`${project.category} documentation film`}
                  className="w-full h-full"
                  allowFullScreen
                />
              ) : (
                <video src={project.video_url} controls className="w-full h-full object-cover" />
              )}
            </div>
          </div>
        </section>
      )}

      {/* Related Projects */}
      {relatedFallback.length > 0 && (
        <section className="bg-[#F5F3EF] py-20 lg:py-24">
          <div className="bwc-container space-y-10">
            <div className="flex items-end justify-between gap-4 border-b border-[#B8B6B0]/45 pb-6">
              <div className="space-y-1.5">
                <p className="text-[13px] font-sans font-medium tracking-[0.16em] uppercase text-[#8F6B1E]">
                  Further Reading
                </p>
                <h2 className="bwc-section-heading text-[#171717]">Related Projects</h2>
              </div>
              <Link
                to="/work"
                className="text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[#1B4D38] hover:text-[#8F6B1E]"
              >
                All Projects
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {relatedFallback.map((rel) => {
                const relStage = getProjectStage(rel);
                const relDivision = getProjectDivision(rel);
                const relCutout = Boolean(rel.is_studio_cutout);
                return (
                  <article key={rel.id} className="group flex flex-col">
                    <Link
                      to={`/work/${rel.slug}`}
                      className={`bwc-gallery-card block ${
                        relCutout ? '!bg-[#f6f4f0] border border-[#B8B6B0]/30' : ''
                      }`}
                    >
                      <SafeImage
                        src={relCutout ? rel.thumbnail_image || rel.hero_image : rel.hero_image}
                        alt={rel.alt_text || rel.brief_summary}
                        isStudioCutout={relCutout}
                        className={`bwc-gallery-img ${relCutout ? 'bwc-studio-cutout' : ''}`}
                      />
                    </Link>
                    <div className="pt-4 space-y-1.5">
                      <p className="text-[13px] font-sans text-[#171717]/60">
                        <span className={`font-medium ${stageToneClass(relStage)}`}>
                          {relDivision === 'Concept Developments' ? 'Concept Development (CGI)' : relStage}
                        </span>
                        {' · '}
                        {relDivision}
                        {relDivision === 'Sculptures'
                          ? ` · ${rel.is_public_work ? 'Public Work' : 'Studio / Private'}`
                          : ''}
                      </p>
                      <p className="font-serif text-[17px] font-normal leading-[1.5] text-[#171717] group-hover:text-[#1B4D38] transition-colors line-clamp-3">
                        <Link to={`/work/${rel.slug}`}>{rel.brief_summary}</Link>
                      </p>
                      <p className="text-[12px] font-sans text-[#171717]/65">
                        <span className="font-semibold uppercase tracking-[0.08em] text-[#8F6B1E]">
                          Medium:{' '}
                        </span>
                        {rel.materials_techniques}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <Lightbox
        images={allImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        title={project.materials_techniques}
        isStudioCutout={isCutout}
      />
    </div>
  );
}
