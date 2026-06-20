import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { CreditCard, Smartphone, WalletCards } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { DataTable } from '../../components/ui/DataTable.jsx';
import { Input, Select } from '../../components/ui/Input.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { useResource } from '../../hooks/useResource.js';
import { api, getApiError } from '../../lib/api.js';
import { formatCurrency, formatDate, titleCase } from '../../lib/format.js';
import { pageMotion } from '../../lib/motion.js';

const paymentFallback = [
  { id: '1', month: '2026-06', amount: 3500, method: 'bkash', status: 'verified', transactionId: 'BKS123456' },
  { id: '2', month: '2026-06', amount: 3500, method: 'nagad', status: 'submitted', transactionId: 'NGD789012' }
];

const statusTone = {
  verified: 'success',
  submitted: 'warning',
  pending: 'neutral',
  rejected: 'danger'
};

export function Payments({ verification = false }) {
  const { data = paymentFallback, isLoading } = useResource('payments', { limit: 20, sort: '-createdAt' }, paymentFallback);
  const { register, handleSubmit, watch, reset } = useForm({
    defaultValues: { method: 'bkash', month: new Date().toISOString().slice(0, 7) }
  });
  const method = watch('method');

  const columns = useMemo(
    () => [
      { key: 'month', header: 'Month' },
      { key: 'amount', header: 'Amount', render: (row) => formatCurrency(row.amount) },
      { key: 'method', header: 'Method', render: (row) => titleCase(row.method) },
      { key: 'transactionId', header: 'Transaction' },
      { key: 'status', header: 'Status', render: (row) => <Badge tone={statusTone[row.status]}>{titleCase(row.status)}</Badge> },
      { key: 'createdAt', header: 'Submitted', render: (row) => formatDate(row.createdAt) }
    ],
    []
  );

  const createPayment = useMutation({
    mutationFn: async (payload) =>
      api.post('/payments', {
        ...payload,
        amount: Number(payload.amount)
      }),
    onSuccess: () => {
      toast.success('Payment submitted for verification');
      reset({ method: 'bkash', month: new Date().toISOString().slice(0, 7) });
    },
    onError: (error) => toast.error(getApiError(error, 'Unable to submit payment'))
  });

  return (
    <motion.div {...pageMotion} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">
          {verification ? 'Payment Verification' : 'Payments'}
        </h1>
        <p className="mt-2 text-sm text-ink-500 dark:text-ink-100">
          bKash, Nagad, Rocket, cash, and bank payments with manual verification.
        </p>
      </div>

      {!verification ? (
        <div className="grid gap-4 lg:grid-cols-[0.85fr_1fr]">
          <Card>
            <h2 className="text-base font-semibold text-ink-900 dark:text-white">Submit Payment</h2>
            <form onSubmit={handleSubmit((values) => createPayment.mutate(values))} className="mt-4 space-y-4">
              <Select label="Method" {...register('method', { required: true })}>
                <option value="bkash">bKash</option>
                <option value="nagad">Nagad</option>
                <option value="rocket">Rocket</option>
                <option value="cash">Cash</option>
                <option value="bank">Bank</option>
              </Select>
              <Input label="Month" type="month" {...register('month', { required: true })} />
              <Input label="Amount" type="number" min="1" {...register('amount', { required: true })} />
              <Input label="Transaction ID" {...register('transactionId')} />
              <Input label="Sender number" {...register('senderNumber')} />
              <Button type="submit" className="w-full" icon={CreditCard} disabled={createPayment.isPending}>
                {createPayment.isPending ? 'Submitting' : 'Submit Payment'}
              </Button>
            </form>
          </Card>

          <Card>
            <div className="grid h-full gap-4 sm:grid-cols-3">
              {[
                { label: 'bKash', icon: Smartphone, active: method === 'bkash' },
                { label: 'Nagad', icon: WalletCards, active: method === 'nagad' },
                { label: 'Rocket', icon: CreditCard, active: method === 'rocket' }
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -3 }}
                  className={`rounded-card border p-4 ${
                    item.active
                      ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/15'
                      : 'border-ink-100 bg-white/50 dark:border-white/10 dark:bg-white/5'
                  }`}
                >
                  <item.icon className="h-6 w-6 text-brand-600" />
                  <p className="mt-4 font-semibold text-ink-900 dark:text-white">{item.label}</p>
                  <p className="mt-2 text-sm text-ink-500 dark:text-ink-100">
                    Submit transaction ID after sending money to the configured merchant number.
                  </p>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>
      ) : null}

      <Card>
        <DataTable columns={columns} rows={data} loading={isLoading} emptyTitle="No payments found" />
      </Card>
    </motion.div>
  );
}
