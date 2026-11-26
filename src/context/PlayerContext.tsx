import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AudioPlayer,
  AudioStatus,
  createAudioPlayer,
  setAudioModeAsync,
} from 'expo-audio';
import { LyricLine, RadioStation, RepeatMode, Song } from '@/types/music';
import { fetchLyrics, getAudioStreamUrl } from '@/services/api';
import {
  addRecentlyPlayed,
  isSongLiked,
  toggleLikeSong,
} from '@/services/storage';

interface PlayerContextType {
  // State
  currentSong: Song | null;
  isPlaying: boolean;
  isBuffering: boolean;
  position: number; // in seconds
  duration: number; // in seconds
  queue: Song[];
  queueIndex: number;
  repeatMode: RepeatMode;
  isShuffle: boolean;
  isLiked: boolean;
  lyrics: { synced: LyricLine[]; plain?: string };
  activeLyricIndex: number;
  isPlayerModalOpen: boolean;
  isQueueModalOpen: boolean;
  sleepTimerRemaining: number | null; // in minutes
  error: string | null;

  // Actions
  playSong: (song: Song, customQueue?: Song[]) => Promise<void>;
  playRadio: (station: RadioStation) => Promise<void>;
  togglePlayPause: () => Promise<void>;
  seekTo: (seconds: number) => Promise<void>;
  nextSong: () => Promise<void>;
  previousSong: () => Promise<void>;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  addToQueue: (song: Song) => void;
  playNext: (song: Song) => void;
  removeFromQueue: (index: number) => void;
  clearQueue: () => void;
  toggleLikeCurrentSong: () => Promise<void>;
  openPlayerModal: () => void;
  closePlayerModal: () => void;
  openQueueModal: () => void;
  closeQueueModal: () => void;
  setSleepTimer: (minutes: number | null) => void;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const playerRef = useRef<AudioPlayer | null>(null);
  const statusSubRef = useRef<{ remove: () => void } | null>(null);
  const isSettingUpRef = useRef(false);

  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [queue, setQueue] = useState<Song[]>([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('off');
  const [isShuffle, setIsShuffle] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [lyrics, setLyrics] = useState<{ synced: LyricLine[]; plain?: string }>({
    synced: [],
  });
  const [isPlayerModalOpen, setIsPlayerModalOpen] = useState(false);
  const [isQueueModalOpen, setIsQueueModalOpen] = useState(false);
  const [sleepTimerRemaining, setSleepTimerRemaining] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Initialize Audio mode once
  useEffect(() => {
    async function initAudio() {
      try {
        await setAudioModeAsync({
          playsInSilentMode: true,
          interruptionMode: 'doNotMix',
          shouldRouteThroughEarpiece: false,
        });
      } catch (e) {
        console.warn('setAudioModeAsync failed:', e);
      }
    }
    initAudio();

    return () => {
      if (statusSubRef.current) {
        statusSubRef.current.remove();
      }
      if (playerRef.current) {
        playerRef.current.pause();
        playerRef.current.remove();
      }
    };
  }, []);

  // Sleep timer interval
  useEffect(() => {
    if (sleepTimerRemaining === null || sleepTimerRemaining <= 0) return;

    const timer = setInterval(() => {
      setSleepTimerRemaining((prev) => {
        if (prev === null || prev <= 1) {
          if (playerRef.current) {
            playerRef.current.pause();
            setIsPlaying(false);
          }
          return null;
        }
        return prev - 1;
      });
    }, 60 * 1000);

    return () => clearInterval(timer);
  }, [sleepTimerRemaining]);

  // Derive active lyric line index purely from playback position
  const activeLyricIndex = useMemo(() => {
    if (!lyrics.synced || lyrics.synced.length === 0) return -1;
    return lyrics.synced.findIndex((line, i) => {
      const nextLine = lyrics.synced[i + 1];
      if (position >= line.time) {
        if (!nextLine || position < nextLine.time) {
          return true;
        }
      }
      return false;
    });
  }, [position, lyrics]);

  // Forward refs for internal callbacks to avoid circular closure issues
  const playSongInternalRef = useRef<
    (song: Song, newIndex: number, currentQueue: Song[]) => Promise<void>
  >(async () => {});

  const handleTrackFinished = useCallback(async () => {
    if (repeatMode === 'one') {
      if (playerRef.current) {
        await playerRef.current.seekTo(0);
        playerRef.current.play();
      }
      return;
    }

    if (queueIndex < queue.length - 1) {
      await playSongInternalRef.current(queue[queueIndex + 1], queueIndex + 1, queue);
    } else if (repeatMode === 'all' && queue.length > 0) {
      await playSongInternalRef.current(queue[0], 0, queue);
    } else {
      setIsPlaying(false);
    }
  }, [queue, queueIndex, repeatMode]);

  // Handle Playback Status Updates
  const onPlaybackStatusUpdate = useCallback(
    (status: AudioStatus) => {
      setIsPlaying(status.playing);
      setIsBuffering(status.isBuffering);
      setPosition(status.currentTime || 0);

      if (status.duration > 0) {
        setDuration(status.duration);
      }

      if (status.didJustFinish && !status.loop) {
        handleTrackFinished();
      }
    },
    [handleTrackFinished]
  );

  // Internal Play Song Implementation
  const playSongInternal = useCallback(
    async (song: Song, newIndex: number, _currentQueue: Song[]) => {
      if (isSettingUpRef.current) return;
      isSettingUpRef.current = true;
      setError(null);
      setIsBuffering(true);
      setCurrentSong(song);
      setQueueIndex(newIndex);
      setPosition(0);
      setDuration(song.duration || 0);

      // Check liked status in storage
      isSongLiked(song.ytid).then(setIsLiked);
      // Add to recently played
      addRecentlyPlayed(song).catch(() => {});

      // Fetch lyrics concurrently
      fetchLyrics(song.title, song.artist)
        .then(setLyrics)
        .catch(() => {
          setLyrics({ synced: [] });
        });

      try {
        if (statusSubRef.current) {
          statusSubRef.current.remove();
          statusSubRef.current = null;
        }
        if (playerRef.current) {
          playerRef.current.pause();
          playerRef.current.remove();
          playerRef.current = null;
        }

        let streamUrl: string | null = null;
        if (song.isLive && song.ytid.startsWith('http')) {
          streamUrl = song.ytid;
        } else {
          streamUrl = await getAudioStreamUrl(song.ytid, song.title, song.artist);
        }

        if (!streamUrl) {
          setError('Unable to load audio stream. Please try another song.');
          setIsBuffering(false);
          setIsPlaying(false);
          isSettingUpRef.current = false;
          return;
        }

        const player = createAudioPlayer(
          { uri: streamUrl },
          { updateInterval: 250 }
        );

        player.loop = repeatMode === 'one';

        const sub = player.addListener(
          'playbackStatusUpdate',
          onPlaybackStatusUpdate
        );

        playerRef.current = player;
        statusSubRef.current = sub;

        player.play();
        setIsPlaying(true);
        setIsBuffering(false);
      } catch (err: any) {
        console.warn('Failed to load sound:', err);
        setError('Playback failed. Please try again.');
        setIsBuffering(false);
        setIsPlaying(false);
      } finally {
        isSettingUpRef.current = false;
      }
    },
    [onPlaybackStatusUpdate, repeatMode]
  );

  useEffect(() => {
    playSongInternalRef.current = playSongInternal;
  }, [playSongInternal]);

  // Play a song and optionally replace the queue
  const playSong = async (song: Song, customQueue?: Song[]) => {
    const targetQueue = customQueue && customQueue.length > 0 ? customQueue : [song];
    let newIndex = targetQueue.findIndex((s) => s.ytid === song.ytid);
    if (newIndex === -1) {
      newIndex = 0;
      targetQueue.unshift(song);
    }
    setQueue(targetQueue);
    await playSongInternal(song, newIndex, targetQueue);
  };

  // Play a radio station
  const playRadio = async (station: RadioStation) => {
    const radioSong: Song = {
      ytid: station.streamUrl,
      title: station.name,
      artist: `${station.genre} Radio (Live)`,
      image: station.image,
      duration: 0,
      durationFormatted: 'LIVE',
      isLive: true,
    };
    await playSong(radioSong, [radioSong]);
  };

  // Toggle Play / Pause
  const togglePlayPause = async () => {
    if (!playerRef.current) {
      if (currentSong) {
        await playSong(currentSong, queue);
      }
      return;
    }

    try {
      if (isPlaying) {
        playerRef.current.pause();
        setIsPlaying(false);
      } else {
        playerRef.current.play();
        setIsPlaying(true);
      }
    } catch (e) {
      console.warn('togglePlayPause error:', e);
    }
  };

  // Seek To
  const seekTo = async (seconds: number) => {
    if (!playerRef.current) return;
    try {
      await playerRef.current.seekTo(seconds);
      setPosition(seconds);
    } catch (e) {
      console.warn('seekTo error:', e);
    }
  };

  // Skip to next song
  const nextSong = async () => {
    if (queue.length === 0) return;
    let nextIdx = queueIndex + 1;
    if (nextIdx >= queue.length) {
      if (repeatMode === 'all') {
        nextIdx = 0;
      } else {
        return;
      }
    }
    await playSongInternal(queue[nextIdx], nextIdx, queue);
  };

  // Skip to previous song
  const previousSong = async () => {
    if (position > 3 && playerRef.current) {
      await seekTo(0);
      return;
    }

    if (queue.length === 0) return;
    let prevIdx = queueIndex - 1;
    if (prevIdx < 0) {
      prevIdx = repeatMode === 'all' ? queue.length - 1 : 0;
    }
    await playSongInternal(queue[prevIdx], prevIdx, queue);
  };

  // Toggle Shuffle
  const toggleShuffle = () => {
    setIsShuffle((prev) => {
      const nextShuffle = !prev;
      if (nextShuffle && queue.length > 1) {
        const current = queue[queueIndex];
        const rest = queue.filter((_, i) => i !== queueIndex);
        for (let i = rest.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [rest[i], rest[j]] = [rest[j], rest[i]];
        }
        setQueue([current, ...rest]);
        setQueueIndex(0);
      }
      return nextShuffle;
    });
  };

  // Toggle Repeat Mode
  const toggleRepeat = () => {
    setRepeatMode((prev) => {
      const nextMode: RepeatMode = prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off';
      if (playerRef.current) {
        playerRef.current.loop = nextMode === 'one';
      }
      return nextMode;
    });
  };

  // Queue Operations
  const addToQueue = (song: Song) => {
    setQueue((prev) => [...prev, song]);
  };

  const playNext = (song: Song) => {
    setQueue((prev) => {
      const updated = [...prev];
      updated.splice(queueIndex + 1, 0, song);
      return updated;
    });
  };

  const removeFromQueue = (index: number) => {
    if (index === queueIndex) return;
    setQueue((prev) => prev.filter((_, i) => i !== index));
    if (index < queueIndex) {
      setQueueIndex((prev) => prev - 1);
    }
  };

  const clearQueue = () => {
    if (currentSong) {
      setQueue([currentSong]);
      setQueueIndex(0);
    } else {
      setQueue([]);
      setQueueIndex(0);
    }
  };

  // Toggle Like Status
  const toggleLikeCurrentSong = async () => {
    if (!currentSong) return;
    const isNowLiked = await toggleLikeSong(currentSong);
    setIsLiked(isNowLiked);
  };

  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        isPlaying,
        isBuffering,
        position,
        duration,
        queue,
        queueIndex,
        repeatMode,
        isShuffle,
        isLiked,
        lyrics,
        activeLyricIndex,
        isPlayerModalOpen,
        isQueueModalOpen,
        sleepTimerRemaining,
        error,
        playSong,
        playRadio,
        togglePlayPause,
        seekTo,
        nextSong,
        previousSong,
        toggleShuffle,
        toggleRepeat,
        addToQueue,
        playNext,
        removeFromQueue,
        clearQueue,
        toggleLikeCurrentSong,
        openPlayerModal: () => setIsPlayerModalOpen(true),
        closePlayerModal: () => setIsPlayerModalOpen(false),
        openQueueModal: () => setIsQueueModalOpen(true),
        closeQueueModal: () => setIsQueueModalOpen(false),
        setSleepTimer: (min) => setSleepTimerRemaining(min),
      }}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
}
