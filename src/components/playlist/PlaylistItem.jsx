import { memo } from 'react';
import styles from './PlaylistItem.module.css';
import { formatTime } from '../../utils/formatTime.js';
import UI_STRINGS from '../../constants/uiStrings.js';

export const PlaylistItem = memo(({ 
  video, 
  isActive, 
  onClick 
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick(video);
    }
  };
  
  const handleKeyPress = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleClick();
    }
  };
  
  return (
    <div 
      className={`${styles.playlistItem} ${isActive ? styles.active : ''}`}
      onClick={handleClick}
      onKeyPress={handleKeyPress}
      role="button"
      tabIndex={0}
      aria-label={UI_STRINGS.ARIA_PLAYLIST_ITEM(video.title)}
    >
      <img 
        src={video.thumbnail} 
        alt={video.title}
        className={styles.thumbnail}
        loading="lazy"
      />
      
      <div className={styles.info}>
        <div className={styles.title}>{video.title}</div>
        <div className={styles.duration}>{formatTime(video.duration)}</div>
        {isActive && (
          <div className={styles.nowPlaying}>{UI_STRINGS.NOW_PLAYING}</div>
        )}
      </div>
    </div>
  );
});

PlaylistItem.displayName = 'PlaylistItem';

export default PlaylistItem;
