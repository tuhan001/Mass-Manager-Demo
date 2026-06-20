import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { Button } from '../components/ui/Button.jsx';
import { pageMotion } from '../lib/motion.js';

export function NotFound() {
  return (
    <motion.div {...pageMotion} className="grid min-h-[60vh] place-items-center text-center">
      <div>
        <p className="text-sm font-semibold text-brand-600">404</p>
        <h1 className="mt-3 text-3xl font-bold text-ink-900 dark:text-white">Page not found</h1>
        <Link to="/">
          <Button className="mt-6" icon={Home}>
            Back to dashboard
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
