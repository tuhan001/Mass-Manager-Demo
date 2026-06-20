import { ResponsiveContainer } from 'recharts';
import { Card } from './Card.jsx';

export function ChartCard({ title, action, children, height = 280 }) {
  return (
    <Card className="min-h-80">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-ink-900 dark:text-white">{title}</h2>
        </div>
        {action}
      </div>
      <div style={{ width: '100%', height }}>
        <ResponsiveContainer>{children}</ResponsiveContainer>
      </div>
    </Card>
  );
}
