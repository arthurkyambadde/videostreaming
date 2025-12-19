// useKeyboardControls Hook
// Implements keyboard shortcuts for video player

import { useEffect } from 'react';
import { KEYBOARD_SHORTCUTS, PLAYER_CONFIG } from '../constants/playerConfig.js';

export const useKeyboardControls = (videoRef, handlers = {}) => {
  useEffect(() => {
    if (!PLAYER_CONFIG.KEYBOARD_SHORTCUTS_ENABLED || !videoRef.current) {
      return;
    }
    
    const videoElement = videoRef.current;
    
    const handleKeyDown = (event) => {
      // Don't trigger if user is typing in an input
      if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
        return;
      }
      
      const { key } = event;
      
      // Play/Pause
      if (key === KEYBOARD_SHORTCUTS.PLAY_PAUSE) {
        event.preventDefault();
        if (handlers.onPlayPause) {
          handlers.onPlayPause();
        } else {
          if (videoElement.paused) {
            videoElement.play();
          } else {
            videoElement.pause();
          }
        }
      }
      
      // Seek Forward
      if (key === KEYBOARD_SHORTCUTS.SEEK_FORWARD) {
        event.preventDefault();
        if (handlers.onSeekForward) {
          handlers.onSeekForward();
        } else {
          videoElement.currentTime = Math.min(
            videoElement.currentTime + PLAYER_CONFIG.SEEK_STEP,
            videoElement.duration
          );
        }
      }
      
      // Seek Backward
      if (key === KEYBOARD_SHORTCUTS.SEEK_BACKWARD) {
        event.preventDefault();
        if (handlers.onSeekBackward) {
          handlers.onSeekBackward();
        } else {
          videoElement.currentTime = Math.max(
            videoElement.currentTime - PLAYER_CONFIG.SEEK_STEP,
            0
          );
        }
      }
      
      // Volume Up
      if (key === KEYBOARD_SHORTCUTS.VOLUME_UP) {
        event.preventDefault();
        if (handlers.onVolumeUp) {
          handlers.onVolumeUp();
        } else {
          videoElement.volume = Math.min(
            videoElement.volume + PLAYER_CONFIG.VOLUME_STEP,
            1
          );
        }
      }
      
      // Volume Down
      if (key === KEYBOARD_SHORTCUTS.VOLUME_DOWN) {
        event.preventDefault();
        if (handlers.onVolumeDown) {
          handlers.onVolumeDown();
        } else {
          videoElement.volume = Math.max(
            videoElement.volume - PLAYER_CONFIG.VOLUME_STEP,
            0
          );
        }
      }
      
      // Mute
      if (key === KEYBOARD_SHORTCUTS.MUTE) {
        event.preventDefault();
        if (handlers.onMute) {
          handlers.onMute();
        } else {
          videoElement.muted = !videoElement.muted;
        }
      }
      
      // Fullscreen
      if (key === KEYBOARD_SHORTCUTS.FULLSCREEN) {
        event.preventDefault();
        if (handlers.onFullscreen) {
          handlers.onFullscreen();
        } else {
          if (!document.fullscreenElement) {
            videoElement.requestFullscreen?.();
          } else {
            document.exitFullscreen?.();
          }
        }
      }
    };
    
    // Add event listener
    document.addEventListener('keydown', handleKeyDown);
    
    // Cleanup
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [videoRef, handlers]);
};

export default useKeyboardControls;
