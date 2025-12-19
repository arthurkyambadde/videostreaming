import { useEffect, useRef } from 'react';
import styles from './PlaylistSection.module.css';
import PlaylistItem from './PlaylistItem.jsx';
import UI_STRINGS from '../../constants/uiStrings.js';

export const PlaylistSection = ({ 
  videos, 
  currentVideoId, 
  onVideoSelect 
}) => {
  const activeItemRef = useRef(null);
  
  // Auto-scroll to active item
  useEffect(() => {
    if (activeItemRef.current) {
      activeItemRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [currentVideoId]);
  
  if (!videos || videos.length === 0) {
    return (
      <div className={styles.playlistSection}>
        <div className={styles.header}>
          <h2 className={styles.headerTitle}>
            {UI_STRINGS.PLAYLIST_TITLE}
          </h2>
        </div>
        <div className={styles.emptyState}>
          <svg 
            className={styles.emptyIcon}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" 
            />
          </svg>
          <div className={styles.emptyText}>{UI_STRINGS.PLAYLIST_EMPTY}</div>
        </div>
      </div>
    );
  }
  
  return (
    <div className={styles.playlistSection}>
      <div className={styles.header}>
        <h2 className={styles.headerTitle}>
          {UI_STRINGS.PLAYLIST_TITLE}{' '}
          <span className={styles.count}>
            {UI_STRINGS.PLAYLIST_COUNT(videos.length)}
          </span>
        </h2>
      </div>
      
      <div className={styles.playlistContent}>
        <div className={styles.playlistItems}>
          {videos.map((video) => {
            const isActive = video.id === currentVideoId;
            return (
              <div 
                key={video.id}
                ref={isActive ? activeItemRef : null}
              >
                <PlaylistItem
                  video={video}
                  isActive={isActive}
                  onClick={onVideoSelect}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PlaylistSection;
