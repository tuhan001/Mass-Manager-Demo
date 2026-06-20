import { motion } from 'framer-motion';
import { Inbox } from 'lucide-react';
import { Button } from './Button.jsx';

export function EmptyState({ title = 'No records found', message = 'Try changing filters or adding a new record.', action }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex min-h-64 flex-col items-center justify-center rounded-card border border-dashed border-ink-100 bg-white/40 p-8 text-center dark:border-white/10 dark:bg-white/5"
    >
      <Inbox className="h-10 w-10 text-ink-500" />
      <h3 className="mt-4 text-base font-semibold text-ink-900 dark:text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-ink-500 dark:text-ink-100">{message}</p>
      {action ? (
        <Button className="mt-5" onClick={action.onClick} icon={action.icon}>
          {action.label}
        </Button>
      ) : null}
    </motion.div>
  );
}
