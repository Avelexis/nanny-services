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
                <svg aria-hidden="true">
                  <use href="/src/assets/nannies-icons.svg#icon-location" />
                </svg>
                {nanny.location}
              </span>

              <span className={styles.rating}>
                <svg aria-hidden="true">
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
                <svg aria-hidden="true">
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
                              <svg aria-hidden="true">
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
