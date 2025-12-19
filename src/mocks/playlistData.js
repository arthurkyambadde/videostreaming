// Mock Playlist Data
// In production, this would come from an API

import { getVideosByIds } from './videoData.js';

export const MOCK_PLAYLISTS = [
  {
    id: 'playlist-1',
    name: 'Featured Videos',
    videoIds: [
      'video-1',
      'video-2',
      'video-8',
      'video-9',
    ],
  },
  {
    id: 'playlist-2',
    name: 'Chromecast Demos',
    videoIds: [
      'video-3',
      'video-4',
      'video-5',
      'video-6',
      'video-7',
    ],
  },
  {
    id: 'playlist-3',
    name: 'Automotive',
    videoIds: [
      'video-10',
      'video-11',
      'video-12',
    ],
  },
  {
    id: 'playlist-4',
    name: 'All Videos',
    videoIds: [
      'video-1',
      'video-2',
      'video-3',
      'video-4',
      'video-5',
      'video-6',
      'video-7',
      'video-8',
      'video-9',
      'video-10',
      'video-11',
      'video-12',
    ],
  },
];

// Get default playlist (used on app load)
export const getDefaultPlaylist = () => {
  return MOCK_PLAYLISTS[3]; // "All Videos"
};

// Get playlist by ID
export const getPlaylistById = (id) => {
  return MOCK_PLAYLISTS.find(playlist => playlist.id === id);
};

// Get playlist with full video data
export const getPlaylistWithVideos = (playlistId) => {
  const playlist = getPlaylistById(playlistId);
  if (!playlist) return null;
  
  return {
    ...playlist,
    videos: getVideosByIds(playlist.videoIds),
  };
};

export default MOCK_PLAYLISTS;
