import { memo } from 'react';
import styles from './VideoCard.module.css';
import { formatTime } from '../../utils/formatTime.js';

export const VideoCard = memo(({ 
  video, 
  isActive, 
  onClick 
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick(video);
    }
  };
  
  return (
    <div 
      className={styles.videoCard}
      onClick={handleClick}
      role="button"
      tabIndex={0}
    >
      <div className={styles.thumbnailContainer}>
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className={styles.thumbnail}
          loading="lazy"
        />
        <div className={styles.duration}>{formatTime(video.duration)}</div>
        {isActive && (
          <div className={styles.nowPlaying}>Now Playing</div>
        )}
      </div>
      
      <div className={styles.videoInfo}>
        <h3 className={styles.title}>{video.title}</h3>
        <div className={styles.metadata}>
          <div className={styles.views}>{video.views} views</div>
          <div className={styles.uploadTime}>{video.uploadedAt}</div>
        </div>
      </div>
    </div>
  );
});

VideoCard.displayName = 'VideoCard';

export default VideoCard;
