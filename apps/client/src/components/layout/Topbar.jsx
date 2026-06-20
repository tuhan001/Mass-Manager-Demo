import { Bell, LogOut, Menu, Moon, Search, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';

export function Topbar({ onOpenNotifications, onOpenMobile }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 border-b border-ink-100/70 bg-[var(--page-bg)]/80 px-4 py-3 backdrop-blur-xl dark:border-white/10">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <Button variant="secondary" className="h-10 w-10 px-0 lg:hidden" icon={Menu} onClick={onOpenMobile}>
            <span className="sr-only">Open navigation</span>
          </Button>
          <div className="hidden min-h-10 w-full max-w-md items-center gap-2 rounded-card border border-ink-100 bg-white/70 px-3 dark:border-white/10 dark:bg-white/10 sm:flex">
            <Search className="h-4 w-4 text-ink-500" />
            <input
              className="w-full bg-transparent text-sm text-ink-900 outline-none placeholder:text-ink-500 dark:text-white"
              placeholder="Search members, bills, notices"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary" className="h-10 w-10 px-0" icon={theme === 'dark' ? Sun : Moon} onClick={toggleTheme}>
            <span className="sr-only">Toggle theme</span>
          </Button>
          <Button variant="secondary" className="h-10 w-10 px-0" icon={Bell} onClick={onOpenNotifications}>
            <span className="sr-only">Notifications</span>
          </Button>
          <motion.div whileHover={{ y: -1 }} className="hidden items-center gap-3 rounded-card bg-white/65 px-3 py-2 dark:bg-white/10 md:flex">
            <div className="grid h-9 w-9 place-items-center rounded-card bg-brand-100 text-sm font-bold text-brand-700">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink-900 dark:text-white">{user?.name}</p>
              <p className="truncate text-xs text-ink-500 dark:text-ink-100">{user?.email}</p>
            </div>
          </motion.div>
          <Button variant="subtle" className="h-10 w-10 px-0" icon={LogOut} onClick={logout}>
            <span className="sr-only">Sign out</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
