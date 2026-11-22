import { AnimatePresence, motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErr('Похоже, в адресе опечатка. Проверьте и попробуйте ещё раз.');
      return;
    }
    // Здесь подключается сервис рассылки (например, POST на ваш backend).
    setErr('');
    setDone(true);
  };

  return (
    <section aria-labelledby="nl-title" className="relative overflow-hidden bg-[var(--bg-2)]">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-8 md:py-20">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-bridge">Каждое утро в 07:00</p>
          <h2 id="nl-title" className="ink-text mt-3 font-display text-4xl font-black leading-[1.05] md:text-5xl">
            Подпишитесь на утренний выпуск
          </h2>
          <p className="mt-4 max-w-md font-serif text-lg italic text-[var(--muted)]">
            Пять главных новостей San Fierro, колонка редактора и прогноз тумана — раньше, чем город проснётся.
          </p>
        </div>
        <div>
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="border border-[var(--rule)] p-6 font-mono" role="status">
                <p className="text-sm uppercase tracking-widest text-teal">✓ Подписка оформлена</p>
                <p className="mt-2 text-[13px] text-[var(--muted)]">Первый утренний выпуск придёт на {email}.</p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} exit={{ opacity: 0 }} noValidate>
                <label htmlFor="nl-email" className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
                  Ваш e-mail:
                </label>
                <div className="typeline mt-2 flex items-center gap-3 pb-2">
                  <span className="font-mono text-xl text-bridge" aria-hidden>
                    &gt;
                  </span>
                  <input
                    id="nl-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="reporter@sfnews.sa"
                    className="w-full bg-transparent font-mono text-xl outline-none placeholder:opacity-60"
                    aria-invalid={!!err}
                    aria-describedby={err ? 'nl-err' : undefined}
                  />
                  <span className="caret font-mono text-xl" aria-hidden>
                    ▌
                  </span>
                </div>
                {err && (
                  <p id="nl-err" className="mt-2 font-mono text-[12px] text-bridge">
                    {err}
                  </p>
                )}
                <button
                  type="submit"
                  className="glow-box-red mt-6 inline-flex items-center gap-2 bg-bridge px-6 py-3 font-sans text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:brightness-110"
                >
                  Подписаться <Send size={14} />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
