import { memo } from 'react';
import styles from './SearchBar.module.css';

export const SearchBar = memo(({ value, onChange, placeholder = 'Search videos...' }) => {
  const handleChange = (e) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  return (
    <div className={styles.searchBar}>
      <input
        type="text"
        className={styles.searchInput}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
      />
    </div>
  );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;
