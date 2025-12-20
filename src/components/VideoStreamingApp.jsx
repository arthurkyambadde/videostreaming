import { useCallback, useState, useMemo } from 'react';
import { IoMdNotificationsOutline, IoMdSettings } from 'react-icons/io';
import { BsChatDots, BsSearch } from 'react-icons/bs';
import { MdClose, MdPlayArrow } from 'react-icons/md';
import styles from './VideoStreamingApp.module.css';
import VideoPlayer from './player/VideoPlayer.jsx';
import VideoGridCard from './playlist/VideoGridCard.jsx';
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
  const [showPlayer, setShowPlayer] = useState(false);
  const [itemsToShow, setItemsToShow] = useState(12);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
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
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(video => 
        selectedCategories.includes(video.category)
      );
    }
    
    return filtered;
  }, [playlistWithVideos?.videos, searchQuery, selectedCategories]);
  
  // Initialize playlist hook with filtered videos
  const {
    videos,
    currentVideo,
    currentIndex,
    goToVideoId,
    next,
    hasNext,
  } = usePlaylist(filteredVideos);
  
  // Get videos to display (with pagination)
  const displayedVideos = useMemo(() => {
    return videos.slice(0, itemsToShow);
  }, [videos, itemsToShow]);
  
  // Handle video selection
  const handleVideoSelect = useCallback((video) => {
    goToVideoId(video.id);
    setShowPlayer(true);
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
  
  // Handle load more
  const handleLoadMore = useCallback(() => {
    setItemsToShow(prev => prev + 12);
  }, []);
  
  // Close player
  const handleClosePlayer = useCallback(() => {
    setShowPlayer(false);
  }, []);
  
  // Toggle notifications
  const handleToggleNotifications = useCallback(() => {
    setShowNotifications(prev => !prev);
    setShowSettings(false);
  }, []);
  
  // Toggle settings
  const handleToggleSettings = useCallback(() => {
    setShowSettings(prev => !prev);
    setShowNotifications(false);
  }, []);
  
  // Handle messages (placeholder)
  const handleMessages = useCallback(() => {
    alert('Messages feature coming soon!');
  }, []);
  
  return (
    <div className={styles.appContainer}>
      {/* Header */}
      <header className={styles.appHeader}>
        <div className={styles.headerLeft}>
          <div className={styles.logo}>
            <MdPlayArrow className={styles.logoIcon} />
            <span className={styles.logoText}>VIDEO LITE</span>
          </div>
        </div>
        
        <div className={styles.headerCenter}>
          <SearchBar 
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search for Video / Channel / Keyword"
          />
        </div>
        
        <div className={styles.headerRight}>
          <button 
            className={styles.iconButton} 
            onClick={handleToggleNotifications}
            aria-label="Notifications"
            title="Notifications"
          >
            <IoMdNotificationsOutline size={22} />
          </button>
          <button 
            className={styles.iconButton}
            onClick={handleMessages}
            aria-label="Messages"
            title="Messages"
          >
            <BsChatDots size={20} />
          </button>
          <button 
            className={styles.iconButton}
            onClick={handleToggleSettings}
            aria-label="Settings"
            title="Settings"
          >
            <IoMdSettings size={22} />
          </button>
        </div>
      </header>
      
      {/* Notifications Panel */}
      {showNotifications && (
        <div className={styles.dropdownPanel}>
          <div className={styles.panelHeader}>
            <h3>Notifications</h3>
            <button onClick={handleToggleNotifications} aria-label="Close">
              <MdClose size={20} />
            </button>
          </div>
          <div className={styles.panelContent}>
            <div className={styles.notificationItem}>
              <p className={styles.notificationTitle}>New video uploaded</p>
              <p className={styles.notificationTime}>2 hours ago</p>
            </div>
            <div className={styles.notificationItem}>
              <p className={styles.notificationTitle}>Your playlist was updated</p>
              <p className={styles.notificationTime}>5 hours ago</p>
            </div>
            <div className={styles.notificationItem}>
              <p className={styles.notificationTitle}>New comment on your video</p>
              <p className={styles.notificationTime}>1 day ago</p>
            </div>
          </div>
        </div>
      )}
      
      {/* Settings Panel */}
      {showSettings && (
        <div className={styles.dropdownPanel}>
          <div className={styles.panelHeader}>
            <h3>Settings</h3>
            <button onClick={handleToggleSettings} aria-label="Close">
              <MdClose size={20} />
            </button>
          </div>
          <div className={styles.panelContent}>
            <button className={styles.settingItem}>
              Account Settings
            </button>
            <button className={styles.settingItem}>
              Privacy & Security
            </button>
            <button className={styles.settingItem}>
              Playback Settings
            </button>
            <button className={styles.settingItem}>
              Notifications
            </button>
            <button className={styles.settingItem}>
              Help & Support
            </button>
            <button className={`${styles.settingItem} ${styles.danger}`}>
              Sign Out
            </button>
          </div>
        </div>
      )}
      
      {/* Video Player Modal */}
      {showPlayer && currentVideo && (
        <div className={styles.playerModal} onClick={handleClosePlayer}>
          <div className={styles.playerModalContent} onClick={(e) => e.stopPropagation()}>
            <button 
              className={styles.closeButton}
              onClick={handleClosePlayer}
              aria-label="Close player"
            >
              <MdClose size={24} />
            </button>
            <VideoPlayer
              key={currentVideo.id}
              video={currentVideo}
              onVideoEnd={handleVideoEnd}
              onError={handleError}
            />
            <div className={styles.videoInfo}>
              <h2 className={styles.videoTitle}>{currentVideo.title}</h2>
              <div className={styles.videoMeta}>
                <span>{currentVideo.views} views</span>
                <span>•</span>
                <span>{currentVideo.uploadedAt}</span>
                <span>•</span>
                <span>{currentVideo.category}</span>
              </div>
              {currentVideo.description && (
                <p className={styles.videoDescription}>
                  {currentVideo.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Main Content */}
      <div className={styles.appContent}>
        {/* Sidebar */}
        <aside className={styles.sidebarColumn}>
          <FilterSidebar
            selectedCategories={selectedCategories}
            onCategoryChange={setSelectedCategories}
          />
        </aside>
        
        {/* Main Content Area */}
        <main className={styles.mainColumn}>
          {/* Results Header */}
          <div className={styles.resultsHeader}>
            <h1 className={styles.resultsTitle}>
              {searchQuery || selectedCategories.length > 0 
                ? `${videos.length} results` 
                : 'All Videos'}
            </h1>
            <div className={styles.viewOptions}>
              <span className={styles.viewCount}>
                Showing {displayedVideos.length} of {videos.length}
              </span>
            </div>
          </div>
          
          {/* Video Grid */}
          <div className={styles.videoGrid}>
            {displayedVideos.map((video, index) => (
              <VideoGridCard
                key={video.id}
                video={video}
                onClick={handleVideoSelect}
                featured={index < 3} // First 3 videos are featured
              />
            ))}
          </div>
          
          {/* Load More Button */}
          {itemsToShow < videos.length && (
            <div className={styles.loadMoreContainer}>
              <button 
                className={styles.loadMoreButton}
                onClick={handleLoadMore}
              >
                Load More
              </button>
            </div>
          )}
          
          {/* No Results */}
          {videos.length === 0 && (
            <div className={styles.noResults}>
              <p>No videos found matching your criteria.</p>
              <button 
                className={styles.clearFiltersButton}
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategories([]);
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default VideoStreamingApp;
