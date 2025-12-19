// HLS.js Configuration
// Optimized for low-latency VOD streaming with adaptive bitrate

export const HLS_CONFIG = {
  // Performance optimizations
  maxBufferLength: 30,              // Maximum buffer length in seconds
  maxMaxBufferLength: 60,            // Absolute maximum buffer length
  maxBufferSize: 60 * 1000 * 1000,  // 60 MB max buffer size
  maxBufferHole: 0.5,                // Maximum gap in buffer to skip
  
  // Quality switching (Adaptive Bitrate)
  startLevel: -1,                    // -1 = Auto-select initial quality
  abrEwmaDefaultEstimate: 500000,    // Initial bandwidth estimate (500kbps)
  abrBandWidthFactor: 0.95,          // Safety margin for quality selection
  abrBandWidthUpFactor: 0.7,         // Threshold to upgrade quality
  
  // Loading optimizations
  lowLatencyMode: false,             // Standard latency for VOD
  backBufferLength: 90,              // Keep 90s of back buffer for seeking
  
  // Error handling and retries
  manifestLoadingTimeOut: 10000,     // 10s timeout for manifest
  manifestLoadingMaxRetry: 3,        // Retry manifest 3 times
  levelLoadingTimeOut: 10000,        // 10s timeout for quality level
  levelLoadingMaxRetry: 4,           // Retry level 4 times
  fragLoadingTimeOut: 20000,         // 20s timeout for fragment
  fragLoadingMaxRetry: 6,            // Retry fragment 6 times
  
  // Debug (set to false in production)
  debug: false,
  
  // Enable WebWorker for better performance
  enableWorker: true,
  
  // Enable software decryption for encrypted content
  enableSoftwareAES: true,
};

// HLS Events we'll monitor
export const HLS_EVENTS = {
  MANIFEST_PARSED: 'hlsManifestParsed',
  LEVEL_LOADED: 'hlsLevelLoaded',
  LEVEL_SWITCHED: 'hlsLevelSwitched',
  FRAG_LOADED: 'hlsFragLoaded',
  ERROR: 'hlsError',
};

export default HLS_CONFIG;
