import { AnimatePresence } from 'framer-motion';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { BadgeDollarSign, Building2, ClipboardList, ReceiptText, Users, WalletCards } from 'lucide-react';
import { AppShell } from './components/layout/AppShell.jsx';
import { Badge } from './components/ui/Badge.jsx';
import { LoadingScreen } from './components/ui/LoadingScreen.jsx';
import { useAuth } from './context/AuthContext.jsx';
import { roleHome } from './config/navigation.jsx';
import { Login } from './pages/auth/Login.jsx';
import { Register } from './pages/auth/Register.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { FeaturePage } from './pages/FeaturePage.jsx';
import { MealEntry } from './pages/member/MealEntry.jsx';
import { MonthlyBill } from './pages/member/MonthlyBill.jsx';
import { Payments } from './pages/payments/Payments.jsx';
import { Reports } from './pages/reports/Reports.jsx';
import { MealRatePage } from './pages/manager/MealRatePage.jsx';
import { MonthlyClosingPage } from './pages/manager/MonthlyClosingPage.jsx';
import { Profile } from './pages/Profile.jsx';
import { SettingsPage } from './pages/SettingsPage.jsx';
import { NotFound } from './pages/NotFound.jsx';
import { formatCurrency, formatDate, titleCase } from './lib/format.js';

const roles = {
  admin: ['super_admin'],
  manager: ['mess_manager'],
  member: ['member']
};

const statusTone = {
  active: 'success',
  verified: 'success',
  resolved: 'success',
  paid: 'success',
  submitted: 'warning',
  pending: 'warning',
  open: 'warning',
  in_review: 'info',
  rejected: 'danger',
  suspended: 'danger',
  overdue: 'danger'
};

function StatusBadge({ value }) {
  return <Badge tone={statusTone[value] || 'neutral'}>{titleCase(value || 'N/A')}</Badge>;
}

const memberColumns = [
  { key: 'name', header: 'Name' },
  { key: 'email', header: 'Email' },
  { key: 'phone', header: 'Phone' },
  { key: 'role', header: 'Role', render: (row) => titleCase(row.role) },
  { key: 'status', header: 'Status', render: (row) => <StatusBadge value={row.status} /> }
];

const messColumns = [
  { key: 'name', header: 'Mess' },
  { key: 'slug', header: 'Slug' },
  { key: 'contactPhone', header: 'Phone' },
  { key: 'status', header: 'Status', render: (row) => <StatusBadge value={row.status} /> }
];

const expenseColumns = [
  { key: 'date', header: 'Date', render: (row) => formatDate(row.date) },
  { key: 'category', header: 'Category', render: (row) => titleCase(row.category) },
  { key: 'vendor', header: 'Vendor' },
  { key: 'amount', header: 'Amount', render: (row) => formatCurrency(row.amount) }
];

const paymentColumns = [
  { key: 'month', header: 'Month' },
  { key: 'amount', header: 'Amount', render: (row) => formatCurrency(row.amount) },
  { key: 'method', header: 'Method', render: (row) => titleCase(row.method) },
  { key: 'status', header: 'Status', render: (row) => <StatusBadge value={row.status} /> },
  { key: 'transactionId', header: 'Transaction' }
];

const noticeColumns = [
  { key: 'title', header: 'Title' },
  { key: 'audience', header: 'Audience', render: (row) => titleCase(row.audience) },
  { key: 'priority', header: 'Priority', render: (row) => <StatusBadge value={row.priority} /> },
  { key: 'createdAt', header: 'Published', render: (row) => formatDate(row.createdAt) }
];

const complaintColumns = [
  { key: 'subject', header: 'Subject' },
  { key: 'category', header: 'Category', render: (row) => titleCase(row.category) },
  { key: 'priority', header: 'Priority', render: (row) => <StatusBadge value={row.priority} /> },
  { key: 'status', header: 'Status', render: (row) => <StatusBadge value={row.status} /> }
];

const menuColumns = [
  { key: 'date', header: 'Date', render: (row) => formatDate(row.date) },
  { key: 'breakfast', header: 'Breakfast', render: (row) => row.breakfast?.items?.join(', ') },
  { key: 'lunch', header: 'Lunch', render: (row) => row.lunch?.items?.join(', ') },
  { key: 'dinner', header: 'Dinner', render: (row) => row.dinner?.items?.join(', ') }
];

const auditColumns = [
  { key: 'action', header: 'Action' },
  { key: 'entity', header: 'Entity' },
  { key: 'description', header: 'Description' },
  { key: 'createdAt', header: 'Time', render: (row) => formatDate(row.createdAt) }
];

