import { motion } from 'framer-motion';
import { Mail, Phone, ShieldCheck } from 'lucide-react';
import { Card } from '../components/ui/Card.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Input } from '../components/ui/Input.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { roleName } from '../config/navigation.jsx';
import { pageMotion } from '../lib/motion.js';

export function Profile() {
  const { user } = useAuth();

  return (
    <motion.div {...pageMotion} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">Profile</h1>
        <p className="mt-2 text-sm text-ink-500 dark:text-ink-100">Account, QR identification, and notification preferences.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.75fr_1fr]">
        <Card>
          <div className="flex flex-col items-center text-center">
            <div className="grid h-20 w-20 place-items-center rounded-card bg-brand-100 text-2xl font-bold text-brand-700">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <h2 className="mt-4 text-xl font-bold text-ink-900 dark:text-white">{user?.name}</h2>
            <Badge tone="info" className="mt-2">
              {roleName[user?.role]}
            </Badge>
            <div className="mt-5 space-y-2 text-sm text-ink-500 dark:text-ink-100">
              <p className="flex items-center justify-center gap-2">
                <Mail className="h-4 w-4" /> {user?.email}
              </p>
              <p className="flex items-center justify-center gap-2">
                <Phone className="h-4 w-4" /> {user?.phone}
              </p>
            </div>
            {user?.qrCodeDataUrl ? (
              <img className="mt-6 h-36 w-36 rounded-card bg-white p-2" src={user.qrCodeDataUrl} alt="Member QR code" />
            ) : null}
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-semibold text-ink-900 dark:text-white">Profile Details</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Input label="Name" defaultValue={user?.name} />
            <Input label="Phone" defaultValue={user?.phone} />
            <Input label="Email" defaultValue={user?.email} className="sm:col-span-2" />
            <Input label="Address" defaultValue={user?.address} className="sm:col-span-2" />
          </div>
          <Button className="mt-5" icon={ShieldCheck}>
            Save Changes
          </Button>
        </Card>
      </div>
    </motion.div>
  );
}
