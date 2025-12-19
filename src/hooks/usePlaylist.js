// usePlaylist Hook
// Manages playlist state and navigation

import { useState, useCallback, useMemo } from 'react';
import PlaylistService from '../services/playlistService.js';

export const usePlaylist = (initialVideos = []) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Create playlist service instance
  const playlistService = useMemo(() => {
    return new PlaylistService(initialVideos);
  }, [initialVideos]);
  
  // Get current video
  const currentVideo = useMemo(() => {
    return initialVideos[currentIndex] || null;
  }, [initialVideos, currentIndex]);
  
  // Navigate to specific index
  const goToIndex = useCallback((index) => {
    if (index >= 0 && index < initialVideos.length) {
      setCurrentIndex(index);
      return initialVideos[index];
    }
    return null;
  }, [initialVideos]);
  
  // Navigate to specific video by ID
  const goToVideoId = useCallback((id) => {
    const index = initialVideos.findIndex(video => video.id === id);
    if (index !== -1) {
      setCurrentIndex(index);
      return initialVideos[index];
    }
    return null;
  }, [initialVideos]);
  
  // Go to next video
  const next = useCallback(() => {
    if (currentIndex < initialVideos.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      return initialVideos[newIndex];
    }
    return null;
  }, [currentIndex, initialVideos]);
  
  // Go to previous video
  const previous = useCallback(() => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      return initialVideos[newIndex];
    }
    return null;
  }, [currentIndex, initialVideos]);
  
  // Check if there's a next video
  const hasNext = useMemo(() => {
    return currentIndex < initialVideos.length - 1;
  }, [currentIndex, initialVideos]);
  
  // Check if there's a previous video
  const hasPrevious = useMemo(() => {
    return currentIndex > 0;
  }, [currentIndex]);
  
  // Get next video without navigating
  const peekNext = useMemo(() => {
    if (hasNext) {
      return initialVideos[currentIndex + 1];
    }
    return null;
  }, [hasNext, currentIndex, initialVideos]);
  
  // Get previous video without navigating
  const peekPrevious = useMemo(() => {
    if (hasPrevious) {
      return initialVideos[currentIndex - 1];
    }
    return null;
  }, [hasPrevious, currentIndex, initialVideos]);
  
  return {
    videos: initialVideos,
    currentVideo,
    currentIndex,
    goToIndex,
    goToVideoId,
    next,
    previous,
    hasNext,
    hasPrevious,
    peekNext,
    peekPrevious,
    totalCount: initialVideos.length,
    isEmpty: initialVideos.length === 0,
  };
};

export default usePlaylist;