const userFields = [
  { name: 'name', label: 'Name', required: true },
  { name: 'email', label: 'Email', required: true },
  { name: 'phone', label: 'Phone', required: true },
  { name: 'password', label: 'Temporary password', type: 'password' },
  {
    name: 'role',
    label: 'Role',
    kind: 'select',
    options: [
      { value: 'member', label: 'Member' },
      { value: 'mess_manager', label: 'Mess Manager' }
    ]
  },
  {
    name: 'status',
    label: 'Status',
    kind: 'select',
    options: [
      { value: 'active', label: 'Active' },
      { value: 'pending', label: 'Pending' },
      { value: 'suspended', label: 'Suspended' }
    ]
  }
];

const expenseFields = [
  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'month', label: 'Month', type: 'month', required: true },
  {
    name: 'category',
    label: 'Category',
    kind: 'select',
    options: [
      { value: 'bazaar', label: 'Bazaar' },
      { value: 'grocery', label: 'Grocery' },
      { value: 'fish_meat', label: 'Fish & Meat' },
      { value: 'vegetable', label: 'Vegetable' },
      { value: 'other', label: 'Other' }
    ]
  },
  { name: 'amount', label: 'Amount', type: 'number', required: true },
  { name: 'vendor', label: 'Vendor' },
  { name: 'description', label: 'Description', kind: 'textarea' }
];

const noticeFields = [
  { name: 'title', label: 'Title', required: true },
  { name: 'body', label: 'Body', kind: 'textarea', required: true },
  {
    name: 'audience',
    label: 'Audience',
    kind: 'select',
    options: [
      { value: 'all', label: 'All' },
      { value: 'managers', label: 'Managers' },
      { value: 'members', label: 'Members' }
    ]
  },
  {
    name: 'priority',
    label: 'Priority',
    kind: 'select',
    options: [
      { value: 'normal', label: 'Normal' },
      { value: 'high', label: 'High' },
      { value: 'urgent', label: 'Urgent' }
    ]
  }
];

const complaintFields = [
  {
    name: 'category',
    label: 'Category',
    kind: 'select',
    options: [
      { value: 'food', label: 'Food' },
      { value: 'cleanliness', label: 'Cleanliness' },
      { value: 'billing', label: 'Billing' },
      { value: 'maintenance', label: 'Maintenance' },
      { value: 'other', label: 'Other' }
    ]
  },
  { name: 'subject', label: 'Subject', required: true },
  { name: 'description', label: 'Description', kind: 'textarea', required: true }
];

const utilityFields = [
  { name: 'billingMonth', label: 'Billing Month', type: 'month', required: true },
  {
    name: 'type',
    label: 'Type',
    kind: 'select',
    options: [
      { value: 'electricity', label: 'Electricity' },
      { value: 'gas', label: 'Gas' },
      { value: 'water', label: 'Water' },
      { value: 'internet', label: 'Internet' },
      { value: 'rent', label: 'Rent' }
    ]
  },
  { name: 'amount', label: 'Amount', type: 'number', required: true },
  {
    name: 'status',
    label: 'Status',
    kind: 'select',
    options: [
      { value: 'pending', label: 'Pending' },
      { value: 'paid', label: 'Paid' },
      { value: 'overdue', label: 'Overdue' }
    ]
  }
];

const messFields = [
  { name: 'name', label: 'Mess name', required: true },
  { name: 'slug', label: 'Slug', required: true },
  { name: 'contactPhone', label: 'Contact phone' }
];

function RequireAuth({ roles: allowedRoles, children }) {
  const { user, loading } = useAuth();

  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={roleHome[user.role] || '/'} replace />;
  }

  return children;
}

