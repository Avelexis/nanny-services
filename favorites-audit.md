]633;E;{   echo "# FAVORITES FEATURE AUDIT"\x3b   for file in     src/features/favorites/services/favoritesService.ts     src/features/favorites/store/favoritesStore.ts     src/features/nannies/components/NannyCard/NannyCard.tsx     src/pages/Favorites/Favorites.tsx\x3b   do     echo ""\x3b     echo "=================================================="\x3b     echo "FILE: $file"\x3b     echo "=================================================="\x3b     cat "$file"\x3b   done\x3b } > favorites-audit.md;f37d8ee5-c135-4350-bf9f-7a31171a51a5]633;C# FAVORITES FEATURE AUDIT

==================================================
FILE: src/features/favorites/services/favoritesService.ts
==================================================

==================================================
FILE: src/features/favorites/store/favoritesStore.ts
==================================================

==================================================
FILE: src/features/nannies/components/NannyCard/NannyCard.tsx
==================================================
import { useState } from 'react';

import type { Nanny } from '../../../../types/nanny.types';
import type { AppointmentFormData } from '../../../../types/appointment.types';

import { useModal } from '../../../../hooks/useModal';
import { useAuth } from '../../../../hooks/useAuth';

import Modal from '../../../../components/Modal/Modal';
import AppointmentForm from '../../../appointments/components/AppointmentForm/AppointmentForm';

import { createAppointment } from '../../../appointments/services/appointmentsService';

import styles from './NannyCard.module.css';

interface NannyCardProps {
  nanny: Nanny;
}

function NannyCard({ nanny }: NannyCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const appointmentModal = useModal();
  const { user, isAuthenticated } = useAuth();

  const handleToggleDetails = () => {
    setIsExpanded((prevState) => !prevState);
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
                className={styles.favoriteButton}
                aria-label="Add to favorites"
              >
                <svg>
                  <use href="/src/assets/nannies-icons.svg#icon-heart-outline" />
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

==================================================
FILE: src/pages/Favorites/Favorites.tsx
==================================================
function Favorites() {
  return <h1>Favorites</h1>;
}

export default Favorites;
