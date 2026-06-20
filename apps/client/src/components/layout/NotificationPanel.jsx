import { AnimatePresence, motion } from 'framer-motion';
import { CheckCheck, X } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api.js';
import { formatDate } from '../../lib/format.js';
import { Button } from '../ui/Button.jsx';
import { Badge } from '../ui/Badge.jsx';

export function NotificationPanel({ open, onClose }) {
  const { data = [] } = useQuery({
    queryKey: ['notifications', 'panel'],
    queryFn: async () => {
      const response = await api.get('/notifications', { params: { limit: 12, sort: '-createdAt' } });
      return response.data.data;
    },
    enabled: open,
    placeholderData: []
  });

  return (
    <AnimatePresence>
      {open ? (
        <motion.aside
          className="fixed inset-0 z-50 bg-ink-900/35 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ x: 420 }}
            animate={{ x: 0 }}
            exit={{ x: 420 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="glass-strong ml-auto h-full w-full max-w-md overflow-y-auto p-5"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-ink-900 dark:text-white">Notifications</h2>
                <p className="text-sm text-ink-500 dark:text-ink-100">{data.length} recent updates</p>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" className="h-9 w-9 px-0" icon={CheckCheck}>
                  <span className="sr-only">Mark all as read</span>
                </Button>
                <Button variant="subtle" className="h-9 w-9 px-0" icon={X} onClick={onClose}>
                  <span className="sr-only">Close notifications</span>
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              {data.length ? (
                data.map((item, index) => (
                  <motion.article
                    key={item._id || index}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04 }}
                    className="rounded-card border border-ink-100 bg-white/70 p-4 dark:border-white/10 dark:bg-white/10"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <h3 className="truncate text-sm font-semibold text-ink-900 dark:text-white">{item.title}</h3>
                      <Badge tone={item.readAt ? 'neutral' : 'info'}>{item.readAt ? 'Read' : 'New'}</Badge>
                    </div>
                    <p className="text-sm text-ink-500 dark:text-ink-100">{item.message}</p>
                    <p className="mt-3 text-xs font-medium text-ink-500">{formatDate(item.createdAt)}</p>
                  </motion.article>
                ))
              ) : (
                <div className="rounded-card border border-dashed border-ink-100 p-8 text-center text-sm text-ink-500 dark:border-white/10 dark:text-ink-100">
                  No notifications yet
                </div>
              )}
            </div>
          </motion.div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
