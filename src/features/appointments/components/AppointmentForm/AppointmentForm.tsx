import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { appointmentSchema } from '../../schemas/appointmentSchema';

import type { AppointmentFormData } from '../../../../types/appointment.types';

import TimePicker from '../../../../components/TimePicker/TimePicker';

import styles from './AppointmentForm.module.css';

interface AppointmentFormProps {
  nannyName: string;
  nannyAvatar: string;
  onSubmit: (data: AppointmentFormData) => Promise<void>;
}

function AppointmentForm({
  nannyName,
  nannyAvatar,
  onSubmit,
}: AppointmentFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormData>({
    resolver: yupResolver(appointmentSchema),
    defaultValues: {
      address: '',
      phone: '',
      childAge: '',
      time: '',
      email: '',
      parentName: '',
      comment: '',
    },
  });

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <p className={styles.description}>
        Arranging a meeting with a caregiver for your child is the first step to
        creating a safe and comfortable environment. Fill out the form below so
        we can match you with the perfect care partner.
      </p>

      <div className={styles.nannyInfo}>
        <img src={nannyAvatar} alt={nannyName} className={styles.nannyAvatar} />

        <div className={styles.nannyDetails}>
          <span>Your nanny</span>
          <strong>{nannyName}</strong>
        </div>
      </div>

      <div className={styles.fields}>
        <div className={styles.row}>
          <div className={styles.field}>
            <input
              {...register('address')}
              type="text"
              placeholder="Address"
              aria-label="Address"
              className={styles.input}
            />

            {errors.address && (
              <span className={styles.error}>{errors.address.message}</span>
            )}
          </div>

          <div className={styles.field}>
            <input
              {...register('phone')}
              type="tel"
              placeholder="+380"
              aria-label="Phone number"
              className={styles.input}
            />

            {errors.phone && (
              <span className={styles.error}>{errors.phone.message}</span>
            )}
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <input
              {...register('childAge')}
              type="text"
              placeholder="Child's age"
              aria-label="Child's age"
              className={styles.input}
            />

            {errors.childAge && (
              <span className={styles.error}>{errors.childAge.message}</span>
            )}
          </div>

          <div className={styles.field}>
            <Controller
              name="time"
              control={control}
              render={({ field }) => (
                <TimePicker
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.time?.message}
                />
              )}
            />
          </div>
        </div>

        <div className={styles.field}>
          <input
            {...register('email')}
            type="email"
            placeholder="Email"
            aria-label="Email"
            className={styles.input}
          />

          {errors.email && (
            <span className={styles.error}>{errors.email.message}</span>
          )}
        </div>

        <div className={styles.field}>
          <input
            {...register('parentName')}
            type="text"
            placeholder="Father's or mother's name"
            aria-label="Father's or mother's name"
            className={styles.input}
          />

          {errors.parentName && (
            <span className={styles.error}>{errors.parentName.message}</span>
          )}
        </div>

        <div className={styles.field}>
          <textarea
            {...register('comment')}
            placeholder="Comment"
            aria-label="Comment"
            className={styles.textarea}
            rows={3}
          />

          {errors.comment && (
            <span className={styles.error}>{errors.comment.message}</span>
          )}
        </div>
      </div>

      <button
        type="submit"
        className={styles.submitButton}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Sending...' : 'Send'}
      </button>
    </form>
  );
}

export default AppointmentForm;
