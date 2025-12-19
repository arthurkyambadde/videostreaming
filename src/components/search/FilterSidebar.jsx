import { memo } from 'react';
import styles from './FilterSidebar.module.css';

const CATEGORIES = [
  'All',
  'Technology',
  'Education',
  'Entertainment',
  'Music',
  'Sports',
  'Food',
  'Fitness',
  'Lifestyle',
  'Documentary',
  'Automotive',
  'Art',
  'Photography',
];

const DURATIONS = [
  { label: 'All durations', value: 'all' },
  { label: 'Under 4 minutes', value: 'short' },
  { label: '4-20 minutes', value: 'medium' },
  { label: 'Over 20 minutes', value: 'long' },
];

export const FilterSidebar = memo(({ 
  selectedCategories = [],
  selectedDuration = 'all',
  onCategoryChange,
  onDurationChange,
  onClear 
}) => {
  const handleCategoryToggle = (category) => {
    if (onCategoryChange) {
      const newCategories = selectedCategories.includes(category)
        ? selectedCategories.filter(c => c !== category)
        : [...selectedCategories, category];
      onCategoryChange(newCategories);
    }
  };

  const handleDurationChange = (duration) => {
    if (onDurationChange) {
      onDurationChange(duration);
    }
  };

  return (
    <div className={styles.filterSidebar}>
      <h3 className={styles.filterTitle}>Filters</h3>
      
      <div className={styles.filterSection}>
        <label className={styles.filterLabel}>Category</label>
        {CATEGORIES.map((category) => (
          <div 
            key={category}
            className={styles.filterOption}
            onClick={() => handleCategoryToggle(category)}
          >
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={selectedCategories.includes(category)}
              onChange={() => {}}
            />
            <span className={styles.optionLabel}>{category}</span>
          </div>
        ))}
      </div>

      <div className={styles.filterSection}>
        <label className={styles.filterLabel}>Duration</label>
        {DURATIONS.map((duration) => (
          <div 
            key={duration.value}
            className={styles.filterOption}
            onClick={() => handleDurationChange(duration.value)}
          >
            <input
              type="radio"
              className={styles.checkbox}
              checked={selectedDuration === duration.value}
              onChange={() => {}}
            />
            <span className={styles.optionLabel}>{duration.label}</span>
          </div>
        ))}
      </div>

      {(selectedCategories.length > 0 || selectedDuration !== 'all') && (
        <button className={styles.clearButton} onClick={onClear}>
          Clear all filters
        </button>
      )}
    </div>
  );
});

FilterSidebar.displayName = 'FilterSidebar';

export default FilterSidebar;
