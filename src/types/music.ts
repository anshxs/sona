export interface Song {
  ytid: string;
  title: string;
  artist: string;
  image: string;
  duration?: number; // duration in seconds
  durationFormatted?: string; // "03:45"
  album?: string;
  isLive?: boolean;
}

export interface Playlist {
  id: string;
  ytid?: string;
  title: string;
  image: string;
  description?: string;
  songs: Song[];
  isUserCreated?: boolean;
}

export interface RadioStation {
  id: string;
  name: string;
  image: string;
  streamUrl: string;
  genre: string;
}

export type SearchItemType = 'song' | 'artist' | 'album' | 'playlist';

export interface SearchResultItem {
  id: string;
  type: SearchItemType;
  title: string;
  subtitle: string;
  image: string;
  artist?: string;
  duration?: number;
  durationFormatted?: string;
  videoId?: string;
  browseId?: string;
  playlistId?: string;
  topSongs?: Song[];
  song?: Song;
}

export interface ArtistDetail {
  id: string;
  name: string;
  avatar: string;
  subscribers?: string;
  monthlyListeners?: string;
  bio?: string;
  topSongs: Song[];
  albums?: AlbumDetail[];
  similarArtists?: { id: string; name: string; avatar: string }[];
}

export interface AlbumDetail {
  id: string;
  title: string;
  artist: string;
  artistId?: string;
  image: string;
  year?: string;
  trackCount?: number;
  songs: Song[];
}

export interface LyricLine {
  time: number; // in seconds
  text: string;
}

export type RepeatMode = 'off' | 'all' | 'one';
export type AudioQuality = 'low' | 'medium' | 'high';

export interface AppSettings {
  audioQuality: AudioQuality;
  accentColor: string;
  theme: 'dark' | 'light' | 'system';
  sponsorBlockEnabled: boolean;
  offlineMode: boolean;
}
