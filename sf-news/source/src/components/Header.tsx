import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Newspaper, Search, Sun, CloudFog, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { districts, type DistrictId } from '../data/districts';
import { navigate } from '../router';
import { useApp } from '../store';
import Ticker from './Ticker';
import { icons } from './ui';

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const date = now.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <span className="flex items-center gap-3">
      <span className="capitalize">{date}</span>
      <span aria-hidden className="opacity-40">|</span>
      <time className="tabular-nums" aria-live="off">
        {now.toLocaleTimeString('ru-RU')}
      </time>
    </span>
  );
}

function Controls({ compact = false }: { compact?: boolean }) {
  const { dark, setDark, print, setPrint, setSearchOpen } = useApp();
  const btn =
    'grid h-9 w-9 place-items-center border border-transparent transition hover:border-[var(--rule)] hover:bg-[var(--card)]';
  return (
    <div className="flex items-center gap-1">
      <button className={btn} onClick={() => setSearchOpen(true)} aria-label="Поиск по газете (Ctrl+K)" title="Поиск (Ctrl+K)">
        <Search size={17} />
      </button>
      <button
        className={`${btn} ${print ? 'border-[var(--rule)]' : ''}`}
        onClick={() => setPrint(!print)}
        aria-pressed={print}
        aria-label="Печатная версия"
        title="Печатная версия"
      >
        <Newspaper size={17} />
      </button>
      <button
        className={btn}
        onClick={() => {
          if (print) setPrint(false);
          setDark(!dark);
        }}
        aria-pressed={dark}
        aria-label={dark ? 'Дневной выпуск' : 'Ночной выпуск'}
        title={dark ? 'Дневной выпуск' : 'Ночной выпуск'}
      >
        {dark ? <Sun size={17} /> : <Moon size={17} />}
      </button>
      {!compact && <span className="sr-only">Панель управления</span>}
    </div>
  );
}

export function goDistrict(id: DistrictId | null, setDistrict: (d: DistrictId | null) => void) {
  setDistrict(id);
  if (window.location.hash && !window.location.hash.startsWith('#district')) navigate('');
  setTimeout(() => document.getElementById('lenta')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
}

function Nav({ small = false, onPick }: { small?: boolean; onPick?: () => void }) {
  const { district, setDistrict } = useApp();
  return (
    <ul className={`flex items-center ${small ? 'gap-0.5' : 'flex-wrap justify-center gap-x-1 xl:gap-x-2'} `}>
      {districts.map((d) => {
        const Icon = icons[d.icon];
        const active = district === d.id;
        return (
          <li key={d.id}>
            <button
              onClick={() => {
                goDistrict(active ? null : d.id, setDistrict);
                onPick?.();
              }}
              aria-pressed={active}
              className={`group relative flex items-center gap-1.5 whitespace-nowrap px-2 py-2 transition ${
                small ? 'text-[11px]' : 'text-[12px] xl:px-3'
              } font-sans font-semibold uppercase tracking-[0.12em] ${active ? 'text-bridge' : 'hover:text-bridge'}`}
            >
              <span data-colored className="h-1.5 w-1.5 rounded-full" style={{ background: d.color }} aria-hidden />
              <Icon size={13} className="opacity-60" aria-hidden />
              <span>{d.name}</span>
              {!small && <span className="hidden font-normal normal-case tracking-normal text-[var(--muted)] 2xl:inline">· {d.section}</span>}
              <span
                className={`absolute inset-x-2 bottom-0.5 h-[2px] origin-left bg-bridge transition-transform duration-300 ${
                  active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default function Header() {
  const [compact, setCompact] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const on = () => setCompact(window.scrollY > 320);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <>
      <header className="relative z-30 mx-auto max-w-[1400px] px-4 md:px-8" id="top">
        {/* верхняя полоса */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted)] md:text-[11px]">
          <Clock />
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 sm:flex">
              <CloudFog size={13} aria-hidden /> San Fierro • Туман • 14°C
            </span>
            <span className="font-bold text-[var(--fg)]">Выпуск №01</span>
            <span className="hidden md:inline">Цена: 5 SA$</span>
          </div>
        </div>
        <div className="rule-thick" />

        {/* шапка */}
        <div className="relative py-5 text-center md:py-8">
          <div className="absolute right-0 top-4 hidden md:block print-hide">
            <Controls />
          </div>
          <div className="absolute left-0 top-4 hidden font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-[var(--muted)] md:block">
            Основана в 2026
            <br />
            Ежедневное издание
          </div>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate(''); }} aria-label="San Fierro News — на главную" className="inline-block">
            <h1 className="foil ink-text select-none font-mast text-[13vw] leading-[0.9] sm:text-[11vw] lg:text-[124px]">
              San Fierro News
            </h1>
          </a>
          <p className="mt-3 font-old text-[13px] italic tracking-wide md:text-base">
            Официальное издание города San Fierro <span className="text-gold" aria-hidden>✦</span> Evolve RP
          </p>
          <div className="mt-3 flex justify-center md:hidden">
            <Controls />
          </div>
        </div>
        <div className="rule-double" />

        {/* навигация */}
        <nav aria-label="Разделы-районы" className="hidden lg:block">
          <Nav />
        </nav>
        <div className="flex items-center justify-between py-1 lg:hidden">
          <button onClick={() => setMenu(true)} className="flex items-center gap-2 py-2 font-sans text-xs font-semibold uppercase tracking-widest" aria-expanded={menu}>
            <Menu size={18} /> Районы
          </button>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">7 районов · 7 разделов</span>
        </div>
        <Ticker />
      </header>

      {/* компактная липкая шапка */}
      <AnimatePresence>
        {compact && (
          <motion.div
            initial={{ y: -80 }}
            animate={{ y: 0 }}
            exit={{ y: -80 }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            className="glass fixed inset-x-0 top-0 z-40 border-b border-rule/30 shadow-[0_8px_30px_-20px_rgba(0,0,0,.5)] print-hide"
          >
            <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-1.5 md:px-8">
              <a href="#" onClick={(e) => { e.preventDefault(); navigate(''); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="font-mast text-2xl leading-none md:text-[28px]">
                San Fierro News
              </a>
              <nav aria-label="Разделы (компактно)" className="no-scrollbar hidden overflow-x-auto xl:block">
                <Nav small />
              </nav>
              <div className="flex items-center gap-1">
                <button onClick={() => setMenu(true)} className="grid h-9 w-9 place-items-center xl:hidden" aria-label="Открыть меню районов">
                  <Menu size={18} />
                </button>
                <Controls compact />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* мобильное меню */}
      <AnimatePresence>
        {menu && (
          <motion.div className="fixed inset-0 z-[70] print-hide" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/40" onClick={() => setMenu(false)} />
            <motion.nav
              aria-label="Меню районов"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 260 }}
              className="glass absolute inset-y-0 left-0 w-[82%] max-w-sm border-r border-rule/30 p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mast text-3xl">SF News</span>
                <button onClick={() => setMenu(false)} aria-label="Закрыть меню" className="grid h-9 w-9 place-items-center">
                  <X size={20} />
                </button>
              </div>
              <div className="rule-double mb-2" />
              <div className="[&_ul]:flex-col [&_ul]:items-stretch [&_button]:w-full [&_button]:py-3 [&_button]:text-sm">
                <Nav onPick={() => setMenu(false)} />
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
