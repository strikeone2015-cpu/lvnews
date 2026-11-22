import { articles } from '../data/articles';
import { articleHref } from '../router';

export default function Ticker() {
  const items = articles.filter((a) => a.breaking);
  const loop = [...items, ...items];
  return (
    <div className="ticker relative flex items-stretch overflow-hidden border-y border-[var(--rule)] bg-[var(--bg)]" role="region" aria-label="Срочные новости">
      <div data-colored className="glow-box-red relative z-10 flex shrink-0 items-center gap-2 bg-bridge px-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white md:px-4">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" aria-hidden />
        Срочно
      </div>
      <div className="relative flex-1 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[var(--bg)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[var(--bg)] to-transparent" />
        <ul className="ticker-track flex w-max items-center gap-10 whitespace-nowrap py-2 pl-6 font-mono text-[12px]">
          {loop.map((a, i) => (
            <li key={i} className="flex items-center gap-3" aria-hidden={i >= items.length}>
              <span className="text-bridge glow-red" aria-hidden>
                ▲
              </span>
              <a href={articleHref(a.id)} tabIndex={i >= items.length ? -1 : 0} className="link-u hover:text-bridge">
                {a.breaking}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
