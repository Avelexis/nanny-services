import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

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
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      sortOptions.findIndex((option) => option.value === value),
    ),
  );

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectedOption = sortOptions.find((option) => option.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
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
    if (isOpen) {
      optionRefs.current[activeIndex]?.focus();
    }
  }, [isOpen, activeIndex]);

  const openDropdown = () => {
    const selectedIndex = sortOptions.findIndex(
      (option) => option.value === value,
    );

    setActiveIndex(Math.max(0, selectedIndex));
    setIsOpen(true);
  };

  const handleSelect = (option: (typeof sortOptions)[number]) => {
    onChange(option.value);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      openDropdown();
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();

      if (!isOpen) {
        openDropdown();
      }
    }
  };

  const handleOptionKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((index + 1) % sortOptions.length);
        break;

      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((index - 1 + sortOptions.length) % sortOptions.length);
        break;

      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;

      case 'End':
        event.preventDefault();
        setActiveIndex(sortOptions.length - 1);
        break;

      case 'Enter':
      case ' ':
        event.preventDefault();
        handleSelect(sortOptions[index]);
        break;

      case 'Escape':
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        break;

      case 'Tab':
        setIsOpen(false);
        break;

      default:
        break;
    }
  };

  return (
    <div className={styles.filters} ref={dropdownRef}>
      <label className={styles.label} htmlFor="nanny-sort-trigger">
        Filters
      </label>

      <div className={styles.dropdown}>
        <button
          id="nanny-sort-trigger"
          ref={triggerRef}
          type="button"
          className={`${styles.trigger} ${isOpen ? styles.triggerOpen : ''}`}
          onClick={() => {
            if (isOpen) {
              setIsOpen(false);
            } else {
              openDropdown();
            }
          }}
          onKeyDown={handleTriggerKeyDown}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls="nanny-sort-options"
        >
          <span>{selectedOption?.label ?? 'Choose an option'}</span>

          <ChevronDown
            size={20}
            className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <ul
            id="nanny-sort-options"
            className={styles.options}
            role="listbox"
            aria-label="Sort nannies"
          >
            {sortOptions.map((option, index) => {
              const isSelected = option.value === value;
              const isActive = index === activeIndex;

              return (
                <li key={option.value} className={styles.optionItem}>
                  <button
                    ref={(element) => {
                      optionRefs.current[index] = element;
                    }}
                    type="button"
                    className={[
                      styles.option,
                      isSelected ? styles.selected : '',
                      isActive ? styles.active : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(option)}
                    onMouseEnter={() => setActiveIndex(index)}
                    onKeyDown={(event) => handleOptionKeyDown(event, index)}
                  >
                    {option.label}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default NannyFilters;
