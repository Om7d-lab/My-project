'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function Loader() {
  const [show, setShow] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    // Keep it brief — premium, not a wall.
    const seen = sessionStorage.getItem('capri-loaded');
    if (seen) {
      setShow(false);
      return;
    }
    const t = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem('capri-loaded', '1');
    }, reduce ? 300 : 1500);
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col items-center">
            <motion.svg
              width="56"
              height="56"
              viewBox="0 0 32 32"
              fill="none"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <path
                d="M16 2 L28 27 A1 1 0 0 1 27 28.5 L5 28.5 A1 1 0 0 1 4 27 Z"
                stroke="#F6F1E7"
                strokeWidth="1.2"
                fill="none"
              />
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, staggerChildren: 0.15 }}
              >
                <circle cx="16" cy="12" r="1.6" fill="#C4342A" />
                <circle cx="12" cy="19" r="1.6" fill="#5C6B3C" />
                <circle cx="20" cy="19" r="1.6" fill="#C4342A" />
                <circle cx="16" cy="23" r="1.4" fill="#C06A3E" />
              </motion.g>
            </motion.svg>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-5 font-display text-lg font-light tracking-wide2 text-ivory"
            >
              Capri Pizza
            </motion.p>
            <motion.div
              className="mt-4 h-px bg-tomato"
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ duration: reduce ? 0.2 : 1.1, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
