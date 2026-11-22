import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

/** Курсор-капля чернил: только для мыши, отключается при reduced motion */
export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { damping: 30, stiffness: 500, mass: 0.4 });
  const sy = useSpring(y, { damping: 30, stiffness: 500, mass: 0.4 });
  const [big, setBig] = useState(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setOn(true);
    document.documentElement.classList.add('has-ink-cursor');
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement;
      setBig(!!t.closest('a,button,input,textarea,[role="button"],label'));
    };
    window.addEventListener('mousemove', move);
    return () => {
      window.removeEventListener('mousemove', move);
      document.documentElement.classList.remove('has-ink-cursor');
    };
  }, [x, y]);

  if (!on) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200] rounded-full mix-blend-difference"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%', background: '#f4efe6' }}
      animate={{ width: big ? 34 : 10, height: big ? 34 : 10, opacity: big ? 0.9 : 1 }}
      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
    />
  );
}
