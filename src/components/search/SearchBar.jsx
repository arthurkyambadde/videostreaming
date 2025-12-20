import { memo } from 'react';
import { BsSearch } from 'react-icons/bs';
import { MdClose } from 'react-icons/md';
import styles from './SearchBar.module.css';

const SearchBar = memo(({ value, onChange, placeholder }) => {
  const handleClear = () => {
    onChange('');
  };

  return (
    <div className={styles.searchBar}>
      <BsSearch className={styles.searchIcon} />
      <input
        type="text"
        className={styles.searchInput}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search videos"
      />
      {value && (
        <button 
          className={styles.clearButton}
          onClick={handleClear}
          aria-label="Clear search"
        >
          <MdClose size={20} />
        </button>
      )}
    </div>
  );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;
