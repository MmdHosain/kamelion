// src/components/articles/ExternalArticleBannerCard.jsx
import React from 'react';
import { Calendar, ExternalLink, Globe, Tag } from 'lucide-react';
import { formatMediaUrl } from '../../utils/mediaUtils';
import { toPersianDigits } from '../../utils/jalaliDateUtils';

const formatBannerDate = (article) => {
  const rawDate = article.published_at || article.created_at;
  if (!rawDate) return 'اخیر';
  const d = new Date(rawDate);
  if (isNaN(d.getTime())) return 'اخیر';
  return toPersianDigits(
    d.toLocaleDateString('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  );
};

const getHostLabel = (url) => {
  if (!url) return '';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
};

/**
 * 3-column banner card for external articles published on authoritative sites.
 * Clicking the banner triggers a confirmation modal before redirecting.
 */
const ExternalArticleBannerCard = ({ article, onSelect }) => {
  if (!article) return null;

  const categoryName =
    article.category?.name || article.category_detail?.name || 'مقاله علمی';
  const sourceLabel =
    article.source_name?.trim() || getHostLabel(article.external_url) || 'سایت معتبر';

  return (
    <article
      onClick={() => onSelect?.(article)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect?.(article);
        }
      }}
      role="button"
      tabIndex={0}
      className="bg-white/75 backdrop-blur-md border border-primary/20 hover:border-primary/45 rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 group cursor-pointer text-right focus:outline-none focus:ring-2 focus:ring-primary/40"
    >
      <div>
        {/* Banner Image (16:9) */}
        <div className="relative aspect-video overflow-hidden bg-slate-900/5">
          {article.cover_image ? (
            <>
              <img
                src={formatMediaUrl(article.cover_image)}
                alt=""
                aria-hidden="true"
                tabIndex="-1"
                className="absolute inset-0 w-full h-full object-cover blur-xl opacity-40 scale-110 pointer-events-none select-none"
              />
              <img
                src={formatMediaUrl(article.cover_image)}
                alt={`${article.title} — ${sourceLabel}`}
                loading="lazy"
                className="relative z-10 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/15 to-primary/5 text-primary/70 font-bold text-xs text-center p-4">
              کلینیک تخصصی پستان دکتر نگار معشوری
            </div>
          )}

          {/* Category Badge */}
          <span className="absolute top-3 right-3 z-20 bg-white/95 backdrop-blur-xs text-primary border border-primary/20 text-[11px] px-3 py-1 rounded-full font-bold shadow-xs inline-flex items-center gap-1">
            <Tag className="w-3 h-3" />
            {categoryName}
          </span>

          {/* External Link Indicator */}
          <span className="absolute bottom-3 left-3 z-20 bg-slate-900/75 backdrop-blur-xs text-white text-[11px] px-2.5 py-1 rounded-full font-bold inline-flex items-center gap-1 opacity-90 group-hover:bg-primary transition-colors">
            <ExternalLink className="w-3 h-3" />
            لینک خارجی
          </span>
        </div>

        {/* Title & Excerpt Below Banner */}
        <div className="p-5 pb-3">
          <h3 className="text-base font-bold text-textDark mb-2 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
            {article.title}
          </h3>
          {article.excerpt && (
            <p className="text-xs text-textDark/70 leading-relaxed font-medium line-clamp-2">
              {article.excerpt}
            </p>
          )}
        </div>
      </div>

      {/* Metadata Footer: Site Name & Date */}
      <div className="px-5 pb-4 pt-3 border-t border-primary/10 flex items-center justify-between gap-2 text-xs font-medium text-textDark/65">
        <span className="inline-flex items-center gap-1.5 text-primary font-bold truncate max-w-[55%]">
          <Globe className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{sourceLabel}</span>
        </span>

        <span className="inline-flex items-center gap-1 shrink-0 text-textDark/55">
          <Calendar className="w-3.5 h-3.5" />
          {formatBannerDate(article)}
        </span>
      </div>
    </article>
  );
};

export default ExternalArticleBannerCard;
