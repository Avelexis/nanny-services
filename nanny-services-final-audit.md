

# ==========================================
# FILE: src/features/nannies/components/NannyCard/NannyCard.tsx
# ==========================================

import { useState } from 'react';

import type { Nanny } from '../../../../types/nanny.types';
import type { AppointmentFormData } from '../../../../types/appointment.types';

import { useModal } from '../../../../hooks/useModal';
import { useAuth } from '../../../../hooks/useAuth';

import { useFavoritesStore } from '../../../favorites/store/favoritesStore';

import Modal from '../../../../components/Modal/Modal';
import AppointmentForm from '../../../appointments/components/AppointmentForm/AppointmentForm';

import { createAppointment } from '../../../appointments/services/appointmentsService';

import styles from './NannyCard.module.css';

interface NannyCardProps {
  nanny: Nanny;
}

function NannyCard({ nanny }: NannyCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isFavoriteSubmitting, setIsFavoriteSubmitting] = useState(false);

  const appointmentModal = useModal();
  const { user, isAuthenticated } = useAuth();

  const favoriteIds = useFavoritesStore((state) => state.favoriteIds);
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const isFavorite = favoriteIds.includes(nanny.id);

  const handleToggleDetails = () => {
    setIsExpanded((prevState) => !prevState);
  };

  const handleToggleFavorite = async () => {
    if (!isAuthenticated || !user) {
      window.alert('Please log in to add nannies to your favorites.');
      return;
    }

    if (isFavoriteSubmitting) return;

    setIsFavoriteSubmitting(true);

    try {
      await toggleFavorite(user.uid, nanny.id);
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
      window.alert('Failed to update favorites. Please try again.');
    } finally {
      setIsFavoriteSubmitting(false);
    }
  };

  const handleAppointmentSubmit = async (formData: AppointmentFormData) => {
    if (!isAuthenticated || !user) {
      window.alert('Please log in to make an appointment.');
      return;
    }

    try {
      await createAppointment({
        formData,
        nannyId: nanny.id,
        nannyName: nanny.name,
        uid: user.uid,
      });

      window.alert('Your appointment request has been sent!');
      appointmentModal.closeModal();
    } catch (error) {
      console.error('Failed to create appointment:', error);
      window.alert('Failed to send your request. Please try again.');
    }
  };

  return (
    <>
      <article className={styles.card}>
        <div className={styles.avatarWrapper}>
          <img
            src={nanny.avatar_url}
            alt={nanny.name}
            className={styles.avatar}
          />

          <span className={styles.onlineIndicator} aria-hidden="true" />
        </div>

        <div className={styles.content}>
          <div className={styles.header}>
            <div>
              <p className={styles.category}>Nanny</p>
              <h2 className={styles.name}>{nanny.name}</h2>
            </div>

            <div className={styles.meta}>
              <span className={styles.location}>
                <svg>
                  <use href="/src/assets/nannies-icons.svg#icon-location" />
                </svg>
                {nanny.location}
              </span>

              <span className={styles.rating}>
                <svg>
                  <use href="/src/assets/nannies-icons.svg#icon-star" />
                </svg>
                {nanny.rating}
              </span>

              <span className={styles.price}>
                Price / 1 hour: <strong>${nanny.price_per_hour}</strong>
              </span>

              <button
                type="button"
                className={`${styles.favoriteButton} ${
                  isFavorite ? styles.favoriteActive : ''
                }`}
                onClick={handleToggleFavorite}
                disabled={isFavoriteSubmitting}
                aria-label={
                  isFavorite ? 'Remove from favorites' : 'Add to favorites'
                }
                aria-pressed={isFavorite}
              >
                <svg>
                  <use
                    href={
                      isFavorite
                        ? '/src/assets/nannies-icons.svg#icon-heart-filled'
                        : '/src/assets/nannies-icons.svg#icon-heart-outline'
                    }
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className={styles.details}>
            <p>
              <span>Age</span>
              {new Date().getFullYear() -
                new Date(nanny.birthday).getFullYear()}
            </p>

            <p>
              <span>Experience</span>
              {nanny.experience}
            </p>

            <p>
              <span>Kids age</span>
              {nanny.kids_age}
            </p>

            <p>
              <span>Characters</span>
              {nanny.characters.join(', ')}
            </p>

            <p>
              <span>Education</span>
              {nanny.education}
            </p>
          </div>

          <p className={styles.about}>{nanny.about}</p>

          <button
            type="button"
            className={styles.readMoreButton}
            onClick={handleToggleDetails}
            aria-expanded={isExpanded}
          >
            {isExpanded ? 'Read less' : 'Read more'}
          </button>

          {isExpanded && (
            <div className={styles.expandedContent}>
              <section className={styles.reviews}>
                {nanny.reviews.length > 0 ? (
                  <ul>
                    {nanny.reviews.map((review, index) => (
                      <li key={`${review.reviewer}-${index}`}>
                        <div className={styles.reviewHeader}>
                          <div className={styles.reviewAvatar}>
                            {review.reviewer.trim().charAt(0).toUpperCase()}
                          </div>

                          <div className={styles.reviewAuthor}>
                            <strong>{review.reviewer}</strong>

                            <span className={styles.reviewRating}>
                              <svg>
                                <use href="/src/assets/nannies-icons.svg#icon-star" />
                              </svg>
                              {review.rating.toFixed(1)}
                            </span>
                          </div>
                        </div>

                        <p className={styles.reviewComment}>{review.comment}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No reviews yet.</p>
                )}
              </section>

              <button
                type="button"
                className={styles.appointmentButton}
                onClick={appointmentModal.openModal}
              >
                Make an appointment
              </button>
            </div>
          )}
        </div>
      </article>

      <Modal
        isOpen={appointmentModal.isOpen}
        onClose={appointmentModal.closeModal}
        title="Make an appointment with a babysitter"
        size="appointment"
      >
        <AppointmentForm
          nannyName={nanny.name}
          nannyAvatar={nanny.avatar_url}
          onSubmit={handleAppointmentSubmit}
        />
      </Modal>
    </>
  );
}

export default NannyCard;


# ==========================================
# FILE: src/features/nannies/components/NannyCard/NannyCard.module.css
# ==========================================

.card {
  display: flex;
  align-items: flex-start;
  gap: 24px;

  width: 100%;
  padding: 24px;

  border-radius: 24px;
  background-color: var(--color-white);
}

/* Avatar */

.avatarWrapper {
  position: relative;
  flex-shrink: 0;

  width: 120px;
  height: 120px;
  padding: 12px;

  border: 2px solid rgba(16, 57, 49, 0.2);
  border-radius: 30px;
}

.avatar {
  display: block;

  width: 100%;
  height: 100%;

  object-fit: cover;
  border-radius: 15px;
}

/* Online indicator */

.onlineIndicator {
  position: absolute;
  top: 7px;
  right: 7px;

  width: 14px;
  height: 14px;

  border: 2px solid var(--color-white);
  border-radius: 50%;

  background-color: #38cd3e;
}

/* Content */

.content {
  flex: 1;
  min-width: 0;
}

.header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;

  margin-bottom: 24px;
}

.category {
  margin-bottom: 8px;
  font-weight: 500;
  color: var(--color-text-secondary);
  font-size: 16px;
  line-height: 1.5;
}

.name {
  margin: 0;

  color: var(--color-text-primary);
  font-size: 24px;
  font-weight: 500;
  line-height: 1;
}

/* Meta information */

.meta {
  display: flex;
  align-items: center;
  gap: 16px;
  font-weight: 500;
  line-height: 1.5;

  color: var(--color-text-primary);
  font-size: 16px;
  white-space: nowrap;
}

.location,
.rating {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.location svg,
.rating svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.price {
  color: var(--color-text-primary);
}

.price strong {
  color: #38cd3e;
  font-weight: 500;
}

/* Favorite button */

.favoriteButton {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 26px;
  height: 26px;
  padding: 0;

  border: none;
  background: transparent;
  color: var(--color-primary);

  cursor: pointer;
}

.favoriteButton svg {
  width: 26px;
  height: 26px;
}

/* Details */

.details {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  margin-bottom: 24px;
}

.details p {
  display: flex;
  align-items: center;
  gap: 4px;
  font-weight: 500;

  margin: 0;
  padding: 8px 16px;

  border-radius: 24px;
  background-color: #f3f3f3;

  color: var(--color-text-primary);
  font-size: 16px;
  line-height: 1.5;
}

.details span {
  color: var(--color-text-secondary);
}

/* About */

.about {
  margin-bottom: 14px;
  font-weight: 400;

  color: rgba(17, 16, 28, 0.5);
  font-size: 16px;
  line-height: 1.25;
}

/* Read more */

.readMoreButton {
  padding: 0;

  border: none;
  background: transparent;

  color: var(--color-text-primary);
  font-size: 16px;
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-skip-ink: none;

  cursor: pointer;
  transition: color var(--transition);
}

.readMoreButton:hover {
  color: var(--color-primary-hover);
}

/* Expanded content */

.expandedContent {
  margin-top: 24px;
}

/* Reviews */

.reviews {
  margin-top: 0;
  padding-top: 0;
  border-top: none;
}

.reviews ul {
  display: flex;
  flex-direction: column;
  gap: 25px;

  margin: 0;
  padding: 0;

  list-style: none;
}

.reviews li {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.reviewHeader {
  display: flex;
  align-items: center;
  gap: 12px;
}

.reviewAvatar {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 44px;
  height: 44px;

  border-radius: 100px;
  background: rgba(16, 57, 49, 0.2);

  color: var(--color-primary);
  font-size: 16px;
  font-weight: 500;
}

.reviewAuthor {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.reviewAuthor strong {
  color: var(--color-text-primary);
  font-size: 16px;
  font-weight: 500;
  line-height: 1.25;
}

.reviewRating {
  display: flex;
  align-items: center;
  gap: 8px;

  color: var(--color-text-primary);
  font-size: 14px;
  font-weight: 500;
}

.reviewRating svg {
  width: 16px;
  height: 16px;
  fill: #ffc531;
}

.reviewComment,
.reviews > p {
  margin: 0;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.25;
  color: rgba(17, 16, 28, 0.5);
}

/* Appointment button */

.appointmentButton {
  display: block;

  min-height: 48px;
  margin-top: 48px;
  padding: 14px 28px;

  border: none;
  border-radius: 30px;
  background-color: var(--color-primary);

  color: var(--color-white);
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.01em;

  cursor: pointer;
  transition: background-color var(--transition);
}

.appointmentButton:hover {
  background-color: var(--color-primary-hover);
}


# ==========================================
# FILE: src/features/nannies/services/nanniesService.ts
# ==========================================

import { ref, get, query, orderByKey, limitToFirst } from 'firebase/database';

import { database } from '../../../services/firebase/firebase.js';

import type { Nanny } from '../../../types/nanny.types';

// Отримати обмежену кількість нянь для сторінки Nannies
export const getNannies = async (limit = 3): Promise<Nanny[]> => {
  const nanniesRef = ref(database, 'nannies');

  const nanniesQuery = query(nanniesRef, orderByKey(), limitToFirst(limit));

  const snapshot = await get(nanniesQuery);

  if (!snapshot.exists()) {
    return [];
  }

  const data = snapshot.val();

  return Object.entries(data).map(([id, nanny]) => ({
    id,
    ...(nanny as Omit<Nanny, 'id'>),
  }));
};

// Отримати всіх нянь для сторінки Favorites
export const getAllNannies = async (): Promise<Nanny[]> => {
  const nanniesRef = ref(database, 'nannies');

  const snapshot = await get(nanniesRef);

  if (!snapshot.exists()) {
    return [];
  }

  const data = snapshot.val();

  return Object.entries(data).map(([id, nanny]) => ({
    id,
    ...(nanny as Omit<Nanny, 'id'>),
  }));
};


# ==========================================
# FILE: src/features/appointments/components/AppointmentForm/AppointmentForm.tsx
# ==========================================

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


# ==========================================
# FILE: src/features/appointments/components/AppointmentForm/AppointmentForm.module.css
# ==========================================

.form {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.description {
  margin: 0;
  font-weight: 400;
  line-height: 1.25;
  color: rgba(17, 16, 28, 0.5);
  font-size: 16px;
  margin-bottom: 40px;
}

/* Nanny information */

.nannyInfo {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 40px;
}

.nannyAvatar {
  display: block;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 15px;
  object-fit: cover;
}

.nannyDetails {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nannyDetails span {
  color: var(--color-text-secondary);
  font-weight: 500;
  font-size: 12px;
  line-height: 1.33333;
}

.nannyDetails strong {
  color: var(--color-text-primary);
  font-weight: 500;
  font-size: 16px;
  line-height: 1.5;
}

/* Form fields */

.fields {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.field {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 4px;
}

.input,
.textarea {
  width: 100%;
  min-width: 0;
  padding: 16px 18px;

  border: 1px solid rgba(17, 16, 28, 0.1);
  border-radius: 12px;
  background-color: var(--color-white);

  color: var(--color-text-primary);
  font-family: var(--font-family);
  font-weight: 400;
  font-size: 16px;
  line-height: 1.25;

  outline: none;
  transition: border-color var(--transition);
}

.input {
  height: 44px;
}

.textarea {
  min-height: 116px;
  resize: none;
  overflow-y: auto;
  scrollbar-width: none; /* Firefox */
  margin-bottom: 40px;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.25;
  color: #11101c;
}

.textarea::-webkit-scrollbar {
  display: none; /* Chrome, Edge, Safari */
}

.input:focus,
.textarea:focus {
  border-color: var(--color-primary);
}

.input::placeholder,
.textarea::placeholder {
  color: var(--color-text-primary);
  opacity: 0.8;
}

/* Validation */

.error {
  color: #d93025;
  font-size: 11px;
}

/* Submit button */

.submitButton {
  width: 100%;
  min-height: 48px;
  margin-top: 0;
  padding: 0 16px;

  border: none;
  border-radius: 30px;
  background-color: var(--color-primary);

  color: var(--color-white);
  font-size: 16px;
  line-height: 1.25;
  letter-spacing: -0.01em;
  font-weight: 500;

  transition: background-color var(--transition);
}

.submitButton:hover:not(:disabled) {
  background-color: var(--color-primary-hover);
}

.submitButton:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}


# ==========================================
# FILE: src/features/appointments/schemas/appointmentSchema.ts
# ==========================================

import * as yup from 'yup';

export const appointmentSchema = yup.object({
  address: yup.string().trim().required('Address is required'),

  phone: yup.string().trim().required('Phone number is required'),

  childAge: yup.string().trim().required("Child's age is required"),

  time: yup.string().required('Time is required'),

  email: yup
    .string()
    .trim()
    .email('Enter a valid email address')
    .required('Email is required'),

  parentName: yup.string().trim().required("Parent's name is required"),

  comment: yup.string().trim().required('Comment is required'),
});


# ==========================================
# FILE: src/types/appointment.types.ts
# ==========================================

export interface AppointmentFormData {
  address: string;
  phone: string;
  childAge: string;
  time: string;
  email: string;
  parentName: string;
  comment: string;
}

export interface Appointment extends AppointmentFormData {
  id: string;
  nannyId: string;
  nannyName: string;
  uid: string;
  createdAt: number;
}


# ==========================================
# FILE: src/components/Modal/Modal.tsx
# ==========================================

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

import styles from './Modal.module.css';

type ModalSize = 'login' | 'register' | 'appointment';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  size: ModalSize;
}

function Modal({ isOpen, onClose, children, title, size }: ModalProps) {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousActiveElement = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;

      if (previousActiveElement instanceof HTMLElement) {
        previousActiveElement.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return createPortal(
    <div className={styles.backdrop} onMouseDown={handleBackdropClick}>
      <div
        className={`${styles.modal} ${styles[size]}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={!title ? 'Modal window' : undefined}
      >
        <button
          ref={closeButtonRef}
          className={styles.closeButton}
          type="button"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={22} />
        </button>

        {title && (
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
        )}

        <div className={styles.content}>{children}</div>
      </div>
    </div>,
    document.body,
  );
}

export default Modal;


# ==========================================
# FILE: src/components/Modal/Modal.module.css
# ==========================================

.backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 20px;

  background-color: rgb(0 0 0 / 50%);
  backdrop-filter: blur(3px);
}

.modal {
  position: relative;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  box-sizing: border-box;

  width: 100%;
  overflow-y: auto;

  background-color: #fff;
  border-radius: 20px;

  box-shadow: 0 10px 40px rgb(0 0 0 / 15%);
}

.modal::-webkit-scrollbar {
  display: none; /* Chrome, Edge, Safari */
}

/* LOGIN — 566 × 490 */

.login {
  width: 566px;
  height: 490px;
  max-height: calc(100vh - 40px);

  padding: 40px 48px 32px;
}

/* REGISTRATION — 566 × 580 */

.register {
  width: 566px;
  height: 580px;
  max-height: calc(100vh - 40px);

  padding: 40px 48px 32px;
}

.appointment {
  width: 599px;
  max-width: calc(100vw - 40px);
  height: auto;
  max-height: none;
  padding: 64px;
  box-sizing: border-box;
  overflow: visible;

  zoom: min(1, calc((100dvh - 40px) / 908px), calc((100vw - 40px) / 599px));
}
/* CLOSE BUTTON */

.closeButton {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 5;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 4px;

  color: #121417;
  background: transparent;
  border: none;

  cursor: pointer;

  transition: color 200ms ease;
}

.closeButton svg {
  width: 32px;
  height: 32px;
  stroke-width: 1.5;
}

.closeButton:hover {
  color: var(--color-primary-hover);
}

/* MODAL TITLE */

.title {
  margin: 0 0 20px;

  color: var(--color-text-primary);
  font-size: 28px;
  font-weight: 600;
  line-height: 1.2;
}

/* APPOINTMENT TITLE */

.appointment .title {
  max-width: 472px;
  margin: 12px 0 20px;

  font-size: 40px;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.content {
  width: 100%;
  min-width: 0;
}

.appointment .content {
  width: 100%;
  max-width: 472px;
  min-width: 0;
  margin: 0 auto;
}


# ==========================================
# FILE: src/components/TimePicker/TimePicker.tsx
# ==========================================

import { useEffect, useRef, useState } from 'react';
import { Clock } from 'lucide-react';

import styles from './TimePicker.module.css';

interface TimePickerProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const TIMES = Array.from({ length: 48 }, (_, index) => {
  const hours = String(Math.floor(index / 2)).padStart(2, '0');
  const minutes = index % 2 === 0 ? '00' : '30';

  return `${hours}:${minutes}`;
});

function TimePicker({ value, onChange, error }: TimePickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const pickerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const selectedTime = value || '09:30';

  const selectedIndex = TIMES.indexOf(selectedTime);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!isOpen || !listRef.current) return;

    const list = listRef.current;
    const activeOption = list.querySelector<HTMLButtonElement>(
      `[data-time="${selectedTime}"]`,
    );

    if (!activeOption) return;

    list.scrollTop = activeOption.offsetTop - list.offsetTop - 24;
  }, [isOpen, selectedTime]);

  const selectTimeByIndex = (index: number) => {
    const normalizedIndex = Math.max(0, Math.min(index, TIMES.length - 1));

    onChange(TIMES[normalizedIndex]);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      selectTimeByIndex(selectedIndex + 1);
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      selectTimeByIndex(selectedIndex - 1);
    }

    if (event.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault();

    if (event.deltaY > 0) {
      selectTimeByIndex(selectedIndex + 1);
    } else if (event.deltaY < 0) {
      selectTimeByIndex(selectedIndex - 1);
    }
  };

  return (
    <div className={styles.wrapper} ref={pickerRef}>
      <button
        type="button"
        className={`${styles.trigger} ${error ? styles.invalid : ''}`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        aria-label="Select meeting time"
      >
        <span>{value || 'Meeting time'}</span>
        <Clock size={16} />
      </button>

      {isOpen && (
        <div className={styles.picker}>
          <h3>Meeting time</h3>

          <div
            ref={listRef}
            className={styles.timeList}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onWheel={handleWheel}
            role="listbox"
            aria-label="Available meeting times"
          >
            {TIMES.map((time) => (
              <button
                key={time}
                type="button"
                data-time={time}
                className={
                  selectedTime === time ? styles.selected : styles.option
                }
                onClick={() => onChange(time)}
                aria-selected={selectedTime === time}
                role="option"
              >
                <span>{time.split(':')[0]}</span>
                <span className={styles.separator}>:</span>
                <span>{time.split(':')[1]}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}

export default TimePicker;


# ==========================================
# FILE: src/components/TimePicker/TimePicker.module.css
# ==========================================

.wrapper {
  position: relative;
  width: 100%;
  min-width: 0;
}

/* Trigger */

.trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;

  width: 100%;
  height: 44px;
  padding: 12px;

  border: 1px solid rgba(17, 16, 28, 0.1);
  border-radius: 10px;
  background-color: var(--color-white);

  color: var(--color-text-secondary);
  font-family: var(--font-family);
  font-size: 14px;
  text-align: left;

  transition: border-color var(--transition);
}

.trigger span {
  color: var(--color-text-primary);
}

.trigger:hover {
  border-color: var(--color-primary);
}

.trigger:focus-visible,
.timeList:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.invalid {
  border-color: #d93025;
}

/* Time picker */

.picker {
  position: absolute;
  z-index: 20;
  top: calc(100% + 8px);
  right: 0;

  display: flex;
  flex-direction: column;
  align-items: center;

  width: 151px;
  height: 180px;
  padding: 16px;

  overflow: hidden;

  border-radius: 12px;
  background-color: var(--color-white);

  box-shadow: 0 8px 30px rgb(0 0 0 / 12%);
}

/* Title */

.picker h3 {
  flex-shrink: 0;

  margin: 0 0 16px;

  color: var(--color-text-primary);
  font-size: 16px;
  font-weight: 500;
  line-height: 1.5;
  text-align: center;
}

/* Time list */

.timeList {
  display: flex;
  flex-direction: column;
  align-items: center;

  width: 100%;
  height: 96px;
  min-height: 96px;
  flex-shrink: 0;

  overflow: hidden;

  scrollbar-width: none;
  overscroll-behavior: contain;
}

.timeList::-webkit-scrollbar {
  display: none;
}

/* Time options */

.option,
.selected {
  display: grid;
  grid-template-columns: 1fr 16px 1fr;
  align-items: center;

  flex-shrink: 0;
  width: 87px;
  height: 24px;
  min-height: 24px;
  padding: 0;

  border: none;
  background: transparent;

  font-family: var(--font-family);
  font-size: 15px;

  scroll-snap-align: center;
  cursor: pointer;
}

.option {
  color: #b7b7b7;
  font-weight: 400;
}

.selected {
  color: var(--color-text-primary);
  font-weight: 600;
}

.option span:first-child,
.selected span:first-child {
  text-align: right;
}

.option span:last-child,
.selected span:last-child {
  text-align: left;
}

.separator {
  text-align: center;
}

/* Error */

.error {
  display: block;
  margin-top: 4px;

  color: #d93025;
  font-size: 11px;
}


# ==========================================
# FILE: src/hooks/useModal.ts
# ==========================================

import { useState, useCallback } from 'react';

interface UseModalReturn {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  toggleModal: () => void;
}

export const useModal = (): UseModalReturn => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggleModal = useCallback(() => {
    setIsOpen((previous) => !previous);
  }, []);

  return {
    isOpen,
    openModal,
    closeModal,
    toggleModal,
  };
};
