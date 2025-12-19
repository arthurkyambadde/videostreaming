// UI Strings - All user-facing text in the application
// NO inline strings should appear in components

export const UI_STRINGS = {
  // Player Controls
  PLAY: 'Play',
  PAUSE: 'Pause',
  MUTE: 'Mute',
  UNMUTE: 'Unmute',
  FULLSCREEN: 'Fullscreen',
  EXIT_FULLSCREEN: 'Exit Fullscreen',
  SPEED: 'Speed',
  QUALITY: 'Quality',
  AUTO_QUALITY: 'Auto',
  VOLUME: 'Volume',
  
  // Time Display
  TIME_SEPARATOR: ' / ',
  
  // Loading States
  LOADING: 'Loading...',
  BUFFERING: 'Buffering...',
  INITIALIZING: 'Initializing player...',
  
  // Error Messages
  ERROR_STREAM_LOAD: 'Unable to load video stream',
  ERROR_STREAM_PLAYBACK: 'Playback error occurred',
  ERROR_NETWORK: 'Network connection lost',
  ERROR_UNSUPPORTED: 'Your browser does not support HLS playback',
  ERROR_GENERIC: 'An error occurred',
  
  // Error Actions
  RETRY: 'Retry',
  SKIP_TO_NEXT: 'Skip to Next',
  
  // Playlist
  PLAYLIST_TITLE: 'Playlist',
  PLAYLIST_EMPTY: 'No videos available',
  PLAYLIST_COUNT: (count) => `(${count})`,
  NOW_PLAYING: 'Now Playing',
  
  // Accessibility Labels
  ARIA_PLAY_PAUSE: 'Play or pause video',
  ARIA_SEEK: 'Seek video',
  ARIA_VOLUME: 'Adjust volume',
  ARIA_SPEED: 'Playback speed',
  ARIA_QUALITY: 'Video quality',
  ARIA_FULLSCREEN: 'Toggle fullscreen',
  ARIA_PLAYLIST_ITEM: (title) => `Play ${title}`,
  
  // Playback Speeds
  SPEED_LABELS: {
    0.25: '0.25x',
    0.5: '0.5x',
    0.75: '0.75x',
    1: 'Normal',
    1.25: '1.25x',
    1.5: '1.5x',
    1.75: '1.75x',
    2: '2x',
  },
  
  // Quality Labels
  QUALITY_LABELS: {
    AUTO: 'Auto',
    '1080p': '1080p',
    '720p': '720p',
    '480p': '480p',
    '360p': '360p',
  },
};

export default UI_STRINGS;
