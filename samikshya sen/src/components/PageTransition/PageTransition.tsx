import { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './PageTransition.module.css';

interface PageTransitionProps {
  children: ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.35 }}
        className={styles.wrapper}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
