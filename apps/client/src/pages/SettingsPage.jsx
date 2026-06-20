import { motion } from 'framer-motion';
import { Save } from 'lucide-react';
import { Button } from '../components/ui/Button.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Input, Select } from '../components/ui/Input.jsx';
import { pageMotion } from '../lib/motion.js';

export function SettingsPage() {
  return (
    <motion.div {...pageMotion} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">System Settings</h1>
        <p className="mt-2 text-sm text-ink-500 dark:text-ink-100">Mess policy, payment numbers, notifications, and backup settings.</p>
      </div>

      <Card className="max-w-3xl">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="bKash number" placeholder="+8801XXXXXXXXX" />
          <Input label="Nagad number" placeholder="+8801XXXXXXXXX" />
          <Input label="Rocket number" placeholder="+8801XXXXXXXXX" />
          <Select label="Utility split">
            <option value="equal">Equal</option>
            <option value="meal_based">Meal based</option>
            <option value="custom">Custom</option>
          </Select>
          <Input label="Closing day" type="number" min="1" max="28" />
          <Select label="Backup frequency">
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </Select>
        </div>
        <Button className="mt-6" icon={Save}>
          Save Settings
        </Button>
      </Card>
    </motion.div>
  );
}
