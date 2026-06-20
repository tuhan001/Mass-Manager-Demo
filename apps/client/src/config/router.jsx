// apps/client/src/config/router.jsx
import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { MemberDashboard } from '@/pages/member/Dashboard';
import { ManagerDashboard } from '@/pages/manager/Dashboard';
import { AdminDashboard } from '@/pages/admin/Dashboard';
import { MemberLayout } from '@/components/layout/MemberLayout';
import { ManagerLayout } from '@/components/layout/ManagerLayout';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { NotFound } from '@/pages/NotFound';

// Auth Pages
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';

// Member Pages
import { MemberProfile } from '@/pages/member/Profile';
import { MealEntry } from '@/pages/member/MealEntry';
import { MealHistory } from '@/pages/member/MealHistory';
import { Payments } from '@/pages/member/Payments';
import { BillView } from '@/pages/member/BillView';
import { NoticeBoard } from '@/pages/member/NoticeBoard';
import { Complaints } from '@/pages/member/Complaints';

// Manager Pages
import { MemberManagement } from '@/pages/manager/MemberManagement';
import { BazaarEntry } from '@/pages/manager/BazaarEntry';
import { ExpenseTracking } from '@/pages/manager/ExpenseTracking';
import { UtilityBills } from '@/pages/manager/UtilityBills';
import { MealRateCalculation } from '@/pages/manager/MealRateCalculation';
import { MonthlySetting } from '@/pages/manager/MonthlySetting';
import { PaymentVerification } from '@/pages/manager/PaymentVerification';
import { ManagerReports } from '@/pages/manager/Reports';

// Admin Pages
import { MessManagement } from '@/pages/admin/MessManagement';
import { UserManagement } from '@/pages/admin/UserManagement';
import { AdminReports } from '@/pages/admin/Reports';
import { SystemSettings } from '@/pages/admin/SystemSettings';
import { AuditLogs } from '@/pages/admin/AuditLogs';

// Protected Route Component
const ProtectedRoute = ({ allowedRoles, element }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) return <LoadingScreen />;
  
  if (!user) return <Navigate to="/login" replace />;
  
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return element;
};

export const router = createBrowserRouter([
  // Auth Routes
  {
    path: '/login',
    element: <AuthLayout><LoginPage /></AuthLayout>
  },
  {
    path: '/register',
    element: <AuthLayout><RegisterPage /></AuthLayout>
  },
  {
    path: '/forgot-password',
    element: <AuthLayout><ForgotPasswordPage /></AuthLayout>
  },

  // Member Routes
  {
    path: '/member',
    element: <ProtectedRoute allowedRoles={['member']} element={<MemberLayout />} />,
    children: [
      { index: true, element: <MemberDashboard /> },
      { path: 'profile', element: <MemberProfile /> },
      { path: 'meal-entry', element: <MealEntry /> },
      { path: 'meal-history', element: <MealHistory /> },
      { path: 'payments', element: <Payments /> },
      { path: 'bill', element: <BillView /> },
      { path: 'notices', element: <NoticeBoard /> },
      { path: 'complaints', element: <Complaints /> }
    ]
  },

  // Manager Routes
  {
    path: '/manager',
    element: <ProtectedRoute allowedRoles={['manager']} element={<ManagerLayout />} />,
    children: [
      { index: true, element: <ManagerDashboard /> },
      { path: 'members', element: <MemberManagement /> },
      { path: 'bazaar', element: <BazaarEntry /> },
      { path: 'expenses', element: <ExpenseTracking /> },
      { path: 'utilities', element: <UtilityBills /> },
      { path: 'meal-rate', element: <MealRateCalculation /> },
      { path: 'monthly-closing', element: <MonthlySetting /> },
      { path: 'payment-verification', element: <PaymentVerification /> },
      { path: 'reports', element: <ManagerReports /> }
    ]
  },

  // Admin Routes
  {
    path: '/admin',
    element: <ProtectedRoute allowedRoles={['super_admin']} element={<AdminLayout />} />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: 'messes', element: <MessManagement /> },
      { path: 'users', element: <UserManagement /> },
      { path: 'reports', element: <AdminReports /> },
      { path: 'settings', element: <SystemSettings /> },
      { path: 'audit-logs', element: <AuditLogs /> }
    ]
  },

  // Catch All
  { path: '*', element: <NotFound /> }
]);
