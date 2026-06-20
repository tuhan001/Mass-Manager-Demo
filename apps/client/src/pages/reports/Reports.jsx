import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { StatCard } from '../../components/ui/StatCard.jsx';
import { api, getApiError } from '../../lib/api.js';
import { dashboardFallback } from '../../lib/mockData.js';
import { formatCurrency } from '../../lib/format.js';
import { pageMotion } from '../../lib/motion.js';

async function downloadReport(format) {
  try {
    const response = await api.get(`/reports/export/${format}`, { responseType: 'blob' });
    const url = URL.createObjectURL(response.data);
    const link = document.createElement('a');
    link.href = url;
    link.download = `mess-report.${format === 'excel' ? 'xlsx' : 'pdf'}`;
    link.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    toast.error(getApiError(error, 'Unable to export report'));
  }
}

export function Reports() {
  const { data = dashboardFallback } = useQuery({
    queryKey: ['report-summary'],
    queryFn: async () => {
      const response = await api.get('/reports/summary');
      return response.data.data;
    },
    placeholderData: dashboardFallback
  });

  return (
    <motion.div {...pageMotion} className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">Reports</h1>
          <p className="mt-2 text-sm text-ink-500 dark:text-ink-100">Daily, weekly, monthly, expense, payment, and member reporting.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button icon={FileText} onClick={() => downloadReport('pdf')}>
            PDF
          </Button>
          <Button variant="secondary" icon={FileSpreadsheet} onClick={() => downloadReport('excel')}>
            Excel
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Members" value={data.totalMembers} />
        <StatCard title="Meals" value={data.totalMeals} />
        <StatCard title="Expenses" value={data.totalExpenses} formatter={formatCurrency} accent="coral" />
        <StatCard title="Due Amount" value={data.dueAmount} formatter={formatCurrency} accent="iris" />
      </div>

      <Card>
        <div className="grid gap-3 md:grid-cols-3">
          {['Daily Report', 'Weekly Report', 'Monthly Report', 'Expense Report', 'Payment Report', 'Member Report'].map((item) => (
            <motion.button
              key={item}
              whileHover={{ y: -3 }}
              className="flex min-h-20 items-center justify-between rounded-card border border-ink-100 bg-white/60 p-4 text-left font-semibold text-ink-900 dark:border-white/10 dark:bg-white/10 dark:text-white"
            >
              <span>{item}</span>
              <Download className="h-4 w-4 text-brand-600" />
            </motion.button>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}
