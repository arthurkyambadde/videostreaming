import { useCallback, useState, useMemo } from 'react';
import styles from './VideoStreamingApp.module.css';
import VideoPlayer from './player/VideoPlayer.jsx';
import VideoListItem from './playlist/VideoListItem.jsx';
import SearchBar from './search/SearchBar.jsx';
import FilterSidebar from './search/FilterSidebar.jsx';
import { usePlaylist } from '../hooks/usePlaylist.js';
import { getDefaultPlaylist, getPlaylistWithVideos } from '../mocks/playlistData.js';
import { PLAYER_CONFIG } from '../constants/playerConfig.js';

export const VideoStreamingApp = () => {
  // Load default playlist
  const defaultPlaylist = getDefaultPlaylist();
  const playlistWithVideos = getPlaylistWithVideos(defaultPlaylist.id);
  
  // Search and filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedDuration, setSelectedDuration] = useState('all');
  
  // Filter videos based on search and filters
  const filteredVideos = useMemo(() => {
    let filtered = playlistWithVideos?.videos || [];
    
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(video => 
        video.title.toLowerCase().includes(query) ||
        video.description?.toLowerCase().includes(query)
      );
    }
    
    // Category filter
    if (selectedCategories.length > 0 && !selectedCategories.includes('All')) {
      filtered = filtered.filter(video => 
        selectedCategories.includes(video.category)
      );
    }
    
    // Duration filter
    if (selectedDuration !== 'all') {
      filtered = filtered.filter(video => {
        const minutes = video.duration / 60;
        if (selectedDuration === 'short') return minutes < 4;
        if (selectedDuration === 'medium') return minutes >= 4 && minutes <= 20;
        if (selectedDuration === 'long') return minutes > 20;
        return true;
      });
    }
    
    return filtered;
  }, [playlistWithVideos?.videos, searchQuery, selectedCategories, selectedDuration]);
  
  // Initialize playlist hook with filtered videos
  const {
    videos,
    currentVideo,
    currentIndex,
    goToVideoId,
    next,
    hasNext,
  } = usePlaylist(filteredVideos);
  
  // Handle video selection
  const handleVideoSelect = useCallback((video) => {
    goToVideoId(video.id);
  }, [goToVideoId]);
  
  // Handle video end - auto-advance if enabled
  const handleVideoEnd = useCallback(() => {
    if (PLAYER_CONFIG.AUTO_ADVANCE && hasNext) {
      next();
    }
  }, [hasNext, next]);
  
  // Handle errors
  const handleError = useCallback((error) => {
    console.error('Video player error:', error);
  }, []);
  
  // Clear all filters
  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedDuration('all');
  }, []);
  
  return (
    <div className={styles.appContainer}>
      <header className={styles.appHeader}>
        <div className={styles.headerLeft}>
          <div className={styles.logo}>SF</div>
          <h1 className={styles.appTitle}>StreamForge Pro</h1>
        </div>
        
        <div className={styles.headerCenter}>
          <SearchBar 
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search videos..."
          />
        </div>
        
        <span className={styles.badge}>Pro</span>
      </header>
      
      <div className={styles.appContent}>
        {/* Left Column - Filters */}
        <div className={styles.filterColumn}>
          <FilterSidebar
            selectedCategories={selectedCategories}
            selectedDuration={selectedDuration}
            onCategoryChange={setSelectedCategories}
            onDurationChange={setSelectedDuration}
            onClear={handleClearFilters}
          />
        </div>
        
        {/* Center Column - Player */}
        <div className={styles.mainColumn}>
          {currentVideo && (
            <>
              <div className={styles.playerSection}>
                <VideoPlayer
                  key={currentVideo.id}
                  video={currentVideo}
                  onVideoEnd={handleVideoEnd}
                  onError={handleError}
                />
              </div>
              
              <div className={styles.videoInfo}>
                <h2 className={styles.videoTitle}>{currentVideo.title}</h2>
                {currentVideo.description && (
                  <p className={styles.videoDescription}>
                    {currentVideo.description}
                  </p>
                )}
              </div>
            </>
          )}
        </div>
        
        {/* Right Column - Video List */}
        <div className={styles.sidebarColumn}>
          <h3 className={styles.sidebarTitle}>
            {searchQuery || selectedCategories.length > 0 || selectedDuration !== 'all' 
              ? `${videos.length} results` 
              : 'All Videos'}
          </h3>
          <div className={styles.videoList}>
            {videos.map((video) => (
              <VideoListItem
                key={video.id}
                video={video}
                isActive={video.id === currentVideo?.id}
                onClick={handleVideoSelect}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoStreamingApp;
