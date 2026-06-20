import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { ClipboardCheck } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { api, getApiError } from '../../lib/api.js';
import { pageMotion } from '../../lib/motion.js';

export function MonthlyClosingPage() {
  const { register, handleSubmit } = useForm({
    defaultValues: { month: new Date().toISOString().slice(0, 7) }
  });

  const closing = useMutation({
    mutationFn: async (payload) => api.post('/meals/monthly-closing', payload),
    onSuccess: () => toast.success('Monthly closing report generated'),
    onError: (error) => toast.error(getApiError(error, 'Unable to close month'))
  });

  return (
    <motion.div {...pageMotion} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">Monthly Closing</h1>
        <p className="mt-2 text-sm text-ink-500 dark:text-ink-100">Generate settlement snapshots after verifying meals, expenses, and payments.</p>
      </div>
      <Card className="max-w-xl">
        <form onSubmit={handleSubmit((values) => closing.mutate(values))} className="space-y-4">
          <Input label="Closing month" type="month" {...register('month', { required: true })} />
          <Button type="submit" icon={ClipboardCheck} disabled={closing.isPending}>
            {closing.isPending ? 'Closing' : 'Close Month'}
          </Button>
        </form>
      </Card>
    </motion.div>
  );
}
