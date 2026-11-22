import { motion } from 'framer-motion';
import { navigate } from '../router';
import { Fog } from './ui';

export default function NotFound() {
  return (
    <section className="relative mx-auto my-6 max-w-[1400px] overflow-hidden px-4 md:px-8" aria-labelledby="nf-title">
      <div className="relative grid min-h-[70vh] place-items-center overflow-hidden bg-fog text-[#e9e4da]" data-colored>
        <Fog />
        <div className="relative px-6 text-center">
          <motion.p
            className="font-display text-[34vw] font-black leading-none opacity-20 md:text-[260px]"
            animate={{ opacity: [0.08, 0.25, 0.08], filter: ['blur(6px)', 'blur(1px)', 'blur(6px)'] }}
            transition={{ duration: 6, repeat: Infinity }}
            aria-hidden
          >
            404
          </motion.p>
          <h1 id="nf-title" className="-mt-10 font-display text-4xl font-black italic md:-mt-20 md:text-6xl">
            Статья потерялась в тумане
          </h1>
          <p className="mx-auto mt-4 max-w-md font-serif text-lg italic text-[#e9e4da]/70">
            Возможно, её ещё не напечатали, а может быть, её унесло через Gant Bridge. Вернитесь на главную — там видно лучше.
          </p>
          <button
            onClick={() => navigate('')}
            className="mt-8 border border-[#e9e4da]/70 px-6 py-3 font-sans text-xs font-bold uppercase tracking-[0.2em] transition hover:bg-[#e9e4da] hover:text-fog"
          >
            Выйти из тумана
          </button>
        </div>
      </div>
    </section>
  );
}
