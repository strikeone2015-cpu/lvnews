import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { EditorPortrait, Reveal } from './ui';

export function Signature({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 90" className={className} role="img" aria-label="Подпись: Rafael Romanov">
      <motion.text
        x="6"
        y="62"
        fontSize="58"
        className="font-hand"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="900"
        initial={{ strokeDashoffset: 900, fillOpacity: 0 }}
        whileInView={{ strokeDashoffset: 0, fillOpacity: 1 }}
        viewport={{ once: true }}
        transition={{ strokeDashoffset: { duration: 2.4, ease: 'easeInOut' }, fillOpacity: { delay: 1.6, duration: 1 } }}
      >
        Rafael Romanov
      </motion.text>
      <motion.path
        d="M10 76 C 90 70, 200 84, 330 68"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        initial={{ strokeDashoffset: 1 }}
        whileInView={{ strokeDashoffset: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 2.2, duration: 0.8 }}
      />
    </svg>
  );
}

export default function EditorNote() {
  return (
    <section aria-labelledby="editor-title" className="mx-auto max-w-[1400px] px-4 md:px-8">
      <div className="rule-double" />
      <div className="grid gap-10 py-12 md:grid-cols-[280px_1fr] md:gap-16 lg:py-16">
        <Reveal className="flex flex-col items-center text-center md:items-start md:text-left">
          <EditorPortrait className="h-48 w-48 md:h-56 md:w-56" />
          <span
            data-colored
            className="mt-6 inline-flex items-center gap-2 border border-gold bg-gold/10 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-gold"
          >
            <Award size={13} aria-hidden /> Главный редактор
          </span>
          <a href="#author" className="link-u mt-3 font-display text-2xl font-bold">
            Rafael Romanov
          </a>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">San Fierro News</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--muted)]">Письмо читателю</p>
          <h2 id="editor-title" className="ink-text mt-2 font-display text-4xl font-black italic md:text-5xl">
            От редактора
          </h2>
          <div className="mt-6 max-w-3xl space-y-4 font-serif text-[19px] italic leading-relaxed">
            <p>
              Дорогие читатели, перед вами первый выпуск San Fierro News — газеты города, который привык прятаться в тумане.
              Мы пришли, чтобы этот туман рассеивать: заголовок за заголовком, район за районом.
            </p>
            <p>
              Мы не обещаем писать только приятное. Мы обещаем писать честно: о рейдах в Garcia и о победах в Ocean Flats,
              о решениях мэрии и о людях, которые эти решения проживают. Каждый район — наша колонка, каждый житель —
              наш источник.
            </p>
            <p>Пишите нам. Спорьте с нами. Читайте нас по утрам. Этот город заслуживает своей газеты.</p>
          </div>
          <Signature className="mt-6 h-20 w-72 text-ink dark:text-[#e9e4da]" />
        </Reveal>
      </div>
    </section>
  );
}
