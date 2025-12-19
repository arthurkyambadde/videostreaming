// Playlist Service
// Manages playlist state and navigation logic

export class PlaylistService {
  constructor(videos) {
    this.videos = videos || [];
    this.currentIndex = 0;
  }
  
  // Get all videos in playlist
  getVideos() {
    return this.videos;
  }
  
  // Get current video
  getCurrentVideo() {
    return this.videos[this.currentIndex] || null;
  }
  
  // Get current index
  getCurrentIndex() {
    return this.currentIndex;
  }
  
  // Set current video by index
  setCurrentIndex(index) {
    if (index >= 0 && index < this.videos.length) {
      this.currentIndex = index;
      return this.getCurrentVideo();
    }
    return null;
  }
  
  // Set current video by ID
  setCurrentVideoById(id) {
    const index = this.videos.findIndex(video => video.id === id);
    if (index !== -1) {
      this.currentIndex = index;
      return this.getCurrentVideo();
    }
    return null;
  }
  
  // Go to next video
  next() {
    if (this.hasNext()) {
      this.currentIndex++;
      return this.getCurrentVideo();
    }
    return null;
  }
  
  // Go to previous video
  previous() {
    if (this.hasPrevious()) {
      this.currentIndex--;
      return this.getCurrentVideo();
    }
    return null;
  }
  
  // Check if there's a next video
  hasNext() {
    return this.currentIndex < this.videos.length - 1;
  }
  
  // Check if there's a previous video
  hasPrevious() {
    return this.currentIndex > 0;
  }
  
  // Get next video without changing current
  peekNext() {
    if (this.hasNext()) {
      return this.videos[this.currentIndex + 1];
    }
    return null;
  }
  
  // Get previous video without changing current
  peekPrevious() {
    if (this.hasPrevious()) {
      return this.videos[this.currentIndex - 1];
    }
    return null;
  }
  
  // Get playlist length
  getLength() {
    return this.videos.length;
  }
  
  // Check if playlist is empty
  isEmpty() {
    return this.videos.length === 0;
  }
}

export default PlaylistService;
