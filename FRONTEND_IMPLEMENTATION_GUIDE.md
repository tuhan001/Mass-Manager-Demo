# 📱 Frontend Complete Implementation Guide

## Project Structure

```
apps/client/src/
├── components/
│   ├── layout/           # Layout components
│   │   ├── MemberLayout.jsx
│   │   ├── ManagerLayout.jsx
│   │   ├── AdminLayout.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Topbar.jsx
│   │   ├── MobileNav.jsx
│   │   └── NotificationPanel.jsx
│   ├── ui/               # Reusable UI components
│   │   ├── Card.jsx
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   ├── Toast.jsx
│   │   ├── Badge.jsx
│   │   ├── Skeleton.jsx
│   │   └── AnimatedCounter.jsx
│   └── common/
│       ├── LoadingScreen.jsx
│       ├── EmptyState.jsx
│       └── ErrorBoundary.jsx
├── pages/
│   ├── auth/
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   └── ForgotPasswordPage.jsx
│   ├── member/
│   │   ├── Dashboard.jsx
│   │   ├── MealEntry.jsx
│   │   ├── Payments.jsx
│   │   └── ...
│   ├── manager/
│   │   ├── Dashboard.jsx
│   │   ├── MemberManagement.jsx
│   │   └── ...
│   └── admin/
│       └── ...
├── hooks/
│   ├── useAuth.js
│   ├── useForm.js
│   ├── useApi.js
│   └── useQuery.js
├── context/
│   ├── AuthContext.jsx
│   ├── ThemeContext.jsx
│   └── NotificationContext.jsx
├── lib/
│   ├── api.js           # API client
│   ├── animations.js    # Framer Motion presets
│   └── format.js        # Utility functions
└── config/
    └── router.jsx
```

## Authentication Context Setup

```javascript
// apps/client/src/context/AuthContext.jsx
import React, { createContext, useContext, useReducer, useCallback } from 'react';
import * as api from '@/lib/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = useCallback(async (email, password) => {
    try {
      dispatch({ type: 'LOGIN_LOADING' });
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      dispatch({ type: 'LOGIN_SUCCESS', payload: data.user });
      return data.user;
    } catch (error) {
      dispatch({ type: 'LOGIN_ERROR', payload: error.message });
      throw error;
    }
  }, []);

  const register = useCallback(async (userData) => {
    try {
      dispatch({ type: 'REGISTER_LOADING' });
      const { data } = await api.post('/auth/register', userData);
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      dispatch({ type: 'LOGIN_SUCCESS', payload: data.user });
      return data.user;
    } catch (error) {
      dispatch({ type: 'REGISTER_ERROR', payload: error.message });
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      dispatch({ type: 'LOGOUT' });
    }
  }, []);

  const value = {
    ...state,
    login,
    register,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

const initialState = {
  user: null,
  isLoading: true,
  isAuthenticated: false,
  error: null
};

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN_LOADING':
      return { ...state, isLoading: true, error: null };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false
      };
    case 'LOGIN_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    case 'LOGOUT':
      return initialState;
    default:
      return state;
  }
}
```

## API Service Layer

```javascript
// apps/client/src/lib/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const { data } = await axios.post(
          `${import.meta.env.VITE_API_URL}/auth/refresh`,
          { refreshToken }
        );

        localStorage.setItem('accessToken', data.accessToken);
        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
```

## Member Dashboard Component Example

```javascript
// apps/client/src/pages/member/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import * as api from '@/lib/api';
import { Card } from '@/components/ui/Card';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { containerVariants, itemVariants } from '@/lib/animations';

export function MemberDashboard() {
  const { data: stats, isLoading } = useQuery(
    ['member-stats'],
    () => api.get('/analytics/member-stats').then(r => r.data),
    { refetchInterval: 5 * 60 * 1000 } // Refetch every 5 minutes
  );

  if (isLoading) return <DashboardSkeleton />;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Welcome Back! 👋
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Here's your meal statistics for this month
        </p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <motion.div variants={itemVariants}>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Total Meals
                </p>
                <AnimatedCounter
                  from={0}
                  to={stats?.totalMeals || 0}
                  className="text-3xl font-bold text-blue-600"
                />
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                <Utensils className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Due Amount
                </p>
                <p className="text-3xl font-bold text-red-600">
                  ৳{stats?.dueAmount || 0}
                </p>
              </div>
              <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-full">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Meal Rate
                </p>
                <p className="text-3xl font-bold text-green-600">
                  ৳{stats?.mealRate || 0}
                </p>
              </div>
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Last Payment
                </p>
                <p className="text-3xl font-bold text-purple-600">
                  ৳{stats?.lastPayment || 0}
                </p>
              </div>
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                <CreditCard className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      {/* Chart & Recent Activity */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Meal Trends</h2>
            <MealChart data={stats?.mealTrends} />
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <ActionButton to="/member/meal-entry" label="Enter Meal" />
              <ActionButton to="/member/payments" label="Make Payment" />
              <ActionButton to="/member/complaints" label="Complaint" />
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
```

## Using React Hook Form for Forms

```javascript
// Example: Meal Entry Form
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { mealEntrySchema } from '@/validators';

export function MealEntryForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(mealEntrySchema),
    mode: 'onChange'
  });

  const onSubmit = async (data) => {
    try {
      await api.post('/meals', data);
      toast.success('Meal entered successfully');
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Breakfast</label>
          <input
            {...register('breakfast.count', { valueAsNumber: true })}
            type="number"
            min="0"
            max="3"
            className="w-full px-3 py-2 border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Lunch</label>
          <input
            {...register('lunch.count', { valueAsNumber: true })}
            type="number"
            min="0"
            max="3"
            className="w-full px-3 py-2 border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Dinner</label>
          <input
            {...register('dinner.count', { valueAsNumber: true })}
            type="number"
            min="0"
            max="3"
            className="w-full px-3 py-2 border rounded"
          />
        </div>
      </div>
      <motion.button
        type="submit"
        className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Save Meal Entry
      </motion.button>
    </motion.form>
  );
}
```

## Key Implementation Patterns

1. **Use `useQuery` from React Query** for data fetching and caching
2. **Use `useForm` from React Hook Form** for form management
3. **Use Framer Motion** for all animations
4. **Use Context API** for global state (Auth, Theme, Notifications)
5. **Use Tailwind CSS** for styling
6. **Use Responsive Grid System** for layouts

## Performance Optimization

- ✅ Use React.memo for components
- ✅ Use useMemo and useCallback
- ✅ Implement code splitting with React.lazy
- ✅ Optimize images
- ✅ Use virtual scrolling for long lists

## Dark Mode Setup

```javascript
// apps/client/src/context/ThemeContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark' ||
      (!localStorage.getItem('theme') &&
       window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
```

---

**This structure ensures:**
- ✅ Scalability and modularity
- ✅ Reusable components
- ✅ Clean code organization
- ✅ Production-ready performance
- ✅ Professional animations
- ✅ Mobile-first responsive design
