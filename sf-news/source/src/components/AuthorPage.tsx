import { Award, Eye, FileText, Mail, MapPin } from 'lucide-react';
import { useEffect } from 'react';
import { AUTHOR, articles } from '../data/articles';
import { districts } from '../data/districts';
import { fmtViews } from '../utils';
import { MediumCard } from './Cards';
import { Signature } from './EditorNote';
import { EditorPortrait, Reveal } from './ui';

export default function AuthorPage() {
  const mine = articles.filter((a) => a.author === AUTHOR);
  const views = mine.reduce((s, a) => s + a.views, 0);
  const covered = new Set(mine.map((a) => a.district)).size;

  useEffect(() => {
    document.title = `${AUTHOR} — главный редактор San Fierro News`;
  }, []);

  const stats = [
    { icon: FileText, value: String(mine.length), label: 'статей' },
    { icon: Eye, value: fmtViews(views), label: 'просмотров' },
    { icon: MapPin, value: `${covered}/${districts.length}`, label: 'районов' },
  ];

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-16 md:px-8">
      <section aria-labelledby="author-title" className="grid gap-10 py-12 md:grid-cols-[320px_1fr] md:gap-16">
        <div className="flex flex-col items-center md:items-start">
          <EditorPortrait className="h-64 w-64" />
          <Signature className="mt-6 h-16 w-64" />
        </div>
        <div>
          <span data-colored className="inline-flex items-center gap-2 border border-gold px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-gold">
            <Award size={13} /> Главный редактор San Fierro News
          </span>
          <h1 id="author-title" className="ink-text mt-4 font-display text-5xl font-black md:text-7xl">
            Rafael Romanov
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 font-serif text-lg leading-relaxed">
            <p>
              Основатель и главный редактор San Fierro News. Пришёл в журналистику с улиц Downtown и до сих пор считает,
              что лучшие истории города рассказывают не пресс-релизы, а люди на перекрёстках.
            </p>
            <p className="italic text-[var(--muted)]">
              Пишет обо всём, что происходит в San Fierro: от рейдов SFPD до гонок в Ocean Flats. Лично отвечает на письма
              в редакцию и верит, что туман — не повод не смотреть.
            </p>
          </div>
          <dl className="mt-10 grid max-w-2xl grid-cols-3 border-y border-[var(--rule)]">
            {stats.map((s, i) => (
              <div key={s.label} className={`py-5 text-center ${i > 0 ? 'border-l border-rule/30' : ''}`}>
                <s.icon size={16} className="mx-auto text-gold" aria-hidden />
                <dd className="mt-2 font-display text-3xl font-black tabular-nums md:text-4xl">{s.value}</dd>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-6 flex items-center gap-2 font-mono text-[12px] text-[var(--muted)]">
            <Mail size={14} /> Связь с редакцией: через «Письма в редакцию» под любой статьёй
          </p>
        </div>
      </section>

      <section aria-labelledby="all-title">
        <div className="rule-double" />
        <h2 id="all-title" className="ink-text pt-3 font-display text-3xl font-black">
          Все материалы автора
        </h2>
        <div className="rule-thin mb-8 mt-3" />
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {mine.map((a, i) => (
            <Reveal key={a.id} delay={(i % 3) * 0.08}>
              <MediumCard a={a} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
