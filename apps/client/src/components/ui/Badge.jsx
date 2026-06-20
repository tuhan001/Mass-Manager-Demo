import clsx from 'clsx';

const tones = {
  success: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-100',
  warning: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-100',
  danger: 'bg-coral-500/15 text-coral-600 dark:text-coral-500',
  info: 'bg-iris-500/15 text-iris-600 dark:text-iris-500',
  neutral: 'bg-ink-100 text-ink-700 dark:bg-white/10 dark:text-ink-100'
};

export function Badge({ children, tone = 'neutral', className }) {
  return (
    <span
      className={clsx(
        'inline-flex max-w-full items-center rounded-full px-2.5 py-1 text-xs font-semibold',
        tones[tone],
        className
      )}
    >
      <span className="truncate">{children}</span>
    </span>
  );
}
