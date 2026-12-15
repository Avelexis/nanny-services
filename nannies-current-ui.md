import type { Nanny } from '../../../../types/nanny.types';

import styles from './NannyCard.module.css';

interface NannyCardProps {
  nanny: Nanny;
}

function NannyCard({ nanny }: NannyCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.avatarWrapper}>
        <img
          src={nanny.avatar_url}
          alt={nanny.name}
          className={styles.avatar}
        />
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

            <button type="button" className={styles.favoriteButton}>
              <svg>
                <use href="/src/assets/nannies-icons.svg#icon-heart-outline" />
              </svg>
            </button>
          </div>
        </div>

        <div className={styles.details}>
          <p>
            <span>Age</span>
            {new Date().getFullYear() - new Date(nanny.birthday).getFullYear()}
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

        <button type="button" className={styles.LoadMoreButton}>
          Load more
        </button>
      </div>
    </article>
  );
}

export default NannyCard;
.card {
  display: flex;
  align-items: flex-start;
  gap: 24px;

  width: 100%;
  padding: 24px;

  border-radius: 24px;
  background-color: var(--color-white);
}

.avatarWrapper {
  flex-shrink: 0;
  width: 96px;
  height: 96px;
  padding: 10px;

  border: 1px solid rgba(16, 57, 49, 0.1);
  border-radius: 30px;
}

.avatar {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 20px;
}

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
  color: var(--color-text-secondary);
  font-size: 16px;
  line-height: 1.5;
}

.name {
  margin: 0;
  color: var(--color-text-primary);
  font-size: 24px;
  font-weight: 500;
  line-height: 1.2;
}

.meta {
  display: flex;
  align-items: center;
  gap: 16px;
  color: var(--color-text-primary);
  font-size: 14px;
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
  color: #38a178;
  font-weight: 500;
}

.favoriteButton {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 24px;
  height: 24px;
  padding: 0;

  border: none;
  background: transparent;
  color: var(--color-primary);
}

.favoriteButton svg {
  width: 24px;
  height: 24px;
}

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

  margin: 0;
  padding: 8px 12px;

  border-radius: 24px;
  background-color: #f3f3f3;

  color: var(--color-text-primary);
  font-size: 14px;
  line-height: 1.3;
}

.details span {
  color: var(--color-text-secondary);
}

.about {
  margin-bottom: 14px;
  color: var(--color-text-secondary);
  font-size: 16px;
  line-height: 1.5;
}

.readMoreButton {
  padding: 0;

  border: none;
  background: transparent;

  color: var(--color-text-primary);
  font-size: 16px;
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;

  transition: color var(--transition);
}

.readMoreButton:hover {
  color: var(--color-primary-hover);
}
import { useEffect, useState } from 'react';

import NannyCard from '../../features/nannies/components/NannyCard/NannyCard';
import NannyFilters from '../../features/nannies/components/NannyFilter/NannyFilters';

import { useNanniesStore } from '../../features/nannies/store/nanniesStore';
import {
  sortNannies,
  type NannySortOption,
} from '../../features/nannies/utils/sortNannies';

import styles from './Nannies.module.css';

function Nannies() {
  const [sortOption, setSortOption] = useState<NannySortOption>('show-all');

  const [limit, setLimit] = useState(3);

  const nannies = useNanniesStore((state) => state.nannies);
  const isLoading = useNanniesStore((state) => state.isLoading);
  const error = useNanniesStore((state) => state.error);
  const fetchNannies = useNanniesStore((state) => state.fetchNannies);

  useEffect(() => {
    void fetchNannies(limit);
  }, [fetchNannies, limit]);

  const filteredNannies = sortNannies(nannies, sortOption);

  const hasMore = nannies.length === limit;

  const handleLoadMore = () => {
    setLimit((previousLimit) => previousLimit + 3);
  };

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.filtersWrapper}>
          <NannyFilters value={sortOption} onChange={setSortOption} />
        </div>

        {isLoading && nannies.length === 0 && (
          <p className={styles.message}>Loading nannies...</p>
        )}

        {error && <p className={styles.error}>{error}</p>}

        {!isLoading && !error && filteredNannies.length === 0 && (
          <p className={styles.message}>No nannies found.</p>
        )}

        <ul className={styles.list}>
          {filteredNannies.map((nanny) => (
            <li key={nanny.id}>
              <NannyCard nanny={nanny} />
            </li>
          ))}
        </ul>

        {hasMore && !isLoading && !error && (
          <button
            type="button"
            className={styles.loadMoreButton}
            onClick={handleLoadMore}
          >
            Load more
          </button>
        )}
      </div>
    </main>
  );
}

export default Nannies;
.page {
  min-height: 100vh;
  padding: 64px 0 100px;
  background-color: var(--color-background);
}

.container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 32px;
}

.filtersWrapper {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 32px;
}

.list {
  display: flex;
  flex-direction: column;
  gap: 32px;

  margin: 0;
  padding: 0;

  list-style: none;
}

.list li {
  width: 100%;
}

.message {
  margin: 32px 0;
  color: var(--color-text-secondary);
  font-size: 16px;
  text-align: center;
}

.error {
  margin: 32px 0;
  color: #d93025;
  font-size: 16px;
  text-align: center;
}

.loadMoreButton {
  display: block;

  min-width: 160px;
  min-height: 52px;
  margin: 48px auto 0;
  padding: 14px 32px;

  border: none;
  border-radius: 30px;

  background-color: var(--color-primary);
  color: var(--color-white);

  font-family: var(--font-family);
  font-size: 16px;
  font-weight: 500;

  transition: background-color var(--transition);
}

.loadMoreButton:hover {
  background-color: var(--color-primary-hover);
}

.loadMoreButton:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
