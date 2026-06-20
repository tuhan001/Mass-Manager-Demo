import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Plus, Search } from 'lucide-react';
import { Button } from '../components/ui/Button.jsx';
import { Card } from '../components/ui/Card.jsx';
import { DataTable } from '../components/ui/DataTable.jsx';
import { Input, Select, Textarea } from '../components/ui/Input.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { StatCard } from '../components/ui/StatCard.jsx';
import { useCreateResource, useResource } from '../hooks/useResource.js';
import { tableFallback } from '../lib/mockData.js';
import { pageMotion } from '../lib/motion.js';

function Field({ field, register }) {
  const common = {
    label: field.label,
    placeholder: field.placeholder,
    type: field.type || 'text',
    ...register(field.name, field.required ? { required: `${field.label} is required` } : undefined)
  };

  if (field.kind === 'textarea') return <Textarea {...common} />;
  if (field.kind === 'select') {
    return (
      <Select {...common}>
        <option value="">Select {field.label}</option>
        {field.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
    );
  }
  return <Input {...common} />;
}

export function FeaturePage({ title, subtitle, resource, columns, fields = [], fallback = tableFallback, stats = [] }) {
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const queryParams = useMemo(() => ({ search, limit: 20 }), [search]);
  const { data = fallback, isLoading } = useResource(resource, queryParams, fallback);
  const createMutation = useCreateResource(resource);
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (values) => {
    const payload = Object.fromEntries(
      Object.entries(values)
        .filter(([, value]) => value !== '' && value !== undefined && value !== null)
        .map(([key, value]) => {
          const field = fields.find((item) => item.name === key);
          return [key, field?.type === 'number' ? Number(value) : value];
        })
    );
    await createMutation.mutateAsync(payload);
    reset();
    setOpen(false);
  };

  return (
    <motion.div {...pageMotion} className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">{title}</h1>
          {subtitle ? <p className="mt-2 max-w-2xl text-sm text-ink-500 dark:text-ink-100">{subtitle}</p> : null}
        </div>
        {fields.length ? (
          <Button icon={Plus} onClick={() => setOpen(true)}>
            Add New
          </Button>
        ) : null}
      </div>

      {stats.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <StatCard key={item.title} {...item} />
          ))}
        </div>
      ) : null}

      <Card>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-ink-500" />
            <Input
              className="pl-9"
              placeholder={`Search ${title.toLowerCase()}`}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>
        <DataTable columns={columns} rows={data} loading={isLoading} emptyTitle={`No ${title.toLowerCase()} found`} />
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title={`Add ${title}`}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {fields.map((field) => (
            <Field key={field.name} field={field} register={register} />
          ))}
          <Button type="submit" className="w-full" disabled={createMutation.isPending}>
            {createMutation.isPending ? 'Saving' : 'Save'}
          </Button>
        </form>
      </Modal>
    </motion.div>
  );
}
