import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useSite } from '../context/SiteContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { classifyAssetStage, stageToneClass } from '../utils/mediaStage';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data } = useSite();
  const article = data?.articles.find((a) => a.slug === slug);

  useDocumentMeta(
    article ? `${article.title} — Insights | BINEY WILSON CONSULT` : 'Article — BINEY WILSON CONSULT',
    article?.excerpt || 'Editorial insight from BINEY WILSON CONSULT.'
  );

  if (!article) {
    return (
      <div className="pt-32 pb-24 bwc-container">
        <p className="font-serif text-3xl text-[#171717] mb-4">Article not found.</p>
        <Link to="/insights" className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1B4D38]">
          Return to Insights
        </Link>
      </div>
    );
  }

  const stage = classifyAssetStage(article.cover_image);

  return (
    <article className="pt-20 bg-[#F5F3EF] text-[#171717]">
      <div className="bwc-container py-16 lg:py-24">
        <div className="max-w-4xl mx-auto space-y-8">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#171717]/70 hover:text-[#1B4D38]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Insights
          </Link>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.12em] text-[#171717]/65">
              <span className="text-[#8F6B1E] font-semibold">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.published_at}</span>
              <span aria-hidden="true">·</span>
              <span>{article.read_time}</span>
              <span aria-hidden="true">·</span>
              <span>{article.author}</span>
            </div>
            <h1 className="bwc-page-title text-[#171717]">{article.title}</h1>
            <p className="font-serif text-lg sm:text-xl text-[#171717]/75 leading-relaxed max-w-[60ch]">
              {article.excerpt}
            </p>
          </div>

          <figure className="space-y-3">
            <div className="aspect-[16/9] overflow-hidden bg-[#ECE8E0]">
              <SafeImage
                src={article.cover_image}
                alt={article.title}
                priority
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="text-[11px] font-sans uppercase tracking-[0.14em] text-[#171717]/65">
              Visual Reference · <span className={stageToneClass(stage)}>{stage}</span>
            </figcaption>
          </figure>

          <div className="max-w-[65ch] mx-auto pt-4 space-y-6 font-serif text-[18px] text-[#171717]/85 leading-[1.8]">
            {article.content.split('\n\n').map((para, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-[#1B4D38]'
                    : ''
                }
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
