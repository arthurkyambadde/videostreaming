import { useState, useRef, useEffect } from 'react';
import styles from './PlayerControls.module.css';
import { formatTime } from '../../utils/formatTime.js';
import UI_STRINGS from '../../constants/uiStrings.js';
import { PLAYER_CONFIG } from '../../constants/playerConfig.js';

export const PlayerControls = ({
  videoRef,
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  playbackSpeed,
  qualityLevels,
  currentQuality,
  onPlayPause,
  onSeek,
  onVolumeChange,
  onMuteToggle,
  onSpeedChange,
  onQualityChange,
  onFullscreen,
  visible = true,
}) => {
  const [isDraggingProgress, setIsDraggingProgress] = useState(false);
  const [isDraggingVolume, setIsDraggingVolume] = useState(false);
  const progressBarRef = useRef(null);
  const volumeBarRef = useRef(null);
  
  // Calculate progress percentage
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  
  // Handle progress bar click/drag
  const handleProgressClick = (event) => {
    if (!progressBarRef.current || !duration) return;
    
    const rect = progressBarRef.current.getBoundingClientRect();
    const percent = (event.clientX - rect.left) / rect.width;
    const newTime = percent * duration;
    
    if (onSeek) {
      onSeek(newTime);
    }
  };
  
  const handleProgressMouseDown = () => {
    setIsDraggingProgress(true);
  };
  
  useEffect(() => {
    if (!isDraggingProgress) return;
    
    const handleMouseMove = (event) => {
      handleProgressClick(event);
    };
    
    const handleMouseUp = () => {
      setIsDraggingProgress(false);
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingProgress]);
  
  // Handle volume bar click/drag
  const handleVolumeClick = (event) => {
    if (!volumeBarRef.current) return;
    
    const rect = volumeBarRef.current.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    
    if (onVolumeChange) {
      onVolumeChange(percent);
    }
  };
  
  const handleVolumeMouseDown = () => {
    setIsDraggingVolume(true);
  };
  
  useEffect(() => {
    if (!isDraggingVolume) return;
    
    const handleMouseMove = (event) => {
      handleVolumeClick(event);
    };
    
    const handleMouseUp = () => {
      setIsDraggingVolume(false);
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingVolume]);
  
  return (
    <div className={`${styles.playerControls} ${!visible ? styles.hidden : ''}`}>
      {/* Progress Bar */}
      <div className={styles.progressContainer}>
        <div 
          ref={progressBarRef}
          className={styles.progressBar}
          onClick={handleProgressClick}
          onMouseDown={handleProgressMouseDown}
          role="slider"
          aria-label={UI_STRINGS.ARIA_SEEK}
          aria-valuemin={0}
          aria-valuemax={duration}
          aria-valuenow={currentTime}
        >
          <div 
            className={styles.progressFilled}
            style={{ width: `${progressPercent}%` }}
          >
            <div className={styles.progressHandle}></div>
          </div>
        </div>
      </div>
      
      {/* Controls Row */}
      <div className={styles.controlsRow}>
        {/* Play/Pause */}
        <button
          className={`${styles.controlButton} ${styles.playButton}`}
          onClick={onPlayPause}
          aria-label={UI_STRINGS.ARIA_PLAY_PAUSE}
        >
          {isPlaying ? (
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : (
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
        </button>
        
        {/* Time Display */}
        <div className={styles.timeDisplay}>
          {formatTime(currentTime)}{UI_STRINGS.TIME_SEPARATOR}{formatTime(duration)}
        </div>
        
        {/* Volume */}
        <div className={styles.volumeContainer}>
          <button
            className={styles.controlButton}
            onClick={onMuteToggle}
            aria-label={isMuted ? UI_STRINGS.UNMUTE : UI_STRINGS.MUTE}
          >
            {isMuted || volume === 0 ? (
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            ) : (
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            )}
          </button>
          
          <div 
            ref={volumeBarRef}
            className={styles.volumeSlider}
            onClick={handleVolumeClick}
            onMouseDown={handleVolumeMouseDown}
            role="slider"
            aria-label={UI_STRINGS.ARIA_VOLUME}
            aria-valuemin={0}
            aria-valuemax={1}
            aria-valuenow={volume}
          >
            <div 
              className={styles.volumeFilled}
              style={{ width: `${isMuted ? 0 : volume * 100}%` }}
            ></div>
          </div>
        </div>
        
        <div className={styles.spacer}></div>
        
        {/* Playback Speed */}
        <select
          className={styles.select}
          value={playbackSpeed}
          onChange={(e) => onSpeedChange?.(parseFloat(e.target.value))}
          aria-label={UI_STRINGS.ARIA_SPEED}
        >
          {PLAYER_CONFIG.PLAYBACK_SPEEDS.map((speed) => (
            <option key={speed} value={speed}>
              {UI_STRINGS.SPEED_LABELS[speed]}
            </option>
          ))}
        </select>
        
        {/* Quality Selector */}
        {qualityLevels.length > 0 && (
          <select
            className={styles.select}
            value={currentQuality}
            onChange={(e) => onQualityChange?.(parseInt(e.target.value))}
            aria-label={UI_STRINGS.ARIA_QUALITY}
          >
            <option value={-1}>{UI_STRINGS.QUALITY_LABELS.AUTO}</option>
            {qualityLevels.map((level, index) => (
              <option key={index} value={index}>
                {level.height}p
              </option>
            ))}
          </select>
        )}
        
        {/* Fullscreen */}
        <button
          className={styles.controlButton}
          onClick={onFullscreen}
          aria-label={UI_STRINGS.ARIA_FULLSCREEN}
        >
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default PlayerControls;
