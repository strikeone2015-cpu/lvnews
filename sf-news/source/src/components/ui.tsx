import { motion } from 'framer-motion';
import { Anchor, Briefcase, Feather, Landmark, Lamp, Siren, Trophy, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { districtById, type DistrictId, type IconName } from '../data/districts';
import { fmtDate, readLabel } from '../utils';

export const icons: Record<IconName, LucideIcon> = {
  landmark: Landmark,
  briefcase: Briefcase,
  lantern: Lamp,
  siren: Siren,
  trophy: Trophy,
  feather: Feather,
  anchor: Anchor,
};

export function DistrictTag({ id, size = 'sm' }: { id: DistrictId; size?: 'sm' | 'md' }) {
  const d = districtById(id);
  const Icon = icons[d.icon];
  return (
    <span
      data-colored
      className={`inline-flex items-center gap-1.5 border font-mono uppercase tracking-[0.14em] ${
        size === 'sm' ? 'px-1.5 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[11px]'
      }`}
      style={{ color: d.color, borderColor: d.color }}
    >
      <Icon size={size === 'sm' ? 11 : 13} aria-hidden />
      {d.section}
      <span className="opacity-60">· {d.name}</span>
    </span>
  );
}

export function NewsImage({
  src,
  alt,
  className = '',
  ratio = 'aspect-[16/9]',
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  ratio?: string;
  eager?: boolean;
}) {
  return (
    <div className={`halftone bg-[var(--bg-2)] ${ratio} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Fog({ intensity = 1 }: { intensity?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ opacity: intensity }} aria-hidden>
      <div className="fog-layer fog-a" />
      <div className="fog-layer fog-b" />
      <div className="fog-layer fog-c" />
    </div>
  );
}

/** Стилизованный портрет-заглушка главного редактора */
export function EditorPortrait({ className = '', ring = true }: { className?: string; ring?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-full bg-[#1d2a33] ${ring ? 'ring-2 ring-gold ring-offset-2 ring-offset-[var(--bg)]' : ''} ${className}`}
      role="img"
      aria-label="Портрет главного редактора Rafael Romanov (заглушка)"
    >
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <defs>
          <radialGradient id="pg" cx="50%" cy="30%" r="80%">
            <stop offset="0" stopColor="#3b5566" />
            <stop offset="1" stopColor="#0e1a24" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#pg)" />
        {/* плечи и пиджак */}
        <path d="M8 100 C 12 74, 30 66, 50 66 C 70 66, 88 74, 92 100 Z" fill="#141414" />
        <path d="M42 67 L50 84 L58 67 Z" fill="#e9e4da" />
        <path d="M48 70 L50 86 L52 70 Z" fill="#8a2a1a" />
        {/* шея и голова */}
        <rect x="44" y="52" width="12" height="16" rx="4" fill="#c9a27e" />
        <ellipse cx="50" cy="42" rx="14" ry="17" fill="#d4ad88" />
        {/* шляпа-федора */}
        <path d="M30 32 C 34 29, 66 29, 70 32 C 66 34, 34 34, 30 32 Z" fill="#1a1a1a" />
        <path d="M37 31 C 37 18, 63 18, 63 31 Z" fill="#1a1a1a" />
        <rect x="37" y="27" width="26" height="3" fill="#b8975a" />
      </svg>
    </div>
  );
}

export function Byline({ author, date, minutes, compact = false }: { author: string; date: string; minutes: number; compact?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
      <a href="#author" className="link-u font-semibold text-[var(--fg)]">
        Автор: {author}
      </a>
      <span aria-hidden>•</span>
      <time dateTime={date}>{fmtDate(date)}</time>
      {!compact && (
        <>
          <span aria-hidden>•</span>
          <span>{readLabel(minutes)}</span>
        </>
      )}
    </div>
  );
}

export function SectionTitle({ kicker, title, id }: { kicker: string; title: string; id?: string }) {
  return (
    <div className="mb-6" id={id}>
      <div className="rule-double" />
      <div className="flex items-baseline justify-between gap-4 pt-3">
        <h2 className="ink-text font-display text-2xl font-black tracking-tight md:text-3xl">{title}</h2>
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--muted)]">{kicker}</span>
      </div>
      <div className="rule-thin mt-3" />
    </div>
  );
}
