import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import { navigation } from '../../config/navigation.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { Button } from '../ui/Button.jsx';

export function MobileNav({ open, onClose }) {
  const { user } = useAuth();
  const items = navigation[user?.role] || [];

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 bg-ink-900/45 p-3 backdrop-blur-sm lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.nav
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="glass-strong h-full w-full max-w-xs rounded-card p-4"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="text-base font-bold text-ink-900 dark:text-white">Navigation</p>
              <Button variant="subtle" className="h-9 w-9 px-0" icon={X} onClick={onClose}>
                <span className="sr-only">Close navigation</span>
              </Button>
            </div>
            <div className="space-y-1">
              {items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    clsx(
                      'flex min-h-11 items-center gap-3 rounded-card px-3 py-2 text-sm font-semibold',
                      isActive
                        ? 'bg-ink-900 text-white dark:bg-white dark:text-ink-900'
                        : 'text-ink-700 dark:text-ink-100'
                    )
                  }
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
          </motion.nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
