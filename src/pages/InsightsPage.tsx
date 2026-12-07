import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useSite } from '../context/SiteContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { classifyAssetStage, stageToneClass } from '../utils/mediaStage';

export function InsightsPage() {
  useDocumentMeta(
    'Insights & Journal — BINEY WILSON CONSULT',
    'Essays and technical notes on contemporary sculpture, public art, architectural murals, creative placemaking, materials, and African contemporary visual culture.'
  );

  const { data } = useSite();
  const articles = data?.articles || [];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(articles.map((a) => a.category)));
    return ['All', ...cats];
  }, [articles]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  return (
    <div className="pt-20 bg-[#F5F3EF] text-[#171717]">
      <section className="bg-[#0F261D] text-[#F5F3EF] py-20 lg:py-28 border-b border-[#C9A24D]/25">
        <div className="bwc-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-[11px] font-sans font-semibold tracking-[0.22em] uppercase text-[#D4AF5A]">
              Insights &amp; Journal
            </p>
            <h1 className="bwc-page-title text-[#F5F3EF]">
              Essays on Materiality, Civic Space &amp; Visual Culture
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="font-serif text-base sm:text-lg text-[#D8D0C4] leading-relaxed max-w-[42ch]">
              Perspectives on contemporary sculpture, architectural mural engineering, creative placemaking,
              and public art governance.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3EF] border-b border-[#B8B6B0]/50 sticky top-16 z-20">
        <div className="bwc-container py-3 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#1B4D38] text-[#F5F3EF]'
                    : 'text-[#171717]/75 hover:text-[#1B4D38] hover:bg-[#ECE8E0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="bwc-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filtered.map((article) => {
            const stage = classifyAssetStage(article.cover_image);
            return (
              <article key={article.id} className="group flex flex-col justify-between border-b border-[#B8B6B0]/50 pb-8">
                <div className="space-y-4">
                  <Link to={`/insights/${article.slug}`} className="bwc-gallery-card block">
                    <SafeImage
                      src={article.cover_image}
                      alt={article.title}
                      className="bwc-gallery-img"
                    />
                  </Link>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-sans text-[#171717]/65 uppercase tracking-[0.1em]">
                    <span className={stageToneClass(stage)}>{stage}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#8F6B1E] font-semibold">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.published_at}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.read_time}</span>
                  </div>
                  <h2 className="font-serif text-[24px] font-normal text-[#171717] leading-snug">
                    <Link to={`/insights/${article.slug}`} className="hover:text-[#1B4D38] transition-colors">
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-[#171717]/75 leading-relaxed">{article.excerpt}</p>
                </div>
                <div className="pt-5">
                  <Link
                    to={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#171717] hover:text-[#1B4D38]"
                  >
                    Read Article
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
