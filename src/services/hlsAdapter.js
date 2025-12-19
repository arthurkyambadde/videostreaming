// HLS Adapter Service
// Encapsulates HLS.js initialization and management

import Hls from 'hls.js';
import HLS_CONFIG from '../constants/hlsConfig.js';

class HLSAdapter {
  constructor() {
    this.hls = null;
    this.videoElement = null;
  }
  
  // Check if HLS is supported
  static isSupported() {
    return Hls.isSupported();
  }
  
  // Initialize HLS with video element and stream URL
  initialize(videoElement, streamUrl) {
    if (!HLSAdapter.isSupported()) {
      throw new Error('HLS is not supported in this browser');
    }
    
    // Clean up existing instance
    this.destroy();
    
    // Create new HLS instance
    this.hls = new Hls(HLS_CONFIG);
    this.videoElement = videoElement;
    
    // Attach media
    this.hls.attachMedia(videoElement);
    
    // Load source
    this.hls.loadSource(streamUrl);
    
    return this.hls;
  }
  
  // Get available quality levels
  getLevels() {
    if (!this.hls) return [];
    return this.hls.levels || [];
  }
  
  // Get current quality level
  getCurrentLevel() {
    if (!this.hls) return -1;
    return this.hls.currentLevel;
  }
  
  // Set quality level (-1 for auto)
  setLevel(levelIndex) {
    if (!this.hls) return;
    this.hls.currentLevel = levelIndex;
  }
  
  // Enable auto quality selection
  enableAutoQuality() {
    this.setLevel(-1);
  }
  
  // Subscribe to HLS events
  on(event, handler) {
    if (!this.hls) return;
    this.hls.on(event, handler);
  }
  
  // Unsubscribe from HLS events
  off(event, handler) {
    if (!this.hls) return;
    this.hls.off(event, handler);
  }
  
  // Destroy HLS instance
  destroy() {
    if (this.hls) {
      this.hls.destroy();
      this.hls = null;
    }
    this.videoElement = null;
  }
  
  // Get HLS instance (for advanced usage)
  getInstance() {
    return this.hls;
  }
}

export default HLSAdapter;
