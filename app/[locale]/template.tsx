'use client';

import { motion } from 'framer-motion';

/** Page transition: each route fades in (opacity only, so fixed-position dialogs inside pages are unaffected). Disabled by MotionConfig for reduced motion. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
