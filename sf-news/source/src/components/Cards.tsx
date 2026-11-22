import type { Article } from '../data/articles';
import { articleHref } from '../router';
import { fmtDate, readLabel } from '../utils';
import { DistrictTag, NewsImage } from './ui';

export function BigCard({ a }: { a: Article }) {
  return (
    <article className="group">
      <a href={articleHref(a.id)} className="block">
        <NewsImage src={a.cover} alt={a.coverAlt} ratio="aspect-[16/10]" />
        <div className="mt-4">
          <DistrictTag id={a.district} />
          <h3 className="ink-text mt-3 font-display text-3xl font-black leading-[1.05] tracking-tight md:text-[2.6rem]">
            <span className="link-u">{a.title}</span>
          </h3>
          <p className="mt-3 font-serif text-[17px] italic leading-snug text-[var(--muted)]">{a.subtitle}</p>
          <p className="mt-3 font-serif text-[16px] leading-relaxed">{a.lead}</p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
            {a.author} • {fmtDate(a.date)} • {readLabel(a.readingTime)}
          </p>
        </div>
      </a>
    </article>
  );
}

export function MediumCard({ a }: { a: Article }) {
  return (
    <article className="group lift -m-2 p-2">
      <a href={articleHref(a.id)} className="block">
        <NewsImage src={a.coverSm} alt={a.coverAlt} ratio="aspect-[16/10]" />
        <div className="mt-3">
          <DistrictTag id={a.district} />
          <h3 className="ink-text mt-2 font-display text-xl font-bold leading-tight">
            <span className="link-u">{a.title}</span>
          </h3>
          <p className="mt-2 line-clamp-3 font-serif text-[15px] leading-snug text-[var(--muted)]">{a.lead}</p>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
            {fmtDate(a.date)} • {a.readingTime} мин
          </p>
        </div>
      </a>
    </article>
  );
}

export function SmallCard({ a, withImage = true }: { a: Article; withImage?: boolean }) {
  return (
    <article className="group lift -m-2 p-2">
      <a href={articleHref(a.id)} className="block">
        {withImage && <NewsImage src={a.coverSm} alt={a.coverAlt} ratio="aspect-[3/2]" />}
        <div className={withImage ? 'mt-3' : ''}>
          <DistrictTag id={a.district} />
          <h3 className="ink-text mt-2 font-display text-[17px] font-bold leading-snug">
            <span className="link-u">{a.title}</span>
          </h3>
          <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
            {fmtDate(a.date)} • {a.readingTime} мин
          </p>
        </div>
      </a>
    </article>
  );
}
