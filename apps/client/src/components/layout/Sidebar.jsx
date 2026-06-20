import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import { Utensils } from 'lucide-react';
import { navigation, roleName } from '../../config/navigation.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export function Sidebar() {
  const { user } = useAuth();
  const items = navigation[user?.role] || [];

  return (
    <aside className="hidden h-screen w-72 shrink-0 border-r border-ink-100/70 bg-white/55 p-4 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 lg:block">
      <div className="flex h-full flex-col">
        <div className="mb-6 flex items-center gap-3 px-2">
          <motion.div
            whileHover={{ rotate: -8, scale: 1.03 }}
            className="grid h-11 w-11 place-items-center rounded-card bg-brand-600 text-white shadow-soft"
          >
            <Utensils className="h-5 w-5" />
          </motion.div>
          <div>
            <p className="text-base font-bold text-ink-900 dark:text-white">Mess Manager BD</p>
            <p className="text-xs font-medium text-ink-500 dark:text-ink-100">{roleName[user?.role]}</p>
          </div>
        </div>

        <nav className="space-y-1 overflow-y-auto pr-1">
          {items.map((item, index) => (
            <motion.div
              key={item.to}
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.035 }}
            >
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  clsx(
                    'group flex min-h-11 items-center gap-3 rounded-card px-3 py-2 text-sm font-semibold transition',
                    isActive
                      ? 'bg-ink-900 text-white shadow-soft dark:bg-white dark:text-ink-900'
                      : 'text-ink-600 hover:bg-white/80 hover:text-ink-900 dark:text-ink-100 dark:hover:bg-white/10 dark:hover:text-white'
                  )
                }
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            </motion.div>
          ))}
        </nav>
      </div>
    </aside>
  );
}
