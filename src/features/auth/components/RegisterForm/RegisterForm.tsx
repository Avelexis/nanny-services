import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { registerSchema } from '../../schemas/authSchema.js';
import { useAuthStore } from '../../store/authStore.js';

import styles from './RegisterForm.module.css';

interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
}

function RegisterForm() {
  const [submitError, setSubmitError] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const registerUser = useAuthStore((state) => state.register);
  const isAuthSubmitting = useAuthStore((state) => state.isAuthSubmitting);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setSubmitError('');

    try {
      await registerUser(data.name, data.email, data.password);
      reset();
    } catch (error) {
      console.error('Registration failed:', error);

      setSubmitError(
        'Unable to create an account. Please check your details and try again.',
      );
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className={styles.title}>Registration</h2>

      <p className={styles.description}>
        Thank you for your interest in our platform! In order to register, we
        need some information. Please provide us with the following information.
      </p>

      <div className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor="register-name" className={styles.visuallyHidden}>
            Name
          </label>

          <input
            id="register-name"
            type="text"
            autoComplete="name"
            placeholder="Name"
            className={styles.input}
            {...register('name')}
          />

          {errors.name && (
            <span className={styles.error} role="alert">
              {errors.name.message}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="register-email" className={styles.visuallyHidden}>
            Email
          </label>

          <input
            id="register-email"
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
          <label htmlFor="register-password" className={styles.visuallyHidden}>
            Password
          </label>

          <div className={styles.passwordWrapper}>
            <input
              id="register-password"
              type={isPasswordVisible ? 'text' : 'password'}
              autoComplete="new-password"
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
        {isAuthSubmitting ? 'Registering...' : 'Sign Up'}
      </button>
    </form>
  );
}

export default RegisterForm;
