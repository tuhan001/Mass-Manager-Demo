import { motion } from 'framer-motion';
import clsx from 'clsx';

const variants = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700 shadow-soft',
  secondary: 'bg-white/70 text-ink-900 hover:bg-white dark:bg-white/10 dark:text-white dark:hover:bg-white/15',
  subtle: 'bg-transparent text-ink-700 hover:bg-ink-100 dark:text-ink-100 dark:hover:bg-white/10',
  danger: 'bg-coral-600 text-white hover:bg-coral-500'
};

export function Button({ children, className, variant = 'primary', icon: Icon, type = 'button', ...props }) {
  return (
    <motion.button
      type={type}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={clsx(
        'focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-card px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        className
      )}
      {...props}
    >
      {Icon ? <Icon className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
      <span className="truncate">{children}</span>
    </motion.button>
  );
}
