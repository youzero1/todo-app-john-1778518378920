import styles from './TodoFooter.module.css';
import type { FilterType } from '@/types';
import clsx from 'clsx';

type TodoFooterProps = {
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
};

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function TodoFooter({
  filter,
  setFilter,
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFooterProps) {
  return (
    <footer className={styles.footer}>
      <span className={styles.count}>
        {activeCount} {activeCount === 1 ? 'task' : 'tasks'} left
      </span>

      <div className={styles.filters}>
        {FILTERS.map(f => (
          <button
            key={f.value}
            className={clsx(styles.filterBtn, filter === f.value && styles.filterActive)}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <button
        className={clsx(styles.clearBtn, completedCount === 0 && styles.clearBtnHidden)}
        onClick={onClearCompleted}
        disabled={completedCount === 0}
      >
        Clear done ({completedCount})
      </button>
    </footer>
  );
}
