import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { classifyAssetStage, stageToneClass } from '../utils/mediaStage';

const STAGES = [
  {
    stage: 'STAGE 01',
    title: 'CONCEPT & FEASIBILITY',
    description:
      'Align on the creative brief, site conditions, budget, and timeline. Our studio creates expressive sketches, 3D visualisations, or physical maquettes while evaluating basic structural and permit constraints.',
    deliverables: [
      'Creative brief, site conditions & spatial assessment',
      'Sketches, 3D architectural models & scale maquettes',
      'Budget, schedule, structural & permit feasibility check',
    ],
    image: '/assets/aistudio/c02-sphere-monument-solid_7702ebff.webp',
  },
  {
    stage: 'STAGE 02',
    title: 'ENGINEERING & DESIGN DEVELOPMENT',
    description:
      'Turn the concept into buildable plans. Structural engineers calculate load, wind, and foundation requirements, while our designers finalise materials, internal armatures, and detailed fabrication drawings.',
    deliverables: [
      'Structural load, wind-force & foundation calculations',
      'Material specifications & internal armature engineering',
      'Dimensioned elevation & shop fabrication drawings',
    ],
    image: '/assets/aistudio/c11-road-pavilion-plan_98059ebe.webp',
  },
  {
    stage: 'STAGE 03',
    title: 'FABRICATION & FINISHING',
    description:
      'Build the piece in the workshop—often in modular sections or split moulds—using metalworking, casting, architectural composites, murals, or woodworking. Teams test-fit parts, apply coatings or patinas, and run rigorous quality checks.',
    deliverables: [
      'Sectional moulding, metalwork, casting, composites or carving',
      'Workshop dry test-fitting & structural weld / seam inspection',
      'Patinas, UV protective coatings & pre-dispatch quality assurance',
    ],
    image: '/assets/aistudio/Worker_sanding_an_unfinished_dome-13_50071a05.webp',
  },
  {
    stage: 'STAGE 04',
    title: 'INSTALLATION & HANDOVER',
    description:
      'Transport the completed work, prepare foundations or rigging systems, crane and assemble it cleanly on site, and hand over maintenance notes, warranties, and formal client sign-offs.',
    deliverables: [
      'Specialised crating, heavy haulage & foundation / rigging prep',
      'On-site crane hoisting, assembly & structural anchoring',
      'Maintenance care notes, warranties & final completion sign-offs',
    ],
    image: '/assets/aistudio/p02-horn-positioning_6b641eb6.webp',
  },
];

export function ApproachPage() {
  useDocumentMeta(
    'Studio & Process — 4-Stage Project Execution | BINEY WILSON CONSULT',
    'How BINEY WILSON CONSULT delivers monumental sculptures, large-scale murals, and public commissions across four stages: Concept & Feasibility, Engineering & Design Development, Fabrication & Finishing, and Installation & Handover.'
  );

  return (
    <div className="pt-20 bg-[#F5F3EF] text-[#171717]">
      {/* Header */}
      <section className="bg-[#0F261D] text-[#F5F3EF] py-20 lg:py-28 border-b border-[#C9A24D]/25">
        <div className="bwc-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-5">
            <p className="text-[11px] font-sans font-semibold tracking-[0.22em] uppercase text-[#D4AF5A]">
              Studio &amp; Process · Project Execution Framework
            </p>
            <h1 className="bwc-page-title text-[#F5F3EF]">
              Disciplined Delivery Across Four Commissioning Stages
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="font-serif text-base sm:text-lg text-[#D8D0C4] leading-relaxed max-w-[42ch]">
              Ambitious artistic vision demands institutional accountability. Our structured four-stage
              workflow aligns creative ideation, structural engineering, workshop fabrication, and site
              handover.
            </p>
          </div>
        </div>
      </section>

      {/* Four Stages Progression */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="bwc-container space-y-20">
          {STAGES.map((item, idx) => {
            const stageLabel = classifyAssetStage(item.image);
            return (
              <article
                key={item.stage}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pb-20 border-b border-[#B8B6B0]/50 last:border-b-0 last:pb-0"
              >
                <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="font-sans text-xs tracking-[0.18em] uppercase text-[#8F6B1E] font-semibold tabular-nums">
                      {item.stage} / 04
                    </p>
                    <h2 className="bwc-section-heading text-[#171717]">
                      {item.title}
                    </h2>
                    <p className="font-serif text-[18px] text-[#171717]/85 leading-[1.7] max-w-[60ch]">
                      {item.description}
                    </p>
                  </div>

                  <div className="bg-[#ECE8E0] p-7 border border-[#B8B6B0]/50 space-y-3">
                    <h3 className="text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-[#171717]/70">
                      Stage Deliverables
                    </h3>
                    <ul className="space-y-2 text-sm text-[#171717]/85">
                      {item.deliverables.map((del) => (
                        <li key={del}>· {del}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <figure className={`lg:col-span-6 space-y-3 ${idx % 2 === 1 ? 'lg:order-first' : ''}`}>
                  <div className="bwc-gallery-card">
                    <SafeImage
                      src={item.image}
                      alt={`${item.stage}: ${item.title}`}
                      className="bwc-gallery-img"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between text-[11px] font-sans uppercase tracking-[0.14em] text-[#171717]/65">
                    <span className={stageToneClass(stageLabel)}>{stageLabel}</span>
                    <span className="tabular-nums">{item.stage}</span>
                  </figcaption>
                </figure>
              </article>
            );
          })}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#0F261D] text-[#F5F3EF] py-20 border-t border-[#C9A24D]/25">
        <div className="bwc-container flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#D4AF5A]">
              Ready for Stage 01
            </p>
            <h2 className="bwc-section-heading text-[#F5F3EF]">
              Schedule an Initial Discovery Consultation
            </h2>
          </div>
          <Link
            to="/commission"
            className="inline-flex items-center gap-2.5 px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase bg-[#1B4D38] text-[#F5F3EF] border border-[#C9A24D]/55 hover:bg-[#133828] whitespace-nowrap shrink-0 transition-colors"
          >
            Discuss a Commission
            <ArrowRight className="w-4 h-4 text-[#D4AF5A]" />
          </Link>
        </div>
      </section>
    </div>
  );
}
