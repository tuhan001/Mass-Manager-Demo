import {
  Activity,
  BadgeDollarSign,
  BarChart3,
  Bell,
  BookOpen,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  CreditCard,
  FileSpreadsheet,
  Gauge,
  History,
  Home,
  Megaphone,
  MessageSquareWarning,
  MoonStar,
  ReceiptText,
  Settings,
  ShieldCheck,
  Soup,
  Users,
  WalletCards
} from 'lucide-react';

export const roleHome = {
  super_admin: '/admin/dashboard',
  mess_manager: '/manager/dashboard',
  member: '/member/dashboard'
};

export const roleName = {
  super_admin: 'Super Admin',
  mess_manager: 'Mess Manager',
  member: 'Member'
};

export const navigation = {
  super_admin: [
    { label: 'Dashboard', to: '/admin/dashboard', icon: Gauge },
    { label: 'Messes', to: '/admin/messes', icon: Building2 },
    { label: 'Users', to: '/admin/users', icon: Users },
    { label: 'Analytics', to: '/admin/analytics', icon: BarChart3 },
    { label: 'Revenue', to: '/admin/revenue', icon: BadgeDollarSign },
    { label: 'Reports', to: '/admin/reports', icon: FileSpreadsheet },
    { label: 'Audit Logs', to: '/admin/audit-logs', icon: History },
    { label: 'Backup', to: '/admin/backup', icon: ShieldCheck },
    { label: 'Settings', to: '/admin/settings', icon: Settings }
  ],
  mess_manager: [
    { label: 'Dashboard', to: '/manager/dashboard', icon: Gauge },
    { label: 'Members', to: '/manager/members', icon: Users },
    { label: 'Bazaar', to: '/manager/expenses', icon: ReceiptText },
    { label: 'Utilities', to: '/manager/utilities', icon: WalletCards },
    { label: 'Meal Rate', to: '/manager/meal-rate', icon: Activity },
    { label: 'Closing', to: '/manager/closing', icon: ClipboardCheck },
    { label: 'Payments', to: '/manager/payments', icon: CreditCard },
    { label: 'Notices', to: '/manager/notices', icon: Megaphone },
    { label: 'Complaints', to: '/manager/complaints', icon: MessageSquareWarning },
    { label: 'Menus', to: '/manager/menus', icon: Soup },
    { label: 'Reports', to: '/manager/reports', icon: FileSpreadsheet }
  ],
  member: [
    { label: 'Dashboard', to: '/member/dashboard', icon: Home },
    { label: 'Meal Entry', to: '/member/meal-entry', icon: CalendarCheck },
    { label: 'Meal History', to: '/member/meal-history', icon: History },
    { label: 'Monthly Bill', to: '/member/bill', icon: BookOpen },
    { label: 'Payments', to: '/member/payments', icon: CreditCard },
    { label: 'Menu', to: '/member/menu', icon: Soup },
    { label: 'Notices', to: '/member/notices', icon: Bell },
    { label: 'Complaints', to: '/member/complaints', icon: MessageSquareWarning },
    { label: 'Profile', to: '/member/profile', icon: MoonStar }
  ]
};
