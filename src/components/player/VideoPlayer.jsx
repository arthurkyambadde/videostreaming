import { useRef, useState, useEffect, useCallback } from 'react';
import styles from './VideoPlayer.module.css';
import PlayerControls from './PlayerControls.jsx';
import LoadingSpinner from '../ui/LoadingSpinner.jsx';
import ErrorDisplay from '../ui/ErrorDisplay.jsx';
import { useHLSPlayer } from '../../hooks/useHLSPlayer.js';
import { useKeyboardControls } from '../../hooks/useKeyboardControls.js';
import { PLAYER_CONFIG } from '../../constants/playerConfig.js';
import UI_STRINGS from '../../constants/uiStrings.js';

export const VideoPlayer = ({ 
  video, 
  onVideoEnd,
  onError: onErrorProp,
}) => {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const controlsTimeoutRef = useRef(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(PLAYER_CONFIG.DEFAULT_VOLUME);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(PLAYER_CONFIG.DEFAULT_SPEED);
  const [isBuffering, setIsBuffering] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  
  // Initialize HLS player
  const {
    isLoading,
    error,
    qualityLevels,
    currentQuality,
    setQuality,
  } = useHLSPlayer(videoRef, video?.streamUrl);
  
  // Video event handlers
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;
    
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleTimeUpdate = () => setCurrentTime(videoElement.currentTime);
    const handleDurationChange = () => setDuration(videoElement.duration);
    const handleVolumeChange = () => {
      setVolume(videoElement.volume);
      setIsMuted(videoElement.muted);
    };
    const handleWaiting = () => setIsBuffering(true);
    const handleCanPlay = () => setIsBuffering(false);
    const handleEnded = () => {
      setIsPlaying(false);
      if (onVideoEnd) {
        onVideoEnd();
      }
    };
    
    videoElement.addEventListener('play', handlePlay);
    videoElement.addEventListener('pause', handlePause);
    videoElement.addEventListener('timeupdate', handleTimeUpdate);
    videoElement.addEventListener('durationchange', handleDurationChange);
    videoElement.addEventListener('volumechange', handleVolumeChange);
    videoElement.addEventListener('waiting', handleWaiting);
    videoElement.addEventListener('canplay', handleCanPlay);
    videoElement.addEventListener('ended', handleEnded);
    
    // Set initial volume
    videoElement.volume = PLAYER_CONFIG.DEFAULT_VOLUME;
    
    return () => {
      videoElement.removeEventListener('play', handlePlay);
      videoElement.removeEventListener('pause', handlePause);
      videoElement.removeEventListener('timeupdate', handleTimeUpdate);
      videoElement.removeEventListener('durationchange', handleDurationChange);
      videoElement.removeEventListener('volumechange', handleVolumeChange);
      videoElement.removeEventListener('waiting', handleWaiting);
      videoElement.removeEventListener('canplay', handleCanPlay);
      videoElement.removeEventListener('ended', handleEnded);
    };
  }, [onVideoEnd]);
  
  // Controls visibility management
  const showControls = useCallback(() => {
    setControlsVisible(true);
    
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setControlsVisible(false);
      }, PLAYER_CONFIG.CONTROLS_TIMEOUT);
    }
  }, [isPlaying]);
  
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    
    const handleMouseMove = () => showControls();
    const handleMouseLeave = () => {
      if (isPlaying) {
        setControlsVisible(false);
      }
    };
    
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [isPlaying, showControls]);
  
  // Control handlers
  const handlePlayPause = useCallback(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
  }, [isPlaying]);
  
  const handleSeek = useCallback((time) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  }, []);
  
  const handleVolumeChange = useCallback((newVolume) => {
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      if (newVolume > 0 && isMuted) {
        videoRef.current.muted = false;
      }
    }
  }, [isMuted]);
  
  const handleMuteToggle = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
    }
  }, []);
  
  const handleSpeedChange = useCallback((speed) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
      setPlaybackSpeed(speed);
    }
  }, []);
  
  const handleQualityChange = useCallback((levelIndex) => {
    setQuality(levelIndex);
  }, [setQuality]);
  
  const handleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  }, []);
  
  const handleDoubleClick = useCallback(() => {
    if (PLAYER_CONFIG.DOUBLE_CLICK_FULLSCREEN) {
      handleFullscreen();
    }
  }, [handleFullscreen]);
  
  const handleRetry = useCallback(() => {
    if (videoRef.current && video?.streamUrl) {
      videoRef.current.load();
    }
  }, [video]);
  
  const handleSkip = useCallback(() => {
    if (onVideoEnd) {
      onVideoEnd();
    }
  }, [onVideoEnd]);
  
  // Keyboard controls
  useKeyboardControls(videoRef, {
    onPlayPause: handlePlayPause,
    onSeekForward: () => handleSeek(currentTime + PLAYER_CONFIG.SEEK_STEP),
    onSeekBackward: () => handleSeek(currentTime - PLAYER_CONFIG.SEEK_STEP),
    onVolumeUp: () => handleVolumeChange(Math.min(volume + PLAYER_CONFIG.VOLUME_STEP, 1)),
    onVolumeDown: () => handleVolumeChange(Math.max(volume - PLAYER_CONFIG.VOLUME_STEP, 0)),
    onMute: handleMuteToggle,
    onFullscreen: handleFullscreen,
  });
  
  // Handle errors
  useEffect(() => {
    if (error && onErrorProp) {
      onErrorProp(error);
    }
  }, [error, onErrorProp]);
  
  return (
    <div 
      ref={containerRef}
      className={styles.videoPlayerContainer}
      onDoubleClick={handleDoubleClick}
    >
      <video
        ref={videoRef}
        className={styles.videoElement}
        playsInline
      />
      
      {isLoading && (
        <LoadingSpinner 
          text={UI_STRINGS.INITIALIZING}
          overlay
        />
      )}
      
      {isBuffering && !isLoading && (
        <LoadingSpinner 
          text={UI_STRINGS.BUFFERING}
          overlay
        />
      )}
      
      {error && (
        <ErrorDisplay
          message={error}
          onRetry={handleRetry}
          onSkip={onVideoEnd ? handleSkip : null}
          overlay
        />
      )}
      
      {!isLoading && !error && (
        <PlayerControls
          videoRef={videoRef}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          volume={volume}
          isMuted={isMuted}
          playbackSpeed={playbackSpeed}
          qualityLevels={qualityLevels}
          currentQuality={currentQuality}
          onPlayPause={handlePlayPause}
          onSeek={handleSeek}
          onVolumeChange={handleVolumeChange}
          onMuteToggle={handleMuteToggle}
          onSpeedChange={handleSpeedChange}
          onQualityChange={handleQualityChange}
          onFullscreen={handleFullscreen}
          visible={controlsVisible}
        />
      )}
    </div>
  );
};

export default VideoPlayer;
