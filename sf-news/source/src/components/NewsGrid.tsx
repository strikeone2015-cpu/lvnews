import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { articles, heroArticle } from '../data/articles';
import { districtById } from '../data/districts';
import { useApp } from '../store';
import { plural } from '../utils';
import { BigCard, MediumCard, SmallCard } from './Cards';
import { icons, Reveal } from './ui';

export default function NewsGrid() {
  const { district, setDistrict } = useApp();
  const rest = articles.filter((a) => a.id !== heroArticle.id);
  const [big, m1, m2, ...smalls] = rest;
  const filtered = district ? articles.filter((a) => a.district === district) : [];
  const d = district ? districtById(district) : null;

  return (
    <section id="lenta" aria-labelledby="lenta-title" className="scroll-mt-24">
      <div className="rule-double" />
      <div className="flex flex-wrap items-baseline justify-between gap-3 pt-3">
        <h2 id="lenta-title" className="ink-text font-display text-2xl font-black tracking-tight md:text-3xl">
          {d ? `${d.name}: ${d.section}` : 'Лента выпуска'}
        </h2>
        {d ? (
          <button
            onClick={() => setDistrict(null)}
            className="inline-flex items-center gap-1.5 border border-[var(--rule)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest transition hover:bg-[var(--fg)] hover:text-[var(--bg)]"
          >
            <X size={12} /> Все районы
          </button>
        ) : (
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--muted)]">Колонки редакции</span>
        )}
      </div>
      <div className="rule-thin mb-6 mt-3" />

      <AnimatePresence mode="wait">
        {d ? (
          <motion.div
            key={d.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <div className="mb-6 flex items-center gap-3 font-serif italic text-[var(--muted)]">
              {(() => {
                const Icon = icons[d.icon];
                return <Icon size={18} style={{ color: d.color }} aria-hidden />;
              })()}
              {d.blurb}. {filtered.length} {plural(filtered.length, ['материал', 'материала', 'материалов'])}.
            </div>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
              {filtered.map((a) => (
                <MediumCard key={a.id} a={a} />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div key="all" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            <div className="grid gap-8 md:grid-cols-3">
              <Reveal className="md:col-span-2">
                <BigCard a={big} />
              </Reveal>
              <div className="flex flex-col gap-8 md:col-rule md:pl-8">
                <Reveal delay={0.1}>
                  <MediumCard a={m1} />
                </Reveal>
                <div className="rule-thin opacity-40" />
                <Reveal delay={0.2}>
                  <MediumCard a={m2} />
                </Reveal>
              </div>
            </div>
            <div className="rule-thin my-8 opacity-60" />
            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
              {smalls.slice(0, 4).map((a, i) => (
                <Reveal key={a.id} delay={i * 0.08} className={i > 0 ? 'xl:col-rule xl:pl-6' : ''}>
                  <SmallCard a={a} />
                </Reveal>
              ))}
            </div>
            {smalls.length > 4 && (
              <>
                <div className="rule-thin my-8 opacity-60" />
                <div className="grid gap-6 sm:grid-cols-2">
                  {smalls.slice(4).map((a, i) => (
                    <Reveal key={a.id} delay={i * 0.08} className={i > 0 ? 'sm:col-rule sm:pl-6' : ''}>
                      <SmallCard a={a} withImage={false} />
                    </Reveal>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
