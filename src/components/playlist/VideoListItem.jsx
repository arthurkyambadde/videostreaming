import { memo } from 'react';
import styles from './VideoListItem.module.css';
import { formatTime } from '../../utils/formatTime.js';

export const VideoListItem = memo(({ 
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
      className={`${styles.videoListItem} ${isActive ? styles.active : ''}`}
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
      </div>
      
      <div className={styles.videoInfo}>
        <h4 className={styles.title}>{video.title}</h4>
        <div className={styles.metadata}>
          {video.views} views • {video.uploadedAt}
        </div>
        {isActive && (
          <div className={styles.nowPlaying}>Now Playing</div>
        )}
      </div>
    </div>
  );
});

VideoListItem.displayName = 'VideoListItem';

export default VideoListItem;
