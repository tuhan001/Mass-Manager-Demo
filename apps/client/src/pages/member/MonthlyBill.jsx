import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Pie, PieChart, Cell, Tooltip } from 'recharts';
import { BadgeDollarSign, ReceiptText, Soup, WalletCards } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { ChartCard } from '../../components/ui/ChartCard.jsx';
import { StatCard } from '../../components/ui/StatCard.jsx';
import { api } from '../../lib/api.js';
import { dashboardFallback } from '../../lib/mockData.js';
import { formatCurrency } from '../../lib/format.js';
import { pageMotion } from '../../lib/motion.js';

const colors = ['#10b981', '#f97361', '#6366f1', '#f59e0b'];

export function MonthlyBill() {
  const { data = dashboardFallback } = useQuery({
    queryKey: ['monthly-bill'],
    queryFn: async () => {
      const response = await api.get('/reports/summary');
      return response.data.data;
    },
    placeholderData: dashboardFallback
  });

  const cards = [
    { title: 'Total Meals', value: data.totalMeals, icon: Soup, accent: 'iris' },
    { title: 'Meal Rate', value: data.mealRate, icon: WalletCards, formatter: (value) => `৳${Number(value).toFixed(2)}` },
    { title: 'Expenses', value: data.totalExpenses, icon: ReceiptText, accent: 'coral', formatter: formatCurrency },
    { title: 'Due', value: data.dueAmount, icon: BadgeDollarSign, accent: 'coral', formatter: formatCurrency }
  ];

  return (
    <motion.div {...pageMotion} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">Monthly Bill</h1>
        <p className="mt-2 text-sm text-ink-500 dark:text-ink-100">Meal, utility, payment, and due summary.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.9fr_1fr]">
        <ChartCard title="Expense Distribution">
          <PieChart>
            <Pie data={data.expenseCategories} dataKey="value" nameKey="name" outerRadius={94} innerRadius={58}>
              {data.expenseCategories.map((entry, index) => (
                <Cell key={entry.name} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => formatCurrency(value)} />
          </PieChart>
        </ChartCard>

        <Card>
          <h2 className="text-base font-semibold text-ink-900 dark:text-white">Settlement</h2>
          <div className="mt-5 space-y-3">
            {[
              ['Meal cost', data.totalMeals * data.mealRate],
              ['Utility share', data.utilityBills],
              ['Paid amount', data.revenue],
              ['Remaining due', data.dueAmount]
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between rounded-card bg-white/60 p-4 dark:bg-white/10">
                <span className="text-sm font-medium text-ink-500 dark:text-ink-100">{label}</span>
                <span className="font-bold text-ink-900 dark:text-white">{formatCurrency(value)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
