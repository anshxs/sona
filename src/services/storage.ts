import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppSettings, Playlist, Song } from '@/types/music';

const KEYS = {
  LIKED_SONGS: 'musify_liked_songs',
  USER_PLAYLISTS: 'musify_user_playlists',
  RECENT_SONGS: 'musify_recent_songs',
  SEARCH_HISTORY: 'musify_search_history',
  SETTINGS: 'musify_settings',
  LIKED_RADIO: 'musify_liked_radio',
  OFFLINE_SONGS: 'musify_offline_songs',
};

const defaultSettings: AppSettings = {
  audioQuality: 'high',
  accentColor: '#1DB954',
  theme: 'dark',
  sponsorBlockEnabled: true,
  offlineMode: false,
};

// Liked Songs
export async function getLikedSongs(): Promise<Song[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.LIKED_SONGS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function toggleLikeSong(song: Song): Promise<boolean> {
  try {
    const liked = await getLikedSongs();
    const index = liked.findIndex((s) => s.ytid === song.ytid);
    let isNowLiked = false;
    let updated: Song[];

    if (index >= 0) {
      updated = liked.filter((s) => s.ytid !== song.ytid);
      isNowLiked = false;
    } else {
      updated = [song, ...liked];
      isNowLiked = true;
    }

    await AsyncStorage.setItem(KEYS.LIKED_SONGS, JSON.stringify(updated));
    return isNowLiked;
  } catch {
    return false;
  }
}

export async function isSongLiked(ytid: string): Promise<boolean> {
  try {
    const liked = await getLikedSongs();
    return liked.some((s) => s.ytid === ytid);
  } catch {
    return false;
  }
}

// User Custom Playlists
export async function getUserPlaylists(): Promise<Playlist[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.USER_PLAYLISTS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function createUserPlaylist(title: string, description = ''): Promise<Playlist> {
  const playlists = await getUserPlaylists();
  const newPlaylist: Playlist = {
    id: `user_pl_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    title: title.trim(),
    description,
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop',
    songs: [],
    isUserCreated: true,
  };
  const updated = [newPlaylist, ...playlists];
  await AsyncStorage.setItem(KEYS.USER_PLAYLISTS, JSON.stringify(updated));
  return newPlaylist;
}

export async function deleteUserPlaylist(playlistId: string): Promise<void> {
  const playlists = await getUserPlaylists();
  const updated = playlists.filter((p) => p.id !== playlistId);
  await AsyncStorage.setItem(KEYS.USER_PLAYLISTS, JSON.stringify(updated));
}

export async function addSongToPlaylist(playlistId: string, song: Song): Promise<void> {
  const playlists = await getUserPlaylists();
  const updated = playlists.map((p) => {
    if (p.id === playlistId) {
      const exists = p.songs.some((s) => s.ytid === song.ytid);
      if (!exists) {
        return {
          ...p,
          image: p.songs.length === 0 ? song.image : p.image,
          songs: [song, ...p.songs],
        };
      }
    }
    return p;
  });
  await AsyncStorage.setItem(KEYS.USER_PLAYLISTS, JSON.stringify(updated));
}

export async function removeSongFromPlaylist(playlistId: string, songYtid: string): Promise<void> {
  const playlists = await getUserPlaylists();
  const updated = playlists.map((p) => {
    if (p.id === playlistId) {
      return {
        ...p,
        songs: p.songs.filter((s) => s.ytid !== songYtid),
      };
    }
    return p;
  });
  await AsyncStorage.setItem(KEYS.USER_PLAYLISTS, JSON.stringify(updated));
}

// Recently Played Songs
export async function getRecentlyPlayed(): Promise<Song[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.RECENT_SONGS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function addRecentlyPlayed(song: Song): Promise<void> {
  try {
    const recents = await getRecentlyPlayed();
    const filtered = recents.filter((s) => s.ytid !== song.ytid);
    const updated = [song, ...filtered].slice(0, 50); // limit to 50
    await AsyncStorage.setItem(KEYS.RECENT_SONGS, JSON.stringify(updated));
  } catch {}
}

export async function clearRecentlyPlayed(): Promise<void> {
  await AsyncStorage.removeItem(KEYS.RECENT_SONGS);
}

// Search History
export async function getSearchHistory(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.SEARCH_HISTORY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function addSearchHistory(query: string): Promise<void> {
  const trimmed = query.trim();
  if (!trimmed) return;
  const history = await getSearchHistory();
  const filtered = history.filter((h) => h.toLowerCase() !== trimmed.toLowerCase());
  const updated = [trimmed, ...filtered].slice(0, 15);
  await AsyncStorage.setItem(KEYS.SEARCH_HISTORY, JSON.stringify(updated));
}

export async function removeSearchHistory(query: string): Promise<void> {
  const history = await getSearchHistory();
  const updated = history.filter((h) => h !== query);
  await AsyncStorage.setItem(KEYS.SEARCH_HISTORY, JSON.stringify(updated));
}

// Liked Radio Stations
export async function getLikedRadioStations(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.LIKED_RADIO);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function toggleLikeRadioStation(stationId: string): Promise<boolean> {
  const liked = await getLikedRadioStations();
  let updated: string[];
  let isNowLiked = false;
  if (liked.includes(stationId)) {
    updated = liked.filter((id) => id !== stationId);
    isNowLiked = false;
  } else {
    updated = [...liked, stationId];
    isNowLiked = true;
  }
  await AsyncStorage.setItem(KEYS.LIKED_RADIO, JSON.stringify(updated));
  return isNowLiked;
}

// Settings
export async function getSettings(): Promise<AppSettings> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.SETTINGS);
    return raw ? { ...defaultSettings, ...JSON.parse(raw) } : defaultSettings;
  } catch {
    return defaultSettings;
  }
}

export async function saveSettings(settings: Partial<AppSettings>): Promise<AppSettings> {
  const current = await getSettings();
  const updated = { ...current, ...settings };
  await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(updated));
  return updated;
}
