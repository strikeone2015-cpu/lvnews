import { CloudFog, Droplets, TrendingDown, TrendingUp, Wind } from 'lucide-react';
import { articles, quoteOfTheDay, rates } from '../data/articles';
import { articleHref } from '../router';
import { fmtViews } from '../utils';

export default function Sidebar() {
  const top = [...articles].sort((a, b) => b.views - a.views).slice(0, 5);
  return (
    <aside className="space-y-10 lg:sticky lg:top-20" aria-label="Боковая колонка">
      <section aria-labelledby="top-title">
        <div className="rule-thick" />
        <h2 id="top-title" className="ink-text pt-3 font-display text-2xl font-black">Самое читаемое</h2>
        <ol className="mt-4 divide-y divide-rule/20">
          {top.map((a, i) => (
            <li key={a.id} className="group py-3">
              <a href={articleHref(a.id)} className="flex gap-4">
                <span className="glow-red w-10 shrink-0 font-display text-5xl font-black leading-none text-bridge/90 transition group-hover:text-bridge">
                  {i + 1}
                </span>
                <span>
                  <span className="ink-text font-display text-[16px] font-bold leading-snug">
                    <span className="link-u">{a.title}</span>
                  </span>
                  <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                    {fmtViews(a.views)} просмотров
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Цитата дня" className="relative border border-[var(--rule)] p-6">
        <span className="absolute -top-2.5 left-4 bg-[var(--bg)] px-2 font-mono text-[10px] uppercase tracking-[0.25em] text-gold">
          Цитата дня
        </span>
        <span className="block font-display text-6xl leading-none text-gold" aria-hidden>
          “
        </span>
        <blockquote className="-mt-4 font-serif text-xl italic leading-snug">{quoteOfTheDay.text}</blockquote>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">— {quoteOfTheDay.who}</p>
      </section>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1">
        <section aria-labelledby="w-title" className="glass border border-rule/25 p-5">
          <h2 id="w-title" className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--muted)]">Погода · San Fierro</h2>
          <div className="mt-3 flex items-center gap-4">
            <CloudFog size={44} strokeWidth={1.2} className="text-teal glow-teal" aria-hidden />
            <div>
              <p className="font-display text-4xl font-black">14°C</p>
              <p className="font-serif italic text-[var(--muted)]">Туман, к вечеру гуще</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-[10px] uppercase text-[var(--muted)]">
            <span className="flex items-center gap-1"><Wind size={12} /> 6 м/с</span>
            <span className="flex items-center gap-1"><Droplets size={12} /> 91%</span>
            <span>Видим. 300 м</span>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-1 border-t border-rule/20 pt-3 text-center font-mono text-[10px]">
            {[['Пн', 13], ['Вт', 15], ['Ср', 12], ['Чт', 16]].map(([d, t]) => (
              <div key={d as string}>
                <p className="text-[var(--muted)]">{d}</p>
                <p className="font-bold">{t}°</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="r-title" className="glass border border-rule/25 p-5">
          <h2 id="r-title" className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--muted)]">Курс SA$ · биржа Doherty</h2>
          <table className="mt-3 w-full font-mono text-[12px]">
            <tbody>
              {rates.map((r) => (
                <tr key={r.label} className="border-b border-rule/15 last:border-0">
                  <th scope="row" className="py-2 text-left font-normal text-[var(--muted)]">{r.label}</th>
                  <td className="py-2 text-right font-bold tabular-nums">{r.value}</td>
                  <td className={`w-16 py-2 text-right tabular-nums ${r.delta > 0 ? 'text-teal' : r.delta < 0 ? 'text-bridge' : 'text-[var(--muted)]'}`}>
                    <span className="inline-flex items-center gap-0.5">
                      {r.delta > 0 ? <TrendingUp size={11} /> : r.delta < 0 ? <TrendingDown size={11} /> : null}
                      {r.delta === 0 ? '—' : `${r.delta > 0 ? '+' : ''}${r.delta}%`}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </aside>
  );
}
