import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { LockKeyhole, Mail, Utensils } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { roleHome } from '../../config/navigation.jsx';

export function Login() {
  const navigate = useNavigate();
  const { login, user } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      email: 'manager@mess.test',
      password: 'Password123!'
    }
  });

  useEffect(() => {
    if (user) navigate(roleHome[user.role] || '/', { replace: true });
  }, [navigate, user]);

  const onSubmit = async (values) => {
    const signedIn = await login(values);
    navigate(roleHome[signedIn.role] || '/', { replace: true });
  };

  return (
    <div className="grid min-h-screen place-items-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="grid w-full max-w-5xl overflow-hidden rounded-card border border-ink-100 bg-white/75 shadow-glow backdrop-blur-xl dark:border-white/10 dark:bg-white/10 lg:grid-cols-[1fr_0.9fr]"
      >
        <div className="p-6 sm:p-8 lg:p-10">
          <motion.div whileHover={{ rotate: -6 }} className="grid h-12 w-12 place-items-center rounded-card bg-brand-600 text-white">
            <Utensils className="h-6 w-6" />
          </motion.div>
          <h1 className="mt-8 text-3xl font-bold text-ink-900 dark:text-white">Sign in</h1>
          <p className="mt-2 text-sm text-ink-500 dark:text-ink-100">Access your mess dashboard and daily operations.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              icon={Mail}
              error={errors.email?.message}
              {...register('email', { required: 'Email is required' })}
            />
            <Input
              label="Password"
              type="password"
              autoComplete="current-password"
              icon={LockKeyhole}
              error={errors.password?.message}
              {...register('password', { required: 'Password is required' })}
            />
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in' : 'Sign in'}
            </Button>
          </form>

          <p className="mt-6 text-sm text-ink-500 dark:text-ink-100">
            New member?{' '}
            <Link className="font-semibold text-brand-600 hover:text-brand-700" to="/register">
              Create account
            </Link>
          </p>
        </div>

        <div className="hidden border-l border-ink-100 bg-ink-900 p-8 text-white dark:border-white/10 lg:block">
          <div className="flex h-full flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-brand-100">Bangladesh Mess Operations</p>
              <h2 className="mt-5 text-4xl font-bold leading-tight">Meals, payments, notices, and monthly settlement in one workspace.</h2>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {['Meal Rate', 'Due Tracking', 'Reports'].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.08 }}
                  className="rounded-card bg-white/10 p-4"
                >
                  <p className="text-sm font-semibold">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