function RoleRedirect() {
  const { user } = useAuth();
  return <Navigate to={roleHome[user?.role] || '/login'} replace />;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <RequireAuth>
              <AppShell />
            </RequireAuth>
          }
        >
          <Route index element={<RoleRedirect />} />

          <Route path="admin/dashboard" element={<RequireAuth roles={roles.admin}><Dashboard role="super_admin" /></RequireAuth>} />
          <Route path="admin/messes" element={<RequireAuth roles={roles.admin}><FeaturePage title="Manage Messes" resource="messes" columns={messColumns} fields={messFields} stats={[{ title: 'Active Messes', value: 8, icon: Building2 }, { title: 'Revenue', value: 154000, icon: BadgeDollarSign, formatter: formatCurrency }]} /></RequireAuth>} />
          <Route path="admin/users" element={<RequireAuth roles={roles.admin}><FeaturePage title="User Management" resource="users" columns={memberColumns} fields={userFields} stats={[{ title: 'Users', value: 42, icon: Users }]} /></RequireAuth>} />
          <Route path="admin/analytics" element={<RequireAuth roles={roles.admin}><Dashboard role="super_admin" /></RequireAuth>} />
          <Route path="admin/revenue" element={<RequireAuth roles={roles.admin}><Payments verification /></RequireAuth>} />
          <Route path="admin/reports" element={<RequireAuth roles={roles.admin}><Reports /></RequireAuth>} />
          <Route path="admin/audit-logs" element={<RequireAuth roles={roles.admin}><FeaturePage title="Audit Logs" resource="activity-logs" columns={auditColumns} /></RequireAuth>} />
          <Route path="admin/backup" element={<RequireAuth roles={roles.admin}><FeaturePage title="Backup Management" subtitle="Track backup actions and system snapshots." resource="activity-logs" columns={auditColumns} /></RequireAuth>} />
          <Route path="admin/settings" element={<RequireAuth roles={roles.admin}><SettingsPage /></RequireAuth>} />

          <Route path="manager/dashboard" element={<RequireAuth roles={roles.manager}><Dashboard role="mess_manager" /></RequireAuth>} />
          <Route path="manager/members" element={<RequireAuth roles={roles.manager}><FeaturePage title="Manage Members" resource="members" columns={memberColumns} fields={userFields} stats={[{ title: 'Members', value: 42, icon: Users }]} /></RequireAuth>} />
          <Route path="manager/expenses" element={<RequireAuth roles={roles.manager}><FeaturePage title="Daily Bazaar & Expenses" resource="expenses" columns={expenseColumns} fields={expenseFields} stats={[{ title: 'Expenses', value: 186500, icon: ReceiptText, formatter: formatCurrency }]} /></RequireAuth>} />
          <Route path="manager/utilities" element={<RequireAuth roles={roles.manager}><FeaturePage title="Utility Bills" resource="utility-bills" columns={[...expenseColumns.slice(0, 1), { key: 'type', header: 'Type', render: (row) => titleCase(row.type) }, { key: 'amount', header: 'Amount', render: (row) => formatCurrency(row.amount) }, { key: 'status', header: 'Status', render: (row) => <StatusBadge value={row.status} /> }]} fields={utilityFields} stats={[{ title: 'Utilities', value: 18500, icon: WalletCards, formatter: formatCurrency }]} /></RequireAuth>} />
          <Route path="manager/meal-rate" element={<RequireAuth roles={roles.manager}><MealRatePage /></RequireAuth>} />
          <Route path="manager/closing" element={<RequireAuth roles={roles.manager}><MonthlyClosingPage /></RequireAuth>} />
          <Route path="manager/payments" element={<RequireAuth roles={roles.manager}><Payments verification /></RequireAuth>} />
          <Route path="manager/notices" element={<RequireAuth roles={roles.manager}><FeaturePage title="Notice Management" resource="notices" columns={noticeColumns} fields={noticeFields} /></RequireAuth>} />
          <Route path="manager/complaints" element={<RequireAuth roles={roles.manager}><FeaturePage title="Complaint Resolution" resource="complaints" columns={complaintColumns} fields={complaintFields} /></RequireAuth>} />
          <Route path="manager/menus" element={<RequireAuth roles={roles.manager}><FeaturePage title="Menu Management" resource="menus" columns={menuColumns} /></RequireAuth>} />
          <Route path="manager/reports" element={<RequireAuth roles={roles.manager}><Reports /></RequireAuth>} />

          <Route path="member/dashboard" element={<RequireAuth roles={roles.member}><Dashboard role="member" /></RequireAuth>} />
          <Route path="member/meal-entry" element={<RequireAuth roles={roles.member}><MealEntry /></RequireAuth>} />
          <Route path="member/meal-history" element={<RequireAuth roles={roles.member}><FeaturePage title="Meal History" resource="meals" columns={menuColumns} /></RequireAuth>} />
          <Route path="member/bill" element={<RequireAuth roles={roles.member}><MonthlyBill /></RequireAuth>} />
          <Route path="member/payments" element={<RequireAuth roles={roles.member}><Payments /></RequireAuth>} />
          <Route path="member/menu" element={<RequireAuth roles={roles.member}><FeaturePage title="Today's Menu" resource="menus" columns={menuColumns} /></RequireAuth>} />
          <Route path="member/notices" element={<RequireAuth roles={roles.member}><FeaturePage title="Notice Board" resource="notices" columns={noticeColumns} /></RequireAuth>} />
          <Route path="member/complaints" element={<RequireAuth roles={roles.member}><FeaturePage title="Complaints" resource="complaints" columns={complaintColumns} fields={complaintFields} /></RequireAuth>} />
          <Route path="member/profile" element={<RequireAuth roles={roles.member}><Profile /></RequireAuth>} />
          <Route path="profile" element={<Profile />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return <AnimatedRoutes />;
}
