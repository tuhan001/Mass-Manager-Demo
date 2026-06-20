import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { CalendarCheck, Plus, Soup } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { Input, Select, Textarea } from '../../components/ui/Input.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { api, getApiError } from '../../lib/api.js';
import { pageMotion } from '../../lib/motion.js';

const defaultSlots = {
  breakfast: { enabled: true, count: 1 },
  lunch: { enabled: true, count: 1 },
  dinner: { enabled: true, count: 1 }
};

function MealToggle({ label, value, onChange }) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onChange({ ...value, enabled: !value.enabled })}
      className={`rounded-card border p-5 text-left transition ${
        value.enabled
          ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-100'
          : 'border-ink-100 bg-white/60 text-ink-500 dark:border-white/10 dark:bg-white/5 dark:text-ink-100'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold">{label}</p>
        <Badge tone={value.enabled ? 'success' : 'neutral'}>{value.enabled ? 'On' : 'Off'}</Badge>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <Button
          variant="secondary"
          className="h-8 w-8 px-0"
          onClick={(event) => {
            event.stopPropagation();
            onChange({ ...value, count: Math.max(0, value.count - 1) });
          }}
        >
          -
        </Button>
        <span className="grid h-8 min-w-10 place-items-center rounded-card bg-white/70 text-sm font-bold dark:bg-white/10">
          {value.count}
        </span>
        <Button
          variant="secondary"
          className="h-8 w-8 px-0"
          onClick={(event) => {
            event.stopPropagation();
            onChange({ ...value, count: Math.min(10, value.count + 1) });
          }}
        >
          +
        </Button>
      </div>
    </motion.button>
  );
}

export function MealEntry() {
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [slots, setSlots] = useState(defaultSlots);
  const { register, handleSubmit, reset } = useForm({
    defaultValues: { mealSlot: 'dinner', count: 1 }
  });

  const { data: menu } = useQuery({
    queryKey: ['today-menu', date],
    queryFn: async () => {
      const response = await api.get('/menus', { params: { date, limit: 1 } });
      return response.data.data?.[0];
    },
    placeholderData: {
      breakfast: { items: ['Ruti', 'Dal', 'Egg'] },
      lunch: { items: ['Rice', 'Fish Curry', 'Vegetable'] },
      dinner: { items: ['Khichuri', 'Chicken Curry', 'Salad'] }
    }
  });

  const mealMutation = useMutation({
    mutationFn: async () => api.post('/meals/daily', { date, ...slots }),
    onSuccess: () => toast.success('Meal preference saved'),
    onError: (error) => toast.error(getApiError(error, 'Unable to save meal'))
  });

  const guestMutation = useMutation({
    mutationFn: async (payload) =>
      api.post('/guest-meals', {
        ...payload,
        date,
        count: Number(payload.count)
      }),
    onSuccess: () => {
      toast.success('Guest meal added');
      reset({ mealSlot: 'dinner', count: 1 });
    },
    onError: (error) => toast.error(getApiError(error, 'Unable to add guest meal'))
  });

  return (
    <motion.div {...pageMotion} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">Daily Meal Entry</h1>
        <p className="mt-2 text-sm text-ink-500 dark:text-ink-100">Manage meal on/off, counts, and guest meals.</p>
      </div>

      <Card>
        <div className="mb-5 grid gap-4 sm:grid-cols-[220px_1fr] sm:items-end">
          <Input label="Meal date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
          <div className="flex justify-start sm:justify-end">
            <Button icon={CalendarCheck} onClick={() => mealMutation.mutate()} disabled={mealMutation.isPending}>
              {mealMutation.isPending ? 'Saving' : 'Save Meal'}
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {Object.entries(slots).map(([key, value]) => (
            <MealToggle
              key={key}
              label={key.charAt(0).toUpperCase() + key.slice(1)}
              value={value}
              onChange={(next) => setSlots((current) => ({ ...current, [key]: next }))}
            />
          ))}
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
        <Card>
          <div className="mb-4 flex items-center gap-2">
            <Soup className="h-5 w-5 text-brand-600" />
            <h2 className="text-base font-semibold text-ink-900 dark:text-white">Today's Menu</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {['breakfast', 'lunch', 'dinner'].map((slot) => (
              <div key={slot} className="rounded-card bg-white/60 p-4 dark:bg-white/10">
                <p className="mb-2 text-sm font-semibold capitalize text-ink-900 dark:text-white">{slot}</p>
                <p className="text-sm text-ink-500 dark:text-ink-100">{menu?.[slot]?.items?.join(', ') || 'Menu pending'}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-semibold text-ink-900 dark:text-white">Guest Meal</h2>
          <form onSubmit={handleSubmit((values) => guestMutation.mutate(values))} className="mt-4 space-y-4">
            <Select label="Meal slot" {...register('mealSlot')}>
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
            </Select>
            <Input label="Guest count" type="number" min="1" max="20" {...register('count')} />
            <Textarea label="Note" {...register('note')} />
            <Button type="submit" icon={Plus} className="w-full" disabled={guestMutation.isPending}>
              {guestMutation.isPending ? 'Adding' : 'Add Guest Meal'}
            </Button>
          </form>
        </Card>
      </div>
    </motion.div>
  );
}
