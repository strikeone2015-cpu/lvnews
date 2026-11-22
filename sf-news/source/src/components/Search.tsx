import { AnimatePresence, motion } from 'framer-motion';
import { Search as SearchIcon, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { articles, fullText } from '../data/articles';
import { districtById } from '../data/districts';
import { navigate } from '../router';
import { useApp } from '../store';
import { fmtDate } from '../utils';

const norm = (s: string) => s.toLowerCase().replace(/ё/g, 'е');

export default function Search() {
  const { searchOpen, setSearchOpen } = useApp();
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [setSearchOpen]);

  useEffect(() => {
    if (searchOpen) setTimeout(() => input.current?.focus(), 50);
    else setQ('');
  }, [searchOpen]);

  const results = useMemo(() => {
    const t = norm(q.trim());
    if (!t) return articles.slice(0, 5);
    const words = t.split(/\s+/);
    return articles
      .map((a) => {
        const title = norm(a.title);
        const body = norm(fullText(a) + ' ' + districtById(a.district).name + ' ' + districtById(a.district).section);
        if (!words.every((w) => body.includes(w))) return null;
        const score = words.reduce((s, w) => s + (title.includes(w) ? 3 : 1), 0);
        return { a, score };
      })
      .filter(Boolean)
      .sort((x, y) => y!.score - x!.score)
      .map((r) => r!.a);
  }, [q]);

  useEffect(() => setSel(0), [q]);

  const open = (id: string) => {
    setSearchOpen(false);
    navigate(`#article-${id}`);
  };

  const snippet = (text: string) => {
    const t = q.trim();
    if (!t) return text.slice(0, 120) + '…';
    const i = norm(text).indexOf(norm(t.split(/\s+/)[0]));
    const start = Math.max(0, i - 40);
    return (start > 0 ? '…' : '') + text.slice(start, start + 140) + '…';
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/30 px-4 pt-[10vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Поиск по San Fierro News"
            initial={{ y: -20, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="glass w-full max-w-2xl overflow-hidden border border-white/20 shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-fg/15 px-5 py-4">
              <SearchIcon size={20} className="text-[var(--muted)]" aria-hidden />
              <input
                ref={input}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
                  if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
                  if (e.key === 'Enter' && results[sel]) open(results[sel].id);
                }}
                placeholder="Рейд, мэр, гонки, Chinatown…"
                className="flex-1 bg-transparent font-display text-2xl outline-none placeholder:opacity-60"
                aria-label="Поисковый запрос"
              />
              <button onClick={() => setSearchOpen(false)} aria-label="Закрыть поиск" className="grid h-8 w-8 place-items-center">
                <X size={18} />
              </button>
            </div>
            <p className="px-5 pt-3 font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--muted)]">
              {q.trim() ? `Найдено: ${results.length}` : 'Свежие материалы'}
            </p>
            <ul className="max-h-[55vh] overflow-y-auto p-2" role="listbox">
              {results.length === 0 && (
                <li className="px-3 py-8 text-center font-serif italic text-[var(--muted)]">Ничего не нашлось. Кажется, туман слишком густой.</li>
              )}
              {results.map((a, i) => {
                const d = districtById(a.district);
                return (
                  <li key={a.id} role="option" aria-selected={i === sel}>
                    <button
                      onClick={() => open(a.id)}
                      onMouseEnter={() => setSel(i)}
                      className={`flex w-full gap-4 p-3 text-left transition ${i === sel ? 'bg-fg/[0.07]' : ''}`}
                    >
                      <img src={a.coverSm} alt="" className="h-16 w-24 shrink-0 object-cover grayscale" />
                      <span className="min-w-0">
                        <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: d.color }}>
                          {d.section} · {d.name} · {fmtDate(a.date)}
                        </span>
                        <span className="block font-display text-[17px] font-bold leading-snug">{a.title}</span>
                        <span className="line-clamp-1 block font-serif text-[13px] text-[var(--muted)]">{snippet(a.lead)}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="flex justify-between border-t border-fg/15 px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
              <span>↑↓ выбор · Enter открыть</span>
              <span>Esc закрыть</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
