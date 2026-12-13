import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { registerSchema } from '../../schemas/authSchema.js';
import { useAuthStore } from '../../store/authStore.js';

interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
}

function RegisterForm() {
  const [submitError, setSubmitError] = useState('');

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
        'Не вдалося створити акаунт. Перевірте дані та спробуйте ще раз.',
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2>Registration</h2>

      <div>
        <label htmlFor="register-name">Name</label>
        <input
          id="register-name"
          type="text"
          autoComplete="name"
          {...register('name')}
        />
        {errors.name && <p role="alert">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="register-email">Email</label>
        <input
          id="register-email"
          type="email"
          autoComplete="email"
          {...register('email')}
        />
        {errors.email && <p role="alert">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="register-password">Password</label>
        <input
          id="register-password"
          type="password"
          autoComplete="new-password"
          {...register('password')}
        />
        {errors.password && <p role="alert">{errors.password.message}</p>}
      </div>

      {submitError && <p role="alert">{submitError}</p>}

      <button type="submit" disabled={isAuthSubmitting}>
        {isAuthSubmitting ? 'Registering...' : 'Sign Up'}
      </button>
    </form>
  );
}

export default RegisterForm;
