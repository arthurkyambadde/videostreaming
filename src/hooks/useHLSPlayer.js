// useHLSPlayer Hook
// Manages HLS player lifecycle and state

import { useEffect, useRef, useState, useCallback } from 'react';
import Hls from 'hls.js';
import HLSAdapter from '../services/hlsAdapter.js';

export const useHLSPlayer = (videoRef, streamUrl) => {
  const hlsAdapterRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qualityLevels, setQualityLevels] = useState([]);
  const [currentQuality, setCurrentQuality] = useState(-1);
  
  // Initialize HLS player
  useEffect(() => {
    if (!videoRef.current || !streamUrl) return;
    
    const videoElement = videoRef.current;
    
    // Check if HLS is supported
    if (!HLSAdapter.isSupported()) {
      // Try native HLS support (Safari)
      if (videoElement.canPlayType('application/vnd.apple.mpegurl')) {
        videoElement.src = streamUrl;
        setIsLoading(false);
        return;
      }
      
      setError('HLS playback is not supported in this browser');
      setIsLoading(false);
      return;
    }
    
    // Create HLS adapter
    const adapter = new HLSAdapter();
    hlsAdapterRef.current = adapter;
    
    try {
      const hls = adapter.initialize(videoElement, streamUrl);
      
      // Handle manifest parsed
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setIsLoading(false);
        setQualityLevels(adapter.getLevels());
        setCurrentQuality(adapter.getCurrentLevel());
      });
      
      // Handle level switched
      hls.on(Hls.Events.LEVEL_SWITCHED, (event, data) => {
        setCurrentQuality(data.level);
      });
      
      // Handle errors
      hls.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              console.error('Network error', data);
              setError('Network error occurred');
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              console.error('Media error, trying to recover', data);
              hls.recoverMediaError();
              break;
            default:
              console.error('Fatal error', data);
              setError('Playback error occurred');
              adapter.destroy();
              break;
          }
        }
      });
      
    } catch (err) {
      console.error('Failed to initialize HLS', err);
      setError(err.message);
      setIsLoading(false);
    }
    
    // Cleanup
    return () => {
      if (hlsAdapterRef.current) {
        hlsAdapterRef.current.destroy();
        hlsAdapterRef.current = null;
      }
    };
  }, [videoRef, streamUrl]);
  
  // Set quality level
  const setQuality = useCallback((levelIndex) => {
    if (hlsAdapterRef.current) {
      hlsAdapterRef.current.setLevel(levelIndex);
      setCurrentQuality(levelIndex);
    }
  }, []);
  
  // Enable auto quality
  const enableAutoQuality = useCallback(() => {
    setQuality(-1);
  }, [setQuality]);
  
  return {
    isLoading,
    error,
    qualityLevels,
    currentQuality,
    setQuality,
    enableAutoQuality,
    hlsAdapter: hlsAdapterRef.current,
  };
};

export default useHLSPlayer;
