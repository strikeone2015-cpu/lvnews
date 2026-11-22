import { archive } from '../data/articles';
import { SectionTitle } from './ui';

const tilt = [-2.5, 1.8, -1.2, 2.6, -2, 1.4];

export default function Archive() {
  return (
    <section aria-labelledby="archive-title" className="mx-auto max-w-[1400px] px-4 md:px-8">
      <SectionTitle id="archive-title" kicker="Листайте вправо →" title="Архив выпусков" />
      <ul className="no-scrollbar -mx-4 flex snap-x gap-10 overflow-x-auto px-6 pb-10 pt-6 md:-mx-8 md:px-10" tabIndex={0} aria-label="Обложки выпусков">
        {archive.map((is, i) => (
          <li key={is.no + is.date} className="snap-start">
            <a
              href="#lenta"
              className="group relative block w-[230px] transition-transform duration-500 hover:-translate-y-3 hover:!rotate-0 md:w-[260px]"
              style={{ transform: `rotate(${tilt[i % tilt.length]}deg)` }}
              aria-label={`${is.no} от ${is.date}: ${is.headline}`}
            >
              {/* стопка листов */}
              <span className="absolute inset-0 translate-x-2 translate-y-2 rotate-2 bg-[#e6dfd1] shadow-md" aria-hidden />
              <span className="absolute inset-0 translate-x-1 translate-y-1 -rotate-1 bg-[#ece6d9] shadow-md" aria-hidden />
              <span className="relative block bg-[#f7f3ea] p-3 text-ink shadow-[0_20px_30px_-15px_rgba(0,0,0,.45)]">
                <span className="flex justify-between border-b border-ink/70 pb-1 font-mono text-[8px] uppercase tracking-wider">
                  <span>{is.no}</span>
                  <span>{is.date}</span>
                </span>
                <span className="block py-1.5 text-center font-mast text-[22px] leading-none">San Fierro News</span>
                <span className="block border-y-[3px] border-double border-ink/80" />
                <span className="mt-2 block font-display text-[19px] font-black leading-tight">{is.headline}</span>
                <span className="halftone mt-2 block aspect-[4/3]">
                  <img src={is.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                </span>
                <span className="mt-2 grid grid-cols-3 gap-1.5" aria-hidden>
                  {[0, 1, 2].map((c) => (
                    <span key={c} className="space-y-1">
                      {[0, 1, 2, 3].map((l) => (
                        <span key={l} className="block h-[3px] bg-ink/25" style={{ width: `${70 + ((c * 7 + l * 13) % 30)}%` }} />
                      ))}
                    </span>
                  ))}
                </span>
                <span className="mt-2 block text-center font-mono text-[9px] uppercase tracking-[0.2em] text-bridge">{is.label}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
