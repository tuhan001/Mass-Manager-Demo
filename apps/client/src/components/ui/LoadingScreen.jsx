import { motion } from 'framer-motion';

export function LoadingScreen() {
  return (
    <div className="grid min-h-screen place-items-center bg-[var(--page-bg)] p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel w-full max-w-sm rounded-card p-8 text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.1, ease: 'linear' }}
          className="mx-auto h-12 w-12 rounded-full border-4 border-brand-100 border-t-brand-600"
        />
        <p className="mt-5 text-sm font-semibold text-ink-700 dark:text-ink-100">Loading workspace</p>
      </motion.div>
    </div>
  );
}
