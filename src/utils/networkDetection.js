// Network Detection Utility
// Provides network quality hints for adaptive streaming

export const getNetworkQuality = () => {
  // Use Network Information API if available
  if ('connection' in navigator) {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    
    if (connection) {
      const effectiveType = connection.effectiveType;
      const downlink = connection.downlink; // Mbps
      
      return {
        effectiveType,
        downlink,
        quality: getQualityFromConnection(effectiveType, downlink),
      };
    }
  }
  
  // Fallback: assume good connection
  return {
    effectiveType: '4g',
    downlink: 10,
    quality: 'high',
  };
};

const getQualityFromConnection = (effectiveType, downlink) => {
  // Map connection type to quality hint
  if (effectiveType === 'slow-2g' || effectiveType === '2g') {
    return 'low';
  }
  
  if (effectiveType === '3g') {
    return 'medium';
  }
  
  if (effectiveType === '4g') {
    if (downlink && downlink < 2) {
      return 'medium';
    }
    return 'high';
  }
  
  return 'high';
};

// Listen for network changes
export const onNetworkChange = (callback) => {
  if ('connection' in navigator) {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    
    if (connection) {
      connection.addEventListener('change', () => {
        callback(getNetworkQuality());
      });
    }
  }
};

export default getNetworkQuality;
