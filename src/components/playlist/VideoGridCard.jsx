import { memo } from 'react';
import styles from './VideoGridCard.module.css';

const VideoGridCard = memo(({ video, onClick, featured = false }) => {
  const handleClick = () => {
    onClick?.(video);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div 
      className={styles.card}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Play ${video.title}`}
    >
      <div className={styles.thumbnailContainer}>
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className={styles.thumbnail}
          loading="lazy"
        />
        {featured && (
          <span className={`${styles.badge} badge badge-featured`}>
            Featured
          </span>
        )}
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.title}>{video.title}</h3>
        <p className={styles.description}>{video.description}</p>
        
        <div className={styles.metadata}>
          <span className={styles.views}>{video.views} views</span>
          <span className={styles.dot}>•</span>
          <span className={styles.uploadTime}>{video.uploadedAt}</span>
        </div>
      </div>
    </div>
  );
});

VideoGridCard.displayName = 'VideoGridCard';

export default VideoGridCard;
