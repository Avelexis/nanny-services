import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { loginSchema } from '../../schemas/authSchema.js';
import { useAuthStore } from '../../store/authStore.js';

interface LoginFormValues {
  email: string;
  password: string;
}

function LoginForm() {
  const [submitError, setSubmitError] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const loginUser = useAuthStore((state) => state.login);
  const isAuthSubmitting = useAuthStore((state) => state.isAuthSubmitting);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setSubmitError('');

    try {
      await loginUser(data.email, data.password);
      reset();
    } catch (error) {
      console.error('Login failed:', error);

      setSubmitError('Не вдалося увійти. Перевірте email та пароль.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2>Log In</h2>

      <p>
        Welcome back! Please enter your credentials to access your account and
        continue your babysitter search.
      </p>

      <div>
        <label htmlFor="login-email">Email</label>

        <input
          id="login-email"
          type="email"
          autoComplete="email"
          {...register('email')}
        />

        {errors.email && <p role="alert">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="login-password">Password</label>

        <div>
          <input
            id="login-password"
            type={isPasswordVisible ? 'text' : 'password'}
            autoComplete="current-password"
            {...register('password')}
          />

          <button
            type="button"
            onClick={() => setIsPasswordVisible((previous) => !previous)}
            aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
          >
            {isPasswordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {errors.password && <p role="alert">{errors.password.message}</p>}
      </div>

      {submitError && <p role="alert">{submitError}</p>}

      <button type="submit" disabled={isAuthSubmitting}>
        {isAuthSubmitting ? 'Logging in...' : 'Log In'}
      </button>
    </form>
  );
}

export default LoginForm;
