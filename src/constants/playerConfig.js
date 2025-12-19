// Player Configuration
// Behavior settings for the video player

export const PLAYER_CONFIG = {
  // Playback speeds available to user
  PLAYBACK_SPEEDS: [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2],
  
  // Default playback speed
  DEFAULT_SPEED: 1,
  
  // Default volume (0-1)
  DEFAULT_VOLUME: 0.8,
  
  // Volume step for keyboard controls
  VOLUME_STEP: 0.1,
  
  // Seek step for keyboard controls (seconds)
  SEEK_STEP: 10,
  
  // Preload next video when this percentage of current video is played
  PRELOAD_THRESHOLD: 0.9,
  
  // Auto-advance to next video
  AUTO_ADVANCE: true,
  
  // Show controls timeout (ms) - hide after inactivity
  CONTROLS_TIMEOUT: 3000,
  
  // Keyboard shortcuts enabled
  KEYBOARD_SHORTCUTS_ENABLED: true,
  
  // Double-click for fullscreen
  DOUBLE_CLICK_FULLSCREEN: true,
};

// Keyboard shortcuts mapping
export const KEYBOARD_SHORTCUTS = {
  PLAY_PAUSE: ' ',           // Spacebar
  SEEK_FORWARD: 'ArrowRight',
  SEEK_BACKWARD: 'ArrowLeft',
  VOLUME_UP: 'ArrowUp',
  VOLUME_DOWN: 'ArrowDown',
  MUTE: 'm',
  FULLSCREEN: 'f',
};

export default PLAYER_CONFIG;
