import clsx from 'clsx';

export function Input({ label, error, className, ...props }) {
  return (
    <label className="block">
      {label ? <span className="mb-2 block text-sm font-medium text-ink-700 dark:text-ink-100">{label}</span> : null}
      <input
        className={clsx(
          'focus-ring min-h-11 w-full rounded-card border border-ink-100 bg-white/80 px-3 py-2 text-sm text-ink-900 outline-none transition placeholder:text-ink-500 dark:border-white/10 dark:bg-white/10 dark:text-white',
          error && 'border-coral-500',
          className
        )}
        {...props}
      />
      {error ? <span className="mt-1 block text-xs font-medium text-coral-600">{error}</span> : null}
    </label>
  );
}

export function Select({ label, error, children, className, ...props }) {
  return (
    <label className="block">
      {label ? <span className="mb-2 block text-sm font-medium text-ink-700 dark:text-ink-100">{label}</span> : null}
      <select
        className={clsx(
          'focus-ring min-h-11 w-full rounded-card border border-ink-100 bg-white/80 px-3 py-2 text-sm text-ink-900 outline-none transition dark:border-white/10 dark:bg-white/10 dark:text-white',
          error && 'border-coral-500',
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error ? <span className="mt-1 block text-xs font-medium text-coral-600">{error}</span> : null}
    </label>
  );
}

export function Textarea({ label, error, className, ...props }) {
  return (
    <label className="block">
      {label ? <span className="mb-2 block text-sm font-medium text-ink-700 dark:text-ink-100">{label}</span> : null}
      <textarea
        className={clsx(
          'focus-ring min-h-28 w-full resize-y rounded-card border border-ink-100 bg-white/80 px-3 py-2 text-sm text-ink-900 outline-none transition placeholder:text-ink-500 dark:border-white/10 dark:bg-white/10 dark:text-white',
          error && 'border-coral-500',
          className
        )}
        {...props}
      />
      {error ? <span className="mt-1 block text-xs font-medium text-coral-600">{error}</span> : null}
    </label>
  );
}
