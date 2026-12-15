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
