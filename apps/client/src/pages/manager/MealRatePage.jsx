import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { Activity, ReceiptText, Soup, Users } from 'lucide-react';
import { StatCard } from '../../components/ui/StatCard.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { api } from '../../lib/api.js';
import { formatCurrency } from '../../lib/format.js';
import { pageMotion } from '../../lib/motion.js';

const fallback = {
  month: new Date().toISOString().slice(0, 7),
  regularMeals: 3020,
  guestMeals: 100,
  totalMeals: 3120,
  foodExpense: 186500,
  utilityExpense: 18500,
  mealRate: 59.78
};

export function MealRatePage() {
  const { data = fallback } = useQuery({
    queryKey: ['meal-rate'],
    queryFn: async () => {
      const response = await api.get('/meals/rate');
      return response.data.data;
    },
    placeholderData: fallback
  });

  return (
    <motion.div {...pageMotion} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">Meal Rate Calculation</h1>
        <p className="mt-2 text-sm text-ink-500 dark:text-ink-100">Automatic food expense divided by regular and guest meals.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Regular Meals" value={data.regularMeals} icon={Soup} accent="iris" />
        <StatCard title="Guest Meals" value={data.guestMeals} icon={Users} />
        <StatCard title="Food Expense" value={data.foodExpense} icon={ReceiptText} accent="coral" formatter={formatCurrency} />
        <StatCard title="Meal Rate" value={data.mealRate} icon={Activity} formatter={(value) => `৳${Number(value).toFixed(2)}`} />
      </div>
      <Card>
        <h2 className="text-base font-semibold text-ink-900 dark:text-white">Formula</h2>
        <div className="mt-4 rounded-card bg-white/60 p-5 text-sm text-ink-700 dark:bg-white/10 dark:text-ink-100">
          Meal Rate = Food Expenses / (Regular Meals + Guest Meals)
        </div>
      </Card>
    </motion.div>
  );
}
