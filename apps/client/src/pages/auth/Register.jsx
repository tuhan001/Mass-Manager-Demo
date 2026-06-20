import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Utensils } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { roleHome } from '../../config/navigation.jsx';

export function Register() {
  const navigate = useNavigate();
  const { register: createAccount, user } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm();

  useEffect(() => {
    if (user) navigate(roleHome[user.role] || '/', { replace: true });
  }, [navigate, user]);

  const onSubmit = async (values) => {
    const signedIn = await createAccount(values);
    navigate(roleHome[signedIn.role] || '/', { replace: true });
  };

  return (
    <div className="grid min-h-screen place-items-center px-4 py-10">
      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="glass-panel w-full max-w-2xl rounded-card p-6 sm:p-8"
      >
        <div className="mb-8 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-card bg-brand-600 text-white">
            <Utensils className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-ink-900 dark:text-white">Create account</h1>
            <p className="text-sm text-ink-500 dark:text-ink-100">First account becomes Super Admin.</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Full name" error={errors.name?.message} {...register('name', { required: 'Name is required' })} />
          <Input label="Phone" error={errors.phone?.message} {...register('phone', { required: 'Phone is required' })} />
          <Input
            label="Email"
            type="email"
            className="sm:col-span-2"
            error={errors.email?.message}
            {...register('email', { required: 'Email is required' })}
          />
          <Input
            label="Password"
            type="password"
            error={errors.password?.message}
            {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Minimum 8 characters' } })}
          />
          <Input label="District" {...register('district')} />
          <Input label="Address" className="sm:col-span-2" {...register('address')} />
        </div>

        <Button type="submit" className="mt-6 w-full" icon={UserPlus} disabled={isSubmitting}>
          {isSubmitting ? 'Creating account' : 'Create account'}
        </Button>

        <p className="mt-6 text-center text-sm text-ink-500 dark:text-ink-100">
          Already registered?{' '}
          <Link className="font-semibold text-brand-600 hover:text-brand-700" to="/login">
            Sign in
          </Link>
        </p>
      </motion.form>
    </div>
  );
}
