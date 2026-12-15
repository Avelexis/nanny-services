import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { loginSchema } from '../../schemas/authSchema.js';
import { useAuthStore } from '../../store/authStore.js';

import styles from './LoginForm.module.css';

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
      setSubmitError('Unable to log in. Please check your email and password.');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className={styles.title}>Log In</h2>

      <p className={styles.description}>
        Welcome back! Please enter your credentials to access your account and
        continue your babysitter search.
      </p>

      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor="login-email" className={styles.visuallyHidden}>
            Email
          </label>

          <input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="Email"
            className={styles.input}
            {...register('email')}
          />

          {errors.email && (
            <span className={styles.error} role="alert">
              {errors.email.message}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="login-password" className={styles.visuallyHidden}>
            Password
          </label>

          <div className={styles.passwordWrapper}>
            <input
              id="login-password"
              type={isPasswordVisible ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Password"
              className={styles.input}
              {...register('password')}
            />

            <button
              type="button"
              className={styles.passwordToggle}
              onClick={() => setIsPasswordVisible((previous) => !previous)}
              aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
            >
              {isPasswordVisible ? <Eye size={22} /> : <EyeOff size={22} />}
            </button>
          </div>

          {errors.password && (
            <span className={styles.error} role="alert">
              {errors.password.message}
            </span>
          )}
        </div>
      </div>

      {submitError && (
        <p className={styles.submitError} role="alert">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        className={styles.submitButton}
        disabled={isAuthSubmitting}
      >
        {isAuthSubmitting ? 'Logging in...' : 'Log In'}
      </button>
    </form>
  );
}

export default LoginForm;
