import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function Preloader() {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem('sg-intro');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!show) return;
    try {
      sessionStorage.setItem('sg-intro', '1');
    } catch {
      /* storage unavailable: intro simply plays again next time */
    }
    const t = window.setTimeout(() => setShow(false), reduce ? 300 : 1800);
    return () => window.clearTimeout(t);
  }, [show, reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="preloader"
          aria-hidden="true"
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
        >
          <svg viewBox="0 0 120 150">
            <motion.path
              d="M10 150 V60 A50 50 0 0 1 110 60 V150"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.3, ease: 'easeInOut' }}
            />
          </svg>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}>
            Shubhankar Group
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}