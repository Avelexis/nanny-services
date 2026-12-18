import { useEffect, useId, useRef, useState } from 'react';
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

const DEFAULT_ACTIVE_INDEX = TIMES.indexOf('09:30');

function TimePicker({ value, onChange, error }: TimePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() => {
    const index = TIMES.indexOf(value);
    return index >= 0 ? index : DEFAULT_ACTIVE_INDEX;
  });

  const pickerId = useId();
  const pickerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const selectedIndex = TIMES.indexOf(value);
  const listId = `${pickerId}-options`;
  const labelId = `${pickerId}-label`;
  const errorId = `${pickerId}-error`;

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const list = listRef.current;
    const activeOption = optionRefs.current[activeIndex];

    list?.focus();

    if (list && activeOption) {
      list.scrollTop = activeOption.offsetTop - list.offsetTop - 24;
    }
  }, [isOpen, activeIndex]);

  const getInitialActiveIndex = () =>
    selectedIndex >= 0 ? selectedIndex : DEFAULT_ACTIVE_INDEX;

  const openPicker = () => {
    setActiveIndex(getInitialActiveIndex());
    setIsOpen(true);
  };

  const selectTimeByIndex = (index: number) => {
    const normalizedIndex = Math.max(0, Math.min(index, TIMES.length - 1));

    setActiveIndex(normalizedIndex);
    onChange(TIMES[normalizedIndex]);
  };

  const selectActiveTime = () => {
    const selectedTime = TIMES[activeIndex];

    if (!selectedTime) return;

    onChange(selectedTime);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();

      if (!isOpen) {
        openPicker();
      } else {
        const index = selectedIndex >= 0 ? selectedIndex : activeIndex;
        selectTimeByIndex(index + (event.key === 'ArrowDown' ? 1 : -1));
      }
    }
  };

  const handleListKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((index) => Math.min(index + 1, TIMES.length - 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((index) => Math.max(index - 1, 0));
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(TIMES.length - 1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        selectActiveTime();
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

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    const index = selectedIndex >= 0 ? selectedIndex : activeIndex;

    if (event.deltaY > 0) {
      selectTimeByIndex(index + 1);
    } else if (event.deltaY < 0) {
      selectTimeByIndex(index - 1);
    }
  };

  return (
    <div className={styles.wrapper} ref={pickerRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`${styles.trigger} ${error ? styles.invalid : ''}`}
        onClick={() => (isOpen ? setIsOpen(false) : openPicker())}
        onKeyDown={handleTriggerKeyDown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-label="Meeting time"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      >
        <span>{value || 'Meeting time'}</span>
        <Clock size={16} aria-hidden="true" />
      </button>

      {isOpen && (
        <div className={styles.picker}>
          <h3 id={labelId}>Meeting time</h3>

          <div
            ref={listRef}
            id={listId}
            className={styles.timeList}
            tabIndex={0}
            onKeyDown={handleListKeyDown}
            onWheel={handleWheel}
            role="listbox"
            aria-labelledby={labelId}
            aria-activedescendant={`${pickerId}-option-${activeIndex}`}
          >
            {TIMES.map((time, index) => {
              const isSelected = selectedIndex === index;

              return (
                <div
                  key={time}
                  ref={(element) => {
                    optionRefs.current[index] = element;
                  }}
                  id={`${pickerId}-option-${index}`}
                  data-time={time}
                  className={isSelected ? styles.selected : styles.option}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveIndex(index);
                    onChange(time);
                    setIsOpen(false);
                    triggerRef.current?.focus();
                  }}
                >
                  <span>{time.split(':')[0]}</span>
                  <span className={styles.separator}>:</span>
                  <span>{time.split(':')[1]}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {error && (
        <span id={errorId} className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export default TimePicker;
