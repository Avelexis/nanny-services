import { useEffect, useMemo, useState } from 'react';

import { useFavoritesStore } from '../../features/favorites/store/favoritesStore';
import { getAllNannies } from '../../features/nannies/services/nanniesService';

import type { Nanny } from '../../types/nanny.types';

import NannyCard from '../../features/nannies/components/NannyCard/NannyCard';
import NannyFilters from '../../features/nannies/components/NannyFilter/NannyFilters';

import {
  sortNannies,
  type NannySortOption,
} from '../../features/nannies/utils/sortNannies';

import styles from './Favorites.module.css';

function Favorites() {
  const [nannies, setNannies] = useState<Nanny[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [sortOption, setSortOption] = useState<NannySortOption>('show-all');

  const favoriteIds = useFavoritesStore((state) => state.favoriteIds);
  const isFavoritesLoading = useFavoritesStore((state) => state.isLoading);

  useEffect(() => {
    let isMounted = true;

    const fetchAllNannies = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getAllNannies();

        if (isMounted) {
          setNannies(data);
        }
      } catch (error) {
        console.error('Failed to fetch nannies:', error);

        if (isMounted) {
          setError('Failed to load favorites. Please try again.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchAllNannies();

    return () => {
      isMounted = false;
    };
  }, []);

  const favoriteNannies = useMemo(
    () => nannies.filter((nanny) => favoriteIds.includes(nanny.id)),
    [nannies, favoriteIds],
  );

  const filteredNannies = useMemo(
    () => sortNannies(favoriteNannies, sortOption),
    [favoriteNannies, sortOption],
  );

  if (isLoading || isFavoritesLoading) {
    return (
      <main className={styles.page}>
        <div className={styles.container}>
          <p className={styles.message}>Loading favorites...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className={styles.page}>
        <div className={styles.container}>
          <p className={styles.error}>{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.filtersWrapper}>
          <NannyFilters value={sortOption} onChange={setSortOption} />
        </div>

        {favoriteNannies.length === 0 ? (
          <p className={styles.message}>
            You haven't added any nannies to your favorites yet.
          </p>
        ) : filteredNannies.length === 0 ? (
          <p className={styles.message}>
            No nannies found for the selected filter.
          </p>
        ) : (
          <ul className={styles.list}>
            {filteredNannies.map((nanny) => (
              <li key={nanny.id}>
                <NannyCard nanny={nanny} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

export default Favorites;
