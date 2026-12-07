import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useSite } from '../context/SiteContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const CORE_PRACTICE_AREAS = [
  {
    code: '01',
    title: 'Monumental Sculptural Pieces',
    detail:
      'Large-scale outdoor sculptures, commemorative monuments, and civic installations designed, engineered, and fabricated to anchor public and architectural landmarks.',
  },
  {
    code: '02',
    title: 'Large Scale Murals',
    detail:
      'Expansive exterior viaduct, facade, retaining-wall, and interior architectural murals crafted to energise civic corridors, institutions, and commercial environments.',
  },
  {
    code: '03',
    title: 'Concept Development & Ideation',
    detail:
      'Creative ideation, cultural research, schematic drawings, 3D CGI architectural visualisations, and material prototyping ahead of full-scale fabrication.',
  },
  {
    code: '04',
    title: 'Art & Creative Consultancy and Project Management',
    detail:
      'End-to-end curatorial advisory, feasibility budgeting, engineering coordination, workshop quality control, heavy rigging, and site handover.',
  },
];

const SELECTED_MILESTONES = [
  {
    index: '01',
    title: 'Flagstaff House Monument',
    sector: 'State & Presidential Heritage',
    description:
      'Landmark monumental commission crafted for the seat of Ghana’s presidency, anchoring civic presence in enduring sculptural form.',
    href: '/work/14-carved-column-right',
    image: '/assets/aistudio/14-carved-column-right_db235d2f.webp',
    isStudioCutout: true,
  },
  {
    index: '02',
    title: 'African Union (AU) Summit Commission',
    sector: 'Diplomatic & Continental Hospitality',
    description:
      'Bespoke sculptural and interior artworks commissioned for high-level continental diplomatic suites and ceremonial summits.',
    href: '/work/10-horn-player-bust',
    image: '/assets/aistudio/10-horn-player-bust_b20c983c.webp',
    isStudioCutout: true,
  },
  {
    index: '03',
    title: 'Kwame Nkrumah Memorial Park (KNMP)',
    sector: 'National Civic Landmark',
    description:
      'Artistic and commemorative works contributing to one of West Africa’s most significant public heritage and memorial precincts.',
    href: '/work/12-framed-portrait-relief',
    image: '/assets/aistudio/12-framed-portrait-relief_8e55e68a.webp',
    isStudioCutout: true,
  },
  {
    index: '04',
    title: 'Flower Pot Complex',
    sector: 'Urban Infrastructure & Public Realm',
    description:
      'Signature public art and environmental intervention transforming a major Accra civic corridor alongside ongoing national and private commissions.',
    href: '/work/flower-pot-interchange-viaduct-murals',
    image: '/assets/aistudio/PHOTO-2024-11-20-22-33-52_cc880f84.webp',
    isStudioCutout: false,
  },
];

const CAPABILITY_PILLARS = [
  'Creative Concept Development',
  '3D Design Visualisation',
  'Material Selection & Research',
  'Fabrication Coordination',
  'Artistic Execution',
  'Site Installation & Handover',
];

