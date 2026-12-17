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
