import { useState } from 'react';
import { motion } from 'framer-motion';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar.jsx';
import { Topbar } from './Topbar.jsx';
import { MobileNav } from './MobileNav.jsx';
import { NotificationPanel } from './NotificationPanel.jsx';
import { useSocketNotifications } from '../../hooks/useSocketNotifications.js';

export function AppShell() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useSocketNotifications(true);

  return (
    <div className="flex min-h-screen bg-transparent">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Topbar
          onOpenNotifications={() => setNotificationsOpen(true)}
          onOpenMobile={() => setMobileOpen(true)}
        />
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mx-auto w-full max-w-[1500px] px-4 py-5 sm:px-6 lg:px-8"
        >
          <Outlet />
        </motion.main>
      </div>
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <NotificationPanel open={notificationsOpen} onClose={() => setNotificationsOpen(false)} />
    </div>
  );
}
