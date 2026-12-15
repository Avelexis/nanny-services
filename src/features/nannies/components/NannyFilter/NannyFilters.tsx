import type { NannySortOption } from '../../utils/sortNannies';

import styles from './NannyFilters.module.css';

interface NannyFiltersProps {
  value: NannySortOption;
  onChange: (value: NannySortOption) => void;
}

const sortOptions: { value: NannySortOption; label: string }[] = [
  { value: 'a-to-z', label: 'A to Z' },
  { value: 'z-to-a', label: 'Z to A' },
  { value: 'less-than-10', label: 'Less than 10$' },
  { value: 'greater-than-10', label: 'Greater than 10$' },
  { value: 'popular', label: 'Popular' },
  { value: 'not-popular', label: 'Not popular' },
  { value: 'show-all', label: 'Show all' },
];

function NannyFilters({ value, onChange }: NannyFiltersProps) {
  return (
    <div className={styles.filters}>
      <label htmlFor="nanny-sort" className={styles.label}>
        Filters
      </label>

      <select
        id="nanny-sort"
        className={styles.select}
        value={value}
        onChange={(event) => onChange(event.target.value as NannySortOption)}
      >
        <option value="" disabled>
          Choose an option
        </option>

        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default NannyFilters;
