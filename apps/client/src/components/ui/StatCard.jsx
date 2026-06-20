import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter.jsx';

export function StatCard({ title, value, icon: Icon = TrendingUp, accent = 'brand', formatter, helper }) {
  const accentClass =
    accent === 'coral'
      ? 'bg-coral-500/15 text-coral-600'
      : accent === 'iris'
        ? 'bg-iris-500/15 text-iris-600'
        : 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-100';

  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="glass-panel rounded-card p-5"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-ink-500 dark:text-ink-100">{title}</p>
          <p className="mt-3 text-2xl font-bold text-ink-900 dark:text-white">
            <AnimatedCounter value={value} formatter={formatter} />
          </p>
        </div>
        <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-card ${accentClass}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {helper ? <p className="mt-4 text-xs font-medium text-ink-500 dark:text-ink-100">{helper}</p> : null}
    </motion.article>
  );
}
