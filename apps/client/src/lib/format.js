import { format } from 'date-fns';

export const currency = new Intl.NumberFormat('en-BD', {
  style: 'currency',
  currency: 'BDT',
  maximumFractionDigits: 0
});

export function formatCurrency(value = 0) {
  return currency.format(Number(value || 0));
}

export function formatDate(value) {
  if (!value) return 'Not set';
  return format(new Date(value), 'dd MMM yyyy');
}

export function titleCase(value = '') {
  return value
    .replace(/_/g, ' ')
    .replace(/\w\S*/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
}
