import dayjs from 'dayjs';

export function normalizeDate(date = new Date()) {
  return dayjs(date).startOf('day').toDate();
}

export function monthKey(date = new Date()) {
  return dayjs(date).format('YYYY-MM');
}

export function monthRange(month = monthKey()) {
  const start = dayjs(`${month}-01`).startOf('month');
  return {
    start: start.toDate(),
    end: start.endOf('month').toDate(),
    key: start.format('YYYY-MM')
  };
}

export function lastMonths(count = 6) {
  return Array.from({ length: count })
    .map((_, index) => dayjs().subtract(count - index - 1, 'month').format('YYYY-MM'));
}
