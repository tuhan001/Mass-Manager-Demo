import { motion } from 'framer-motion';
import clsx from 'clsx';

export function Card({ children, className, interactive = false, ...props }) {
  const Component = interactive ? motion.article : motion.div;
  return (
    <Component
      whileHover={interactive ? { y: -3 } : undefined}
      className={clsx('glass-panel rounded-card p-5', className)}
      {...props}
    >
      {children}
    </Component>
  );
}
