import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { heroArticle as a } from '../data/articles';
import { articleHref } from '../router';
import { fmtDate, readLabel } from '../utils';
import { DistrictTag, Fog } from './ui';

function Typewriter({ text, start }: { text: string; start: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setN(text.length);
      return;
    }
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= text.length) clearInterval(t);
    }, 42);
    return () => clearInterval(t);
  }, [start, text]);
  return (
    <span className="relative block" aria-label={text}>
      <span aria-hidden className="invisible">{text}</span>
      <span aria-hidden className="absolute inset-0">
        {text.slice(0, n)}
        <span className="caret ml-1 inline-block w-[0.06em] translate-y-[0.08em] bg-bridge" style={{ height: '0.85em' }} />
      </span>
    </span>
  );
}

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const fogX = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const fogOpacity = useTransform(scrollYProgress, [0, 1], [0.9, 0.35]);

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative mx-auto mt-6 max-w-[1400px] px-4 md:px-8">
      <div className="hero-box relative overflow-hidden bg-[#0e1a24] text-[#f4efe6]">
        <motion.div style={{ y: imgY }} className="absolute inset-x-0 -top-[10%] h-[120%]">
          <div className="halftone color hero-img h-full w-full">
            <img src={a.cover} alt={a.coverAlt} className="h-full w-full object-cover" loading="eager" />
          </div>
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,26,36,0.15)_0%,rgba(14,26,36,0.35)_45%,rgba(14,26,36,0.92)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,26,36,0.75)_0%,rgba(14,26,36,0)_65%)]" />
        <motion.div style={{ x: fogX, opacity: fogOpacity }} className="absolute inset-0">
          <Fog />
        </motion.div>

        <div className="relative flex min-h-[78vh] flex-col justify-end p-6 sm:p-10 md:min-h-[640px] md:p-14">
          <div className="max-w-4xl">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span data-colored className="glow-box-red bg-bridge px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-white">
                Главная новость
              </span>
              <span className="[&>span]:!border-white/50 [&>span]:!text-white">
                <DistrictTag id={a.district} />
              </span>
            </div>
            <h2 id="hero-title" className="relative font-display text-[clamp(2.2rem,6vw,5.4rem)] font-black leading-[0.98] tracking-tight">
              <Typewriter text={a.title} start={ready} />
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.6, duration: 0.8 }}
              className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-white/85 md:text-xl"
            >
              {a.lead}
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ delay: 2, duration: 0.8 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
            >
              <a
                href={articleHref(a.id)}
                className="group inline-flex items-center gap-3 border border-white/80 px-5 py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] transition hover:bg-[#f4efe6] hover:text-ink"
              >
                Читать полностью
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <div className="font-mono text-[11px] uppercase tracking-wider text-white/70">
                <a href="#author" className="link-u text-white">Автор: {a.author}</a>
                <span className="mx-2">•</span>
                <time dateTime={a.date}>{fmtDate(a.date)}</time>
                <span className="mx-2">•</span>
                {readLabel(a.readingTime)}
              </div>
            </motion.div>
          </div>
        </div>
        <p className="absolute bottom-3 right-4 hidden max-w-xs text-right font-serif text-[11px] italic text-white/55 md:block">{a.caption}</p>
      </div>
    </section>
  );
}
