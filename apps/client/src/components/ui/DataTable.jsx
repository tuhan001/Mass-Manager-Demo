import { motion } from 'framer-motion';
import { MoreHorizontal } from 'lucide-react';
import { EmptyState } from './EmptyState.jsx';
import { TableSkeleton } from './Skeleton.jsx';
import { Button } from './Button.jsx';

export function DataTable({ columns, rows = [], loading, emptyTitle }) {
  if (loading) return <TableSkeleton />;
  if (!rows.length) return <EmptyState title={emptyTitle} />;

  return (
    <div className="overflow-hidden rounded-card border border-ink-100 bg-white/60 dark:border-white/10 dark:bg-white/5">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-ink-100 text-left dark:divide-white/10">
          <thead className="bg-ink-50/80 dark:bg-white/5">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase text-ink-500 dark:text-ink-100"
                >
                  {column.header}
                </th>
              ))}
              <th className="w-12 px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100 dark:divide-white/10">
            {rows.map((row, index) => (
              <motion.tr
                key={row._id || row.id || index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.035 }}
                className="hover:bg-white/60 dark:hover:bg-white/5"
              >
                {columns.map((column) => (
                  <td key={column.key} className="max-w-64 px-4 py-3 text-sm text-ink-700 dark:text-ink-100">
                    <div className="truncate">{column.render ? column.render(row) : row[column.key] || 'N/A'}</div>
                  </td>
                ))}
                <td className="px-4 py-3 text-right">
                  <Button variant="subtle" className="h-8 w-8 px-0" icon={MoreHorizontal} aria-label="Actions">
                    <span className="sr-only">Actions</span>
                  </Button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
