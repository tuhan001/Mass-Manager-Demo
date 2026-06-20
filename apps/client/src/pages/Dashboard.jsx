import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { BadgeDollarSign, Building2, CreditCard, ReceiptText, Soup, Users, WalletCards } from 'lucide-react';
import { api } from '../lib/api.js';
import { dashboardFallback } from '../lib/mockData.js';
import { formatCurrency } from '../lib/format.js';
import { pageMotion, fadeUp, staggerContainer } from '../lib/motion.js';
import { StatCard } from '../components/ui/StatCard.jsx';
import { ChartCard } from '../components/ui/ChartCard.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const chartColors = ['#10b981', '#f97361', '#6366f1', '#f59e0b', '#14b8a6', '#ef4444'];

function roleTitle(role) {
  if (role === 'super_admin') return 'Global command dashboard';
  if (role === 'mess_manager') return 'Mess operations dashboard';
  return 'Personal mess dashboard';
}

export function Dashboard({ role }) {
  const { user } = useAuth();
  const { data = dashboardFallback, isFetching } = useQuery({
    queryKey: ['dashboard', role],
    queryFn: async () => {
      const response = await api.get('/analytics/dashboard');
      return response.data.data;
    },
    placeholderData: dashboardFallback
  });

  const stats = useMemo(() => {
    const common = [
      { title: 'Total Members', value: data.totalMembers, icon: Users, accent: 'brand' },
      { title: 'Total Meals', value: data.totalMeals, icon: Soup, accent: 'iris' },
      { title: 'Total Expenses', value: data.totalExpenses, icon: ReceiptText, accent: 'coral', formatter: formatCurrency },
      { title: 'Meal Rate', value: data.mealRate, icon: WalletCards, accent: 'brand', formatter: (value) => `৳${Number(value).toFixed(2)}` }
    ];

    if (role === 'super_admin') {
      return [
        { title: 'Active Messes', value: data.totalMesses, icon: Building2, accent: 'iris' },
        ...common,
        { title: 'Platform Revenue', value: data.revenue, icon: BadgeDollarSign, accent: 'brand', formatter: formatCurrency }
      ];
    }

    return [
      ...common,
      { title: 'Collected', value: data.revenue, icon: CreditCard, accent: 'brand', formatter: formatCurrency },
      { title: 'Due Amount', value: data.dueAmount, icon: WalletCards, accent: 'coral', formatter: formatCurrency }
    ];
  }, [data, role]);

  return (
    <motion.div {...pageMotion} className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Badge tone={isFetching ? 'warning' : 'success'}>{isFetching ? 'Syncing' : 'Live'}</Badge>
          <h1 className="mt-3 text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">{roleTitle(role)}</h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-500 dark:text-ink-100">
            {user?.mess?.name || 'All messes'} · Bangladesh operations overview
          </p>
        </div>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {stats.map((item) => (
          <motion.div key={item.title} variants={fadeUp}>
            <StatCard {...item} />
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_0.9fr]">
        <ChartCard title="Monthly Growth">
          <AreaChart data={data.monthlyGrowth}>
            <defs>
              <linearGradient id="growth" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.25)" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Area type="monotone" dataKey="revenue" stroke="#10b981" fill="url(#growth)" strokeWidth={3} />
          </AreaChart>
        </ChartCard>

        <ChartCard title="Expense Categories">
          <PieChart>
            <Pie data={data.expenseCategories} dataKey="value" nameKey="name" innerRadius={56} outerRadius={92} paddingAngle={4}>
              {data.expenseCategories.map((entry, index) => (
                <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => formatCurrency(value)} />
          </PieChart>
        </ChartCard>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <ChartCard title="Daily Meal Trend" height={240}>
          <LineChart data={data.mealTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.25)" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Line type="monotone" dataKey="meals" stroke="#6366f1" strokeWidth={3} dot={false} />
          </LineChart>
        </ChartCard>

        <ChartCard title="Operational Snapshot" height={240}>
          <BarChart data={data.expenseCategories} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.25)" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} fill="#f97361" />
          </BarChart>
        </ChartCard>
      </div>
    </motion.div>
  );
}
