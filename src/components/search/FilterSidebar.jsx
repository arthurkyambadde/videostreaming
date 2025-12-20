import { memo, useMemo } from 'react';
import styles from './FilterSidebar.module.css';
import { MOCK_VIDEOS } from '../../mocks/videoData.js';

const FilterSidebar = memo(({ selectedCategories, onCategoryChange }) => {
  // Extract unique categories from videos
  const categories = useMemo(() => {
    const uniqueCategories = new Set();
    MOCK_VIDEOS.forEach(video => {
      if (video.category) {
        uniqueCategories.add(video.category);
      }
    });
    return ['All Categories', ...Array.from(uniqueCategories).sort()];
  }, []);

  const handleCategoryClick = (category) => {
    if (category === 'All Categories') {
      onCategoryChange([]);
    } else {
      // Toggle category selection
      if (selectedCategories.includes(category)) {
        onCategoryChange(selectedCategories.filter(c => c !== category));
      } else {
        onCategoryChange([...selectedCategories, category]);
      }
    }
  };

  const isActive = (category) => {
    if (category === 'All Categories') {
      return selectedCategories.length === 0;
    }
    return selectedCategories.includes(category);
  };

  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.title}>Categories</h2>
      <nav className={styles.categoryList}>
        {categories.map((category) => (
          <button
            key={category}
            className={`${styles.categoryItem} ${isActive(category) ? styles.active : ''}`}
            onClick={() => handleCategoryClick(category)}
            aria-pressed={isActive(category)}
          >
            {category}
          </button>
        ))}
      </nav>
    </aside>
  );
});

FilterSidebar.displayName = 'FilterSidebar';

export default FilterSidebar;
