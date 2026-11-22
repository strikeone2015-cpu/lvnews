import { motion } from 'framer-motion';
import { Fog } from './ui';

const lines = ['San', 'Fierro', 'News'];

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-[#F4EFE6] text-ink"
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
      role="status"
      aria-label="Загрузка San Fierro News"
    >
      <div className="text-[#9fb3bf]">
        <Fog />
      </div>
      <div className="relative text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-4 font-mono text-[10px] uppercase tracking-[0.4em] text-[#5b564e]"
        >
          Печатный станок запущен
        </motion.p>
        {lines.map((l, i) => (
          <div key={l} className="overflow-hidden">
            <motion.div
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={{ clipPath: 'inset(0 0% 0 0)' }}
              transition={{ delay: 0.2 + i * 0.45, duration: 0.5, ease: [0.7, 0, 0.3, 1] }}
              className="font-mast text-[18vw] leading-[0.95] md:text-[120px]"
            >
              {l}
            </motion.div>
          </div>
        ))}
        <motion.div
          className="mx-auto mt-4 h-[3px] bg-ink"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ delay: 0.3, duration: 1.6, ease: 'easeInOut' }}
        />
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="mt-3 font-old italic">
          Выпуск №01 • Evolve RP
        </motion.p>
      </div>
    </motion.div>
  );
}
