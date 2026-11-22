import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, Check, Link2, MessageCircle, Share2 } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { articles, getArticle, sampleLetters, type Article, type Letter } from '../data/articles';
import { districts } from '../data/districts';
import { navigate } from '../router';
import { fmtDate, fmtTime, fmtViews, readLabel } from '../utils';
import { MediumCard } from './Cards';
import { DistrictTag, EditorPortrait, NewsImage, Reveal } from './ui';

function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return (
    <motion.div
      data-colored
      className="glow-box-red fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-bridge"
      style={{ scaleX }}
      role="progressbar"
      aria-label="Прогресс чтения"
    />
  );
}

function Share({ a }: { a: Article }) {
  const [toast, setToast] = useState('');
  const url = window.location.href;
  const copy = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast(msg);
    } catch {
      setToast('Не удалось скопировать — выделите адрес в строке браузера');
    }
    setTimeout(() => setToast(''), 2600);
  };
  const btn = 'inline-flex items-center gap-2 border border-[var(--rule)] px-3 py-2 font-sans text-[11px] font-semibold uppercase tracking-widest transition hover:bg-[var(--fg)] hover:text-[var(--bg)]';
  return (
    <div className="relative">
      <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--muted)]">
        <Share2 size={12} /> Поделиться
      </p>
      <div className="flex flex-wrap gap-2">
        <button className={btn} onClick={() => copy(url, 'Ссылка скопирована')}>
          <Link2 size={14} /> Ссылка
        </button>
        <button className={btn} onClick={() => copy(`📰 **${a.title}**\n${a.subtitle}\n${url}`, 'Сообщение для Discord скопировано — вставьте его в канал')}>
          <MessageCircle size={14} /> Discord
        </button>
        <a className={btn} href={`https://vk.com/share.php?url=${encodeURIComponent(url)}&title=${encodeURIComponent(a.title)}`} target="_blank" rel="noreferrer">
          <span className="font-bold">VK</span>
        </a>
      </div>
      <AnimatePresence>
        {toast && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 inline-flex items-center gap-2 font-mono text-[11px] text-teal"
          >
            <Check size={13} /> {toast}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function Letters() {
  const [letters, setLetters] = useState<Letter[]>(sampleLetters);
  const [name, setName] = useState('');
  const [district, setDistrict] = useState('Downtown');
  const [text, setText] = useState('');
  const [err, setErr] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || text.trim().length < 5) {
      setErr('Укажите имя и напишите хотя бы пару слов.');
      return;
    }
    setErr('');
    // Подключите сюда backend, чтобы письма сохранялись для всех читателей.
    setLetters([{ name: name.trim(), district, text: text.trim(), date: new Date().toISOString() }, ...letters]);
    setText('');
  };

  const field = 'w-full border-b border-rule/40 bg-transparent py-2 font-serif text-[16px] outline-none transition focus:border-bridge';

  return (
    <section aria-labelledby="letters-title" className="mt-16">
      <div className="rule-double" />
      <h2 id="letters-title" className="ink-text pt-3 font-display text-3xl font-black italic">
        Письма в редакцию
      </h2>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--muted)]">{letters.length} писем</p>

      <form onSubmit={submit} className="mt-8 border border-[var(--rule)] bg-[var(--card)] p-6" noValidate>
        <p className="font-old text-lg italic">Уважаемая редакция!</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">Ваше имя</span>
            <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Имя_Фамилия" autoComplete="name" />
          </label>
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">Район</span>
            <select className={`${field} cursor-pointer`} value={district} onChange={(e) => setDistrict(e.target.value)}>
              {districts.map((d) => (
                <option key={d.id} className="text-ink">{d.name}</option>
              ))}
            </select>
          </label>
        </div>
        <label className="mt-4 block">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">Письмо</span>
          <textarea className={`${field} min-h-[110px] resize-y leading-relaxed`} value={text} onChange={(e) => setText(e.target.value)} placeholder="Пишу вам по поводу…" />
        </label>
        {err && <p className="mt-2 font-mono text-[12px] text-bridge" role="alert">{err}</p>}
        <button type="submit" className="mt-5 bg-[var(--fg)] px-5 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--bg)] transition hover:bg-bridge hover:text-white">
          Отправить письмо
        </button>
      </form>

      <ul className="mt-8 space-y-6">
        <AnimatePresence initial={false}>
          {letters.map((l) => (
            <motion.li
              key={l.date + l.name}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="relative border-l-2 border-gold pl-5"
            >
              <p className="font-serif text-[17px] italic leading-relaxed">«{l.text}»</p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[var(--muted)]">
                — {l.name}, {l.district} · {fmtDate(l.date)}, {fmtTime(l.date)}
              </p>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}

export default function ArticlePage({ id }: { id: string }) {
  const a = getArticle(id)!;
  useEffect(() => {
    document.title = `${a.title} — San Fierro News`;
    return () => {
      document.title = 'SAN FIERRO NEWS — Официальное издание города San Fierro';
    };
  }, [a]);

  const related = [
    ...articles.filter((x) => x.id !== a.id && x.district === a.district),
    ...articles.filter((x) => x.id !== a.id && x.district !== a.district).sort((x, y) => y.views - x.views),
  ].slice(0, 3);

  return (
    <article className="mx-auto max-w-[1400px] px-4 pb-10 md:px-8" aria-labelledby="a-title">
      <Progress />
      <div className="mx-auto max-w-4xl pt-10 text-center">
        <button onClick={() => navigate('')} className="link-u mb-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
          <ArrowLeft size={13} /> На главную
        </button>
        <div className="flex justify-center">
          <DistrictTag id={a.district} size="md" />
        </div>
        <h1 id="a-title" className="ink-text mt-5 font-display text-[clamp(2.2rem,5.5vw,4.6rem)] font-black leading-[1.02] tracking-tight">
          {a.title}
        </h1>
        <p className="mx-auto mt-5 max-w-3xl font-serif text-xl italic leading-snug text-[var(--muted)] md:text-2xl">{a.subtitle}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 border-y border-[var(--rule)] py-4">
          <a href="#author" className="flex items-center gap-3">
            <EditorPortrait className="h-11 w-11" ring={false} />
            <span className="text-left">
              <span className="block font-sans text-sm font-semibold">{a.author}</span>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-gold">Главный редактор</span>
            </span>
          </a>
          <span className="hidden h-8 w-px bg-rule/30 sm:block" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
            <time dateTime={a.date}>{fmtDate(a.date)}, {fmtTime(a.date)}</time> • {readLabel(a.readingTime)} • {fmtViews(a.views)} просмотров
          </span>
        </div>
      </div>

      <figure className="mt-10">
        <NewsImage src={a.cover} alt={a.coverAlt} ratio="aspect-[16/9] md:aspect-[21/9]" eager className="color" />
        <figcaption className="mt-2 font-serif text-[13px] italic text-[var(--muted)]">{a.caption}</figcaption>
      </figure>

      <div className="mx-auto mt-12 grid max-w-6xl gap-12 lg:grid-cols-[1fr_220px]">
        <div>
          <p className="ink-text mb-8 font-serif text-[21px] font-bold leading-relaxed">{a.lead}</p>
          <div className="dropcap columns-rule gap-12 font-serif text-[18px] leading-[1.75] xl:columns-2">
            {a.body.map((b, i) => {
              if (b.type === 'p') return <p key={i} className="mb-5 [text-wrap:pretty]">{b.text}</p>;
              if (b.type === 'h')
                return (
                  <h2 key={i} className="ink-text mb-4 mt-8 break-after-avoid font-display text-2xl font-bold [column-span:all]">
                    {b.text}
                  </h2>
                );
              if (b.type === 'quote')
                return (
                  <blockquote key={i} className="my-10 border-l-4 border-gold py-2 pl-6 [column-span:all] md:pl-10">
                    <p className="font-display text-3xl italic leading-tight md:text-4xl">«{b.text}»</p>
                    {b.who && <footer className="mt-3 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">— {b.who}</footer>}
                  </blockquote>
                );
              return (
                <figure key={i} className="my-10 [column-span:all]">
                  <NewsImage src={b.src} alt={b.alt} />
                  {b.caption && <figcaption className="mt-2 font-serif text-[13px] italic text-[var(--muted)]">{b.caption}</figcaption>}
                </figure>
              );
            })}
          </div>
          <p className="mt-8 text-center font-display text-2xl text-[var(--muted)]" aria-hidden>
            ✦ ✦ ✦
          </p>
        </div>
        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          <Share a={a} />
          <div className="border-t border-[var(--rule)] pt-4 font-mono text-[10px] uppercase leading-relaxed tracking-widest text-[var(--muted)]">
            Нашли ошибку или знаете больше? Напишите в «Письма в редакцию» ниже.
          </div>
        </aside>
      </div>

      <div className="mx-auto max-w-6xl">
        <section aria-labelledby="rel-title" className="mt-16">
          <div className="rule-thick" />
          <h2 id="rel-title" className="ink-text pt-3 font-display text-3xl font-black">Читайте также</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {related.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.08} className={i > 0 ? 'md:col-rule md:pl-8' : ''}>
                <MediumCard a={r} />
              </Reveal>
            ))}
          </div>
        </section>
        <div className="max-w-3xl">
          <Letters />
        </div>
      </div>
    </article>
  );
}
