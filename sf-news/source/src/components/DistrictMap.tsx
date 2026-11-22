import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { articles } from '../data/articles';
import { districts, districtById, type DistrictId } from '../data/districts';
import { useApp } from '../store';
import { plural } from '../utils';
import { goDistrict } from './Header';
import { icons, SectionTitle } from './ui';

const shapes: Record<DistrictId, { points: string; label: [number, number] }> = {
  'juniper-hill': { points: '92,150 212,108 236,196 204,292 96,284 74,214', label: [150, 205] },
  chinatown: { points: '212,108 332,94 326,174 236,196', label: [272, 145] },
  downtown: { points: '332,94 468,82 502,172 384,204 326,174', label: [410, 140] },
  garcia: { points: '236,196 326,174 384,204 374,312 254,332 204,292', label: [298, 255] },
  'easter-basin': { points: '384,204 502,172 546,262 524,372 434,384 374,312', label: [460, 285] },
  doherty: { points: '254,332 374,312 434,384 404,452 274,454', label: [340, 395] },
  'ocean-flats': { points: '96,284 204,292 254,332 274,454 152,456 84,388', label: [172, 375] },
};

export default function DistrictMap() {
  const { district, setDistrict } = useApp();
  const [hover, setHover] = useState<DistrictId | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const box = useRef<HTMLDivElement>(null);
  const count = (id: DistrictId) => articles.filter((a) => a.district === id).length;

  const pick = (id: DistrictId) => goDistrict(district === id ? null : id, setDistrict);

  return (
    <section aria-labelledby="map-title" className="mx-auto max-w-[1400px] px-4 md:px-8">
      <SectionTitle id="map-title" kicker="Нажмите на район, чтобы отфильтровать ленту" title="Карта новостей San Fierro" />
      <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div
          ref={box}
          className="relative overflow-hidden border border-[var(--rule)] bg-[var(--bg-2)]"
          onMouseMove={(e) => {
            const r = box.current!.getBoundingClientRect();
            setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
          }}
        >
          <svg viewBox="0 0 640 520" className="block h-auto w-full" role="group" aria-label="Интерактивная карта районов San Fierro">
            <defs>
              <pattern id="waves" width="22" height="12" patternUnits="userSpaceOnUse">
                <path d="M0 8 Q 5.5 3 11 8 T 22 8" fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.28" />
              </pattern>
              <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" strokeWidth="0.6" opacity="0.18" />
              </pattern>
              <filter id="rough">
                <feTurbulence baseFrequency="0.04" numOctaves="2" result="t" />
                <feDisplacementMap in="SourceGraphic" in2="t" scale="3" />
              </filter>
            </defs>
            <rect width="640" height="520" fill="url(#waves)" className="text-teal" />

            {/* Гант-бридж */}
            <g className="text-bridge" aria-hidden>
              <line x1="214" y1="112" x2="168" y2="0" stroke="currentColor" strokeWidth="4" />
              <line x1="206" y1="114" x2="160" y2="2" stroke="currentColor" strokeWidth="1" opacity="0.6" />
              <rect x="190" y="58" width="9" height="16" fill="currentColor" transform="rotate(-22 194 66)" />
              <rect x="174" y="20" width="9" height="16" fill="currentColor" transform="rotate(-22 178 28)" />
              <text x="128" y="56" className="fill-current font-mono" fontSize="10" letterSpacing="2">GANT BRIDGE</text>
            </g>
            <text x="560" y="110" className="fill-current font-old italic" fontSize="14" opacity="0.55" aria-hidden>
              Залив
            </text>
            <text x="20" y="500" className="fill-current font-old italic" fontSize="14" opacity="0.55" aria-hidden>
              Тихий океан
            </text>

            <g filter="url(#rough)">
              {districts.map((d) => {
                const s = shapes[d.id];
                const active = district === d.id;
                const hot = hover === d.id || active;
                return (
                  <g key={d.id}>
                    <polygon
                      points={s.points}
                      fill={d.color}
                      fillOpacity={hot ? 0.6 : 0.16}
                      stroke="currentColor"
                      strokeWidth={active ? 2.4 : 1.1}
                      className="cursor-pointer text-[var(--fg)] outline-none transition-[fill-opacity] duration-300 focus-visible:[stroke-width:3]"
                      tabIndex={0}
                      role="button"
                      aria-pressed={active}
                      aria-label={`${d.name} — ${d.section}: ${count(d.id)} ${plural(count(d.id), ['новость', 'новости', 'новостей'])}`}
                      onMouseEnter={() => setHover(d.id)}
                      onMouseLeave={() => setHover(null)}
                      onFocus={() => setHover(d.id)}
                      onBlur={() => setHover(null)}
                      onClick={() => pick(d.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          pick(d.id);
                        }
                      }}
                    />
                    <polygon points={s.points} fill="url(#hatch)" className="pointer-events-none text-[var(--fg)]" />
                  </g>
                );
              })}
            </g>
            {districts.map((d) => {
              const [x, y] = shapes[d.id].label;
              const hot = hover === d.id || district === d.id;
              return (
                <g key={d.id} className="pointer-events-none" aria-hidden>
                  <text x={x} y={y} textAnchor="middle" fontSize={hot ? 15 : 13} className="fill-[var(--fg)] font-display font-bold transition-all">
                    {d.name}
                  </text>
                  <text x={x} y={y + 15} textAnchor="middle" fontSize="9" letterSpacing="1.5" className="fill-[var(--muted)] font-mono uppercase">
                    {d.section}
                  </text>
                </g>
              );
            })}
            {/* роза ветров */}
            <g transform="translate(590 460)" className="text-[var(--fg)]" aria-hidden>
              <circle r="22" fill="none" stroke="currentColor" strokeWidth="0.8" />
              <path d="M0 -20 L5 0 L0 20 L-5 0 Z" fill="currentColor" />
              <text y="-26" textAnchor="middle" fontSize="10" className="fill-current font-mono">С</text>
            </g>
          </svg>

          <AnimatePresence>
            {hover && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="glass pointer-events-none absolute z-10 hidden w-52 border border-rule/30 p-3 shadow-xl md:block"
                style={{ left: Math.min(pos.x + 16, (box.current?.clientWidth ?? 600) - 220), top: Math.max(pos.y - 70, 8) }}
              >
                <p className="font-display text-lg font-bold">{districtById(hover).name}</p>
                <p className="font-mono text-[10px] uppercase tracking-widest" style={{ color: districtById(hover).color }}>
                  {districtById(hover).section}
                </p>
                <p className="mt-1 font-serif text-sm italic text-[var(--muted)]">
                  {count(hover)} {plural(count(hover), ['новость', 'новости', 'новостей'])} в выпуске
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <ul className="divide-y divide-rule/20 border-y border-[var(--rule)]">
          {districts.map((d) => {
            const Icon = icons[d.icon];
            const active = district === d.id;
            return (
              <li key={d.id}>
                <button
                  onClick={() => pick(d.id)}
                  onMouseEnter={() => setHover(d.id)}
                  onMouseLeave={() => setHover(null)}
                  aria-pressed={active}
                  className={`group flex w-full items-center gap-4 px-2 py-3 text-left transition ${active ? 'bg-[var(--card)]' : 'hover:bg-[var(--card)]'}`}
                >
                  <span data-colored className="grid h-9 w-9 shrink-0 place-items-center border" style={{ borderColor: d.color, color: d.color }}>
                    <Icon size={16} aria-hidden />
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-lg font-bold leading-tight">{d.name}</span>
                    <span className="block font-serif text-[13px] italic text-[var(--muted)]">{d.blurb}</span>
                  </span>
                  <span className="font-display text-3xl font-black tabular-nums" style={{ color: active ? d.color : undefined }} data-colored={active || undefined}>
                    {count(d.id)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