export function AboutPage() {
  useDocumentMeta(
    'About Us — BINEY WILSON CONSULT',
    'Founded in 2001 by Yaw Nkunim, Biney Wilson Consult celebrates 25 years of shaping public and private spaces through monumental sculptures, large-scale murals, and creative consultancy.'
  );

  const { data } = useSite();
  const company = data?.company;
  const team = data?.team || [];
  const partners = data?.partners || [];
  const testimonials = data?.testimonials || [];

  return (
    <div className="pt-20 bg-[#F5F3EF] text-[#171717]">
      {/* Page Hero */}
      <section className="bg-[#0F261D] text-[#F5F3EF] py-24 lg:py-32 border-b border-[#C9A24D]/25">
        <div className="bwc-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8 space-y-5">
            <p className="text-[11px] font-sans font-semibold tracking-[0.22em] uppercase text-[#D4AF5A]">
              Est. 2001 · 25 Years of Shaping Public &amp; Private Spaces Through Art
            </p>
            <h1 className="bwc-page-title text-[#F5F3EF]">
              We Think in Spaces. We Create in Scale.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="font-serif text-base sm:text-lg text-[#D8D0C4] leading-relaxed max-w-[42ch]">
              Founded in Accra in 2001 by Principal Sculptor Yaw Nkunim, Biney Wilson Consult transforms
              public environments and private spaces through enduring works of art.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story & Philosophy */}
      <section className="py-20 sm:py-24 lg:py-28 border-b border-[#B8B6B0]/40">
        <div className="bwc-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8F6B1E]">
                About Biney Wilson Consult
              </p>
              <h2 className="bwc-section-heading text-[#171717]">
                From Private Commissions to Public Landmarks
              </h2>
              <p className="font-serif text-[18px] text-[#171717]/85 leading-[1.7] max-w-[65ch] whitespace-pre-line">
                {company?.our_story}
              </p>
            </div>

            <div className="pt-8 border-t border-[#B8B6B0]/50 space-y-4">
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#171717]">
                Our Philosophy
              </h3>
              <p className="font-serif text-[18px] text-[#171717]/85 leading-[1.7] max-w-[65ch] whitespace-pre-line">
                {company?.philosophy}
              </p>
            </div>
          </div>

          <figure className="lg:col-span-5 space-y-3">
            <div className="bwc-gallery-card">
              <SafeImage
                src="/assets/aistudio/Craftsman_shaping_a_plaster_form-6_acb5391f.webp"
                alt="Sculptor shaping an organic full-scale plaster armature inside the BINEY WILSON CONSULT workshop"
                className="bwc-gallery-img"
              />
            </div>
            <figcaption className="text-xs font-sans uppercase tracking-[0.12em] text-[#171717]/65">
              Process &amp; Fabrication · Studio Workshop Armature Shaping
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Founder & Principal Artist */}
      <section className="bg-[#0F261D] text-[#F5F3EF] py-24 lg:py-28 border-b border-[#C9A24D]/25">
        <div className="bwc-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="bwc-gallery-card !aspect-[4/5] border border-[#C9A24D]/35">
              <SafeImage
                src="/assets/aistudio/WhatsApp_Image_2026-12-06_at_12.57.07_9f0befe6.jpeg"
                alt="Yaw Nkunim — Founder and Principal Sculptor, BINEY WILSON CONSULT"
                className="bwc-gallery-img object-top"
              />
            </div>
            <p className="mt-3 text-xs font-serif italic text-[#D8D0C4]/80">
              Yaw Nkunim · Founder &amp; Principal Sculptor
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-[11px] font-sans font-semibold tracking-[0.22em] uppercase text-[#D4AF5A]">
                Founder &amp; Principal Artist
              </p>
              <h2 className="bwc-section-heading !text-3xl sm:!text-4xl lg:!text-5xl text-[#F5F3EF]">
                Yaw Nkunim
              </h2>
              <p className="text-xs font-sans uppercase tracking-[0.14em] text-[#D8D0C4]">
                Founder &amp; Principal Sculptor · 25 Years of Practice (Since 2001)
              </p>
            </div>

            <div className="space-y-4 font-serif text-[18px] text-[#D8D0C4] leading-[1.7] max-w-[65ch]">
              <p>
                A proud product of the Fine Arts program at Kwame Nkrumah University of Science and
                Technology (KNUST), Yaw Nkunim established Biney Wilson Consult in 2001 with a singular
                conviction: that powerful art belongs not only in galleries, but at the heart of public
                life.
              </p>
              <p>
                With 25 years of experience shaping iconic monuments, architectural murals, and bespoke
                commissions, Yaw Nkunim leads a team of experienced and established artists in their own
                right—uniting individual mastery, cultural resonance, and enduring craftsmanship across
                every project.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-20 sm:py-24 lg:py-28 border-b border-[#B8B6B0]/40">
        <div className="bwc-container space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8F6B1E]">
                Core Services
              </p>
              <h2 className="bwc-section-heading text-[#171717]">
                Four Core Areas of Practice
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="font-serif text-[17px] text-[#171717]/80 leading-relaxed max-w-[58ch]">
                Across monumental sculptural pieces, large-scale murals, concept development, and project
                management, every commission blends artistic originality with disciplined fabrication.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_PRACTICE_AREAS.map((area) => (
              <div
                key={area.code}
                className="p-8 border space-y-3 bg-[#F5F3EF] text-[#171717] border-[#B8B6B0]/50"
              >
                <span className="font-sans text-xs font-semibold tracking-[0.14em] tabular-nums text-[#8F6B1E]">
                  {area.code}
                </span>
                <h3 className="font-serif text-2xl font-normal">{area.title}</h3>
                <p className="text-sm leading-relaxed max-w-[55ch] text-[#171717]/75">
                  {area.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Milestones & Landmark Works */}
      <section className="bg-[#ECE8E0] py-20 sm:py-24 lg:py-28 border-b border-[#B8B6B0]/40">
        <div className="bwc-container space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8F6B1E]">
                Selected Milestones &amp; Landmark Works
              </p>
              <h2 className="bwc-section-heading text-[#171717]">
                Trusted Networks &amp; National Landmarks
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-[#171717]/75 leading-relaxed max-w-[48ch]">
                Alongside ongoing public and private commissions across Ghana and internationally, our
                25-year practice has delivered notable works for national precincts and continental summits.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SELECTED_MILESTONES.map((milestone) => (
              <Link
                key={milestone.index}
                to={milestone.href}
                aria-label={`${milestone.index} ${milestone.title} — ${milestone.sector}`}
                className="group relative block bg-[#F5F3EF] border border-[#B8B6B0]/50 min-h-[320px] overflow-hidden focus-visible:outline-2 focus-visible:outline-[#1B4D38]"
              >
                <div className="relative z-10 h-full p-7 flex flex-col justify-between space-y-5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full group-hover:opacity-0 group-focus-visible:-translate-y-full group-focus-visible:opacity-0">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-sans uppercase tracking-[0.12em] text-[#8F6B1E]">
                      <span className="tabular-nums font-semibold">{milestone.index}</span>
                      <span className="inline-flex items-center gap-1 text-[#1B4D38] font-semibold">
                        Landmark
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#171717]">{milestone.title}</h3>
                    <p className="text-sm text-[#171717]/75 leading-relaxed">{milestone.description}</p>
                  </div>
                  <p className="pt-3 border-t border-[#B8B6B0]/35 text-[11px] font-sans uppercase tracking-[0.12em] text-[#171717]/60">
                    {milestone.sector}
                  </p>
                </div>

                <div
                  className={`absolute inset-0 z-20 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 ${
                    milestone.isStudioCutout ? 'bg-[#f6f4f0]' : 'bg-[#0F261D]'
                  }`}
                >
                  <SafeImage
                    src={milestone.image}
                    alt={`${milestone.title} — ${milestone.sector}`}
                    fallbackLabel={milestone.title}
                    isStudioCutout={milestone.isStudioCutout}
                    className={`w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${
                      milestone.isStudioCutout ? 'object-contain p-5 pb-16' : 'object-cover'
                    }`}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081510]/95 via-[#081510]/75 to-transparent px-5 py-4 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#D4AF5A]">
                        {milestone.index} · {milestone.sector}
                      </p>
                      <p className="font-serif text-base text-[#F5F3EF] truncate">
                        {milestone.title}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#D4AF5A] shrink-0" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="py-20 sm:py-24 lg:py-28 border-b border-[#B8B6B0]/40">
        <div className="bwc-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-3">
              <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8F6B1E]">
                Our Vision
              </p>
              <p className="font-serif text-2xl sm:text-3xl text-[#171717] leading-snug max-w-[44ch]">
                {company?.vision}
              </p>
            </div>

            <div className="pt-8 border-t border-[#B8B6B0]/60 space-y-3">
              <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8F6B1E]">
                Our Mission
              </p>
              <p className="font-serif text-2xl sm:text-3xl text-[#171717] leading-snug max-w-[44ch]">
                {company?.mission}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#ECE8E0] p-8 sm:p-10 border border-[#B8B6B0]/50 space-y-6">
            <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8F6B1E]">
              Our Values
            </p>
            <div className="divide-y divide-[#B8B6B0]/45">
              {(company?.values_list || []).map((val, idx) => (
                <div key={val} className="py-3.5 flex items-baseline justify-between gap-4">
                  <span className="font-serif text-2xl text-[#171717]">{val}</span>
                  <span className="font-sans text-xs font-semibold text-[#1B4D38] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Workshop */}
      <section className="py-20 sm:py-24 lg:py-28 border-b border-[#B8B6B0]/40">
        <div className="bwc-container space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8F6B1E]">
                Our Capabilities
              </p>
              <h2 className="bwc-section-heading text-[#171717]">
                Integrated Creative &amp; Technical Execution
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="font-serif text-[17px] text-[#171717]/80 leading-relaxed max-w-[58ch]">
                {company?.capabilities_summary}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITY_PILLARS.map((cap, idx) => (
              <div key={cap} className="p-7 border border-[#B8B6B0]/50 bg-[#F5F3EF] space-y-3">
                <span className="font-sans text-xs font-semibold text-[#1B4D38] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif text-2xl text-[#171717]">{cap}</h3>
              </div>
            ))}
          </div>

          <div className="pt-4 space-y-5">
            <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#171717]/65">
              Atelier &amp; Workshop Fabrication Documentation
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  src: '/assets/aistudio/Two_Unfinished_Plaster_Molds_in_Workshop-4_46603b8c.webp',
                  caption: 'Sectional Plaster Moulding',
                },
                {
                  src: '/assets/aistudio/Unfinished_bowl_mould_in_the_workshop-12_0bce0dde.webp',
                  caption: 'Concave Hemispherical Basin Form',
                },
                {
                  src: '/assets/aistudio/Unfinished_plaster_form_in_the_workshop-8_bf9cba51.webp',
                  caption: 'Full-Scale Monumental Shell',
                },
                {
                  src: '/assets/aistudio/Unfinished_sculpture_in_the_workshop-11_fb2eb48f.webp',
                  caption: 'Workshop Armature & Clay Study',
                },
              ].map((item) => (
                <figure key={item.src} className="space-y-3">
                  <div className="bwc-gallery-card !aspect-[4/3]">
                    <SafeImage src={item.src} alt={item.caption} className="bwc-gallery-img" />
                  </div>
                  <figcaption className="text-xs font-sans uppercase tracking-[0.1em] text-[#171717]/70">
                    <span className="text-[#8F6B1E] font-medium">Process &amp; Fabrication</span> · {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership, Creative Team & Collaborators */}
      <section className="py-20 sm:py-24 lg:py-28 border-b border-[#B8B6B0]/40">
        <div className="bwc-container space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3 max-w-2xl">
              <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8F6B1E]">
                Leadership &amp; Multidisciplinary Practice
              </p>
              <h2 className="bwc-section-heading text-[#171717]">
                Practice Structure
              </h2>
            </div>
            <p className="text-xs text-[#171717]/65 max-w-sm">
              Yaw Nkunim leads a team of experienced and established artists in their own right, uniting
              seasoned sculptural, mural, and architectural specialists across every commission.
            </p>
          </div>

          {team.length === 1 ? (
            team.map((member) => (
              <div
                key={member.id}
                className="border border-[#B8B6B0]/50 bg-[#F5F3EF] grid grid-cols-1 md:grid-cols-12"
              >
                <div className="md:col-span-4 aspect-[4/5] sm:aspect-[4/3] md:aspect-auto bg-[#D8D0C4]/60 overflow-hidden">
                  <SafeImage
                    src={member.image_url}
                    alt={member.name}
                    fallbackLabel={member.department}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="md:col-span-8 p-8 sm:p-10 flex flex-col justify-center space-y-4">
                  <div className="text-xs font-sans uppercase tracking-[0.12em] text-[#1B4D38] font-semibold">
                    {member.department}
                  </div>
                  <h3 className="font-serif text-3xl text-[#171717]">{member.name}</h3>
                  <p className="text-xs font-sans uppercase tracking-[0.12em] text-[#8F6B1E] font-medium">
                    {member.role}
                  </p>
                  <p className="font-serif text-[17px] text-[#171717]/80 leading-relaxed max-w-[60ch]">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member) => (
                <div key={member.id} className="border border-[#B8B6B0]/50 bg-[#F5F3EF] flex flex-col">
                  <div className="aspect-[4/3] bg-[#D8D0C4]/60 overflow-hidden">
                    <SafeImage
                      src={member.image_url}
                      alt={member.name}
                      fallbackLabel={member.department}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6 space-y-3 flex-1">
                    <div className="text-xs font-sans uppercase tracking-[0.12em] text-[#1B4D38] font-semibold">
                      {member.department}
                    </div>
                    <h3 className="font-serif text-2xl text-[#171717]">{member.name}</h3>
                    <p className="text-xs font-medium text-[#171717]/75">{member.role}</p>
                    <p className="text-sm text-[#171717]/75 leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Institutional Partnerships & Collaborations */}
      <section className="bg-[#ECE8E0] py-20 sm:py-24 lg:py-28">
        <div className="bwc-container space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8F6B1E]">
                Clients, Partnerships &amp; Collaboration
              </p>
              <h2 className="bwc-section-heading text-[#171717]">
                Sectors We Partner With
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-[#171717]/75 max-w-[44ch]">
                Institutional, diplomatic, corporate, and private commissions delivered across Ghana and
                internationally.
              </p>
            </div>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              partners.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-6`}
          >
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="p-6 bg-[#F5F3EF] border border-[#B8B6B0]/50 flex flex-col justify-between min-h-[240px]"
              >
                <div className="space-y-4">
                  {partner.logo_url && (
                    <div className="h-28 w-full bg-white border border-[#B8B6B0]/30 p-3 flex items-center justify-center">
                      <SafeImage
                        src={partner.logo_url}
                        alt={partner.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  )}
                  <p className="font-serif text-xl text-[#171717] leading-snug">{partner.name}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#B8B6B0]/30 flex items-center justify-between text-xs text-[#171717]/75">
                  <span>{partner.sector}</span>
                  {partner.is_placeholder && <span className="text-[#8F6B1E]">Sector Slot</span>}
                </div>
              </div>
            ))}
          </div>

          {testimonials.length > 0 && (
            <div className="pt-12 border-t border-[#B8B6B0]/50 space-y-6">
              <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#8F6B1E]">
                Client Endorsements
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {testimonials.map((t) => (
                  <blockquote
                    key={t.id}
                    className="p-8 bg-[#F5F3EF] border border-[#B8B6B0]/50 space-y-4"
                  >
                    <p className="font-serif text-xl italic text-[#171717] leading-relaxed">“{t.quote}”</p>
                    <footer className="text-xs text-[#171717]/70">
                      <span className="font-semibold text-[#171717]">{t.author_name}</span> · {t.author_role},{' '}
                      {t.organization}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          )}

          <div className="pt-6 flex justify-end">
            <Link
              to="/commission"
              className="inline-flex items-center gap-2.5 px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase bg-[#1B4D38] text-[#F5F3EF] border border-[#C9A24D]/55 hover:bg-[#133828] transition-colors"
            >
              Discuss a Commission
              <ArrowRight className="w-4 h-4 text-[#D4AF5A]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
