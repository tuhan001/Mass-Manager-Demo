// apps/client/src/components/layout/MemberLayout.jsx
import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { MobileNav } from './MobileNav';
import { NotificationPanel } from './NotificationPanel';
import { fadeIn, sidebarVariants } from '@/lib/animations';

export function MemberLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setSidebarOpen(false);
  }, [location]);

  const memberNavigation = [
    { label: 'Dashboard', icon: 'LayoutDashboard', href: '/member' },
    { label: 'Meal Entry', icon: 'Utensils', href: '/member/meal-entry' },
    { label: 'Meal History', icon: 'History', href: '/member/meal-history' },
    { label: 'Payments', icon: 'CreditCard', href: '/member/payments' },
    { label: 'Monthly Bill', icon: 'FileText', href: '/member/bill' },
    { label: 'Notices', icon: 'Bell', href: '/member/notices' },
    { label: 'Complaints', icon: 'AlertCircle', href: '/member/complaints' },
    { label: 'Profile', icon: 'User', href: '/member/profile' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <motion.div
        className="hidden md:block fixed inset-y-0 left-0 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-40"
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      >
        <Sidebar navigation={memberNavigation} />
      </motion.div>

      <div className="md:ml-64 flex flex-col min-h-screen">
        <Topbar
          onNotificationClick={() => setNotificationsOpen(!notificationsOpen)}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto px-4 py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 z-30 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
            />
            <motion.div
              className="fixed inset-y-0 left-0 w-64 bg-white dark:bg-gray-800 z-40 md:hidden"
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <Sidebar navigation={memberNavigation} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Notifications Panel */}
      <AnimatePresence>
        {notificationsOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-start justify-end pt-20 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setNotificationsOpen(false)}
          >
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-md w-full"
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <NotificationPanel />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation */}
      <MobileNav navigation={memberNavigation} />
    </div>
  );
}
