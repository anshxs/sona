import React, { useEffect, useMemo, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import {
  CommunityPlaylist,
  echoCommunityPlaylists,
  echoHeroCarouselItems,
  echoMoodsAndGenres,
  echoSimilarArtistSections,
  echoSpeedDialSongs,
  getArtistDetail,
  HeroCarouselItem,
  initialFeaturedSongs,
} from '@/database/data';
import { usePlayer } from '@/context/PlayerContext';
import { AlbumDetail, ArtistDetail, Playlist, Song } from '@/types/music';
import { getRecentlyPlayed } from '@/services/storage';
import { SongItem } from '@/components/SongItem';
import { PlaylistDetailModal } from '@/components/PlaylistDetailModal';
import { ArtistDetailModal } from '@/components/ArtistDetailModal';
import { AlbumDetailModal } from '@/components/AlbumDetailModal';
import { GenreBrowseModal } from '@/components/GenreBrowseModal';
import { MoodAndGenresModal } from '@/components/MoodAndGenresModal';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HERO_CARD_WIDTH = Math.min(SCREEN_WIDTH - 32, 380);
const MOOD_BUTTON_HEIGHT = 48;

interface Props {
  onOpenSettings: () => void;
  onNavigateSearch: () => void;
  onNavigateFlow: () => void;
}

const FILTER_CHIPS = ['All', 'Energize', 'Relax', 'Workout', 'Commute', 'Focus', 'Podcasts'];

export function EchoHomeScreen({ onOpenSettings, onNavigateSearch, onNavigateFlow }: Props) {
  const { playSong, currentSong, isPlaying } = usePlayer();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [recentSongs, setRecentSongs] = useState<Song[]>([]);
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const [selectedArtist, setSelectedArtist] = useState<ArtistDetail | null>(null);
  const [selectedAlbum, setSelectedAlbum] = useState<AlbumDetail | null>(null);
  const [selectedGenreName, setSelectedGenreName] = useState<string | null>(null);
  const [isMoodsModalOpen, setIsMoodsModalOpen] = useState(false);
  const [bookmarkedPlaylists, setBookmarkedPlaylists] = useState<Record<string, boolean>>({});

  const toggleBookmark = (id: string) => {
    setBookmarkedPlaylists((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Sort community playlists dynamically based on user recent listening history
  const sortedCommunityPlaylists = useMemo(() => {
    if (!recentSongs || recentSongs.length === 0) return echoCommunityPlaylists;

    const recentArtists = recentSongs.map((s) => s.artist.toLowerCase());

    return [...echoCommunityPlaylists].sort((a, b) => {
      const aScore = a.songs.reduce((acc, song) => {
        const songArtist = song.artist.toLowerCase();
        const matches = recentArtists.filter(
          (ra) => songArtist.includes(ra) || ra.includes(songArtist)
        ).length;
        return acc + matches;
      }, 0);

      const bScore = b.songs.reduce((acc, song) => {
        const songArtist = song.artist.toLowerCase();
        const matches = recentArtists.filter(
          (ra) => songArtist.includes(ra) || ra.includes(songArtist)
        ).length;
        return acc + matches;
      }, 0);

      return bScore - aScore;
    });
  }, [recentSongs]);

  useEffect(() => {
    getRecentlyPlayed().then((saved) => {
      if (saved && saved.length > 0) {
        setRecentSongs(saved);
      } else {
        setRecentSongs(initialFeaturedSongs.slice(0, 6));
      }
    });
  }, []);

  const handleOpenCommunityPlaylist = (item: CommunityPlaylist) => {
    setSelectedPlaylist({
      id: item.id,
      title: item.title,
      description: `Curated by ${item.author}`,
      image: item.thumbnails[0],
      songs: item.songs,
    });
  };

  const handleOpenArtist = (artistName: string) => {
    const detail = getArtistDetail(artistName);
    setSelectedArtist(detail);
  };

  const handleOpenAlbum = (album: AlbumDetail) => {
    setSelectedAlbum(album);
  };

  const handleSurpriseMe = () => {
    const all = [...initialFeaturedSongs, ...echoSpeedDialSongs];
    const random = all[Math.floor(Math.random() * all.length)];
    if (random) {
      playSong(random, all);
    }
  };

  // Reusable Navigation Title component matching Echo Music NavigationTitle.kt
  const renderNavTitle = (
    title: string,
    options?: {
      label?: string;
      thumbnail?: string;
      onPlayAll?: () => void;
      onPress?: () => void;
    }
  ) => {
    return (
      <Pressable
        style={styles.navTitleRow}
        onPress={options?.onPress}
        disabled={!options?.onPress}>
        {options?.thumbnail ? (
          <Image
            source={{ uri: options.thumbnail }}
            style={styles.navTitleAvatar}
            contentFit="cover"
          />
        ) : null}

        <View style={styles.navTitleCol}>
          {options?.label ? (
            <Text style={styles.navTitleLabel}>{options.label.toUpperCase()}</Text>
          ) : null}
          <Text style={styles.navTitleText} numberOfLines={1}>
            {title}
          </Text>
        </View>

        {options?.onPlayAll ? (
          <Pressable
            style={styles.navPlayAllButton}
            onPress={(e) => {
              e.stopPropagation();
              options.onPlayAll?.();
            }}>
            <Ionicons name="play" size={17} color="#FFFFFF" style={{ marginLeft: 2 }} />
          </Pressable>
        ) : null}

        {options?.onPress ? (
          <Ionicons name="chevron-forward" size={18} color={EchoColors.textMuted} />
        ) : null}
      </Pressable>
    );
  };

  // Reusable Horizontal Song Card (Cover + Title + Subtitle) matching YouTubeGridItem in Echo
  const renderHorizontalCard = (song: Song, queue: Song[]) => {
    const isThisCurrent = currentSong?.ytid === song.ytid;
    return (
      <Pressable
        key={`card_${song.ytid}`}
        style={styles.gridCard}
        onPress={() => playSong(song, queue)}>
        <View style={styles.gridCardCoverBox}>
          <Image
            source={{ uri: song.image }}
            style={styles.gridCardCover}
            contentFit="cover"
            transition={200}
          />
          {isThisCurrent && isPlaying ? (
            <View style={styles.gridCardPlayingBadge}>
              <Ionicons name="volume-high" size={15} color="#FFFFFF" />
            </View>
          ) : null}
        </View>
        <Text style={styles.gridCardTitle} numberOfLines={1}>
          {song.title}
        </Text>
        <Text style={styles.gridCardSubtitle} numberOfLines={1}>
          {song.artist}
        </Text>
      </Pressable>
    );
  };

  // Filter-specific curated songs based on selected top chip
  const getFilteredSongs = (filter: string): Song[] => {
    switch (filter) {
      case 'Energize':
      case 'Workout':
        return [
          echoSpeedDialSongs[7], // Starboy
          echoSpeedDialSongs[0], // Uptown Funk
          echoSpeedDialSongs[5], // Numb
          echoSpeedDialSongs[2], // Counting Stars
          echoSimilarArtistSections[1].songs[4], // Can't Feel My Face
        ];
      case 'Relax':
        return [
          echoSimilarArtistSections[3].songs[0], // Yellow
          echoSimilarArtistSections[3].songs[2], // Fix You
          echoSimilarArtistSections[2].songs[3], // cardigan
          echoSimilarArtistSections[0].songs[0], // Kesariya
          echoSpeedDialSongs[4], // Perfect
        ];
      case 'Commute':
        return [
          echoHeroCarouselItems[0].song, // Blinding Lights
          echoSimilarArtistSections[3].songs[1], // Viva La Vida
          echoSpeedDialSongs[3], // Despacito
          echoHeroCarouselItems[2].song, // Shape of You
          echoSpeedDialSongs[1], // Sugar
        ];
      case 'Focus':
        return [
          echoSimilarArtistSections[3].songs[2], // Fix You
          echoSimilarArtistSections[2].songs[3], // cardigan
          echoHeroCarouselItems[1].song, // Yellow
          echoSimilarArtistSections[0].songs[4], // Heeriye
        ];
      case 'Podcasts':
        return [
          {
            ytid: 'podcast_1',
            title: 'The Joe Rogan Experience #2150',
            artist: 'Joe Rogan',
            image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500&auto=format&fit=crop',
            duration: 7200,
            durationFormatted: '02:00:00',
          },
          {
            ytid: 'podcast_2',
            title: 'Huberman Lab: Master Your Focus',
            artist: 'Dr. Andrew Huberman',
            image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500&auto=format&fit=crop',
            duration: 5400,
            durationFormatted: '01:30:00',
          },
          {
            ytid: 'podcast_3',
            title: 'Lex Fridman Podcast #420',
            artist: 'Lex Fridman',
            image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=500&auto=format&fit=crop',
            duration: 8100,
            durationFormatted: '02:15:00',
          },
        ];
      default:
        return initialFeaturedSongs;
    }
  };

  const arijitSection = echoSimilarArtistSections.find((s) => s.id === 'similar_arijit');
  const weekndSection = echoSimilarArtistSections.find((s) => s.id === 'similar_weeknd');
  const taylorSection = echoSimilarArtistSections.find((s) => s.id === 'similar_taylor');
  const coldplaySection = echoSimilarArtistSections.find((s) => s.id === 'similar_coldplay');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        
        {/* Top App Bar (Echo branding + Flow + Search + Settings) */}
        <View style={styles.topAppBar}>
          <View style={styles.logoRow}>
            <Image
              source={require('@/assets/images/echo-logo.png')}
              style={styles.logoIcon}
              contentFit="contain"
            />
            <Text style={styles.brandTitle}>Echo</Text>
          </View>

          <View style={styles.appBarActions}>
            <Pressable
              onPress={onNavigateFlow}
              style={styles.iconButton}
              hitSlop={8}>
              <Ionicons name="swap-vertical" size={20} color={EchoColors.primary} />
            </Pressable>

            <Pressable
              onPress={onNavigateSearch}
              style={styles.iconButton}
              hitSlop={8}>
              <Ionicons name="search" size={20} color="#FFFFFF" />
            </Pressable>

            <Pressable
              onPress={onOpenSettings}
              style={styles.iconButton}
              hitSlop={8}>
              <Ionicons name="settings-outline" size={20} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>

        {/* Chips Row with "Surprise Me" leading shuffle button */}
        <View style={styles.chipsRowContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRowContent}>
            
            {/* Surprise Me Shuffle button */}
            <Pressable
              style={styles.surpriseMeBtn}
              onPress={handleSurpriseMe}
              hitSlop={6}>
              <Ionicons name="shuffle" size={17} color={EchoColors.primary} />
            </Pressable>

            {FILTER_CHIPS.map((chip) => {
              const isSelected = selectedFilter === chip;
              return (
                <Pressable
                  key={chip}
                  style={[
                    styles.filterChip,
                    isSelected && styles.activeFilterChip,
                  ]}
                  onPress={() => setSelectedFilter(chip)}>
                  <Text
                    style={[
                      styles.filterChipText,
                      isSelected && styles.activeFilterChipText,
                    ]}>
                    {chip}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* IF A MOOD FILTER IS ACTIVE (Energize, Relax, Workout, Commute, Focus, Podcasts) */}
        {selectedFilter !== 'All' ? (
          <View style={styles.filteredViewContainer}>
            <View style={styles.filterHeaderRow}>
              <View>
                <Text style={styles.filterHeaderLabel}>CURRENT VIBE</Text>
                <Text style={styles.filterHeaderTitle}>{selectedFilter}</Text>
              </View>
              <Pressable
                style={styles.resetFilterBtn}
                onPress={() => setSelectedFilter('All')}>
                <Text style={styles.resetFilterText}>All Feeds</Text>
                <Ionicons name="close" size={14} color="#FFFFFF" />
              </Pressable>
            </View>

            {renderNavTitle(`${selectedFilter} Mix`, {
              label: 'CURATED FOR YOU',
              onPlayAll: () => {
                const songs = getFilteredSongs(selectedFilter);
                if (songs.length > 0) playSong(songs[0], songs);
              },
            })}

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalCardsScroll}>
              {getFilteredSongs(selectedFilter).map((song) =>
                renderHorizontalCard(song, getFilteredSongs(selectedFilter))
              )}
            </ScrollView>

            <View style={[styles.feedSection, { marginTop: 24 }]}>
              {renderNavTitle('Track List', {
                onPlayAll: () => {
                  const songs = getFilteredSongs(selectedFilter);
                  if (songs.length > 0) playSong(songs[0], songs);
                },
              })}
              <View style={styles.trackList}>
                {getFilteredSongs(selectedFilter).map((song, index) => (
                  <SongItem
                    key={`filter_track_${song.ytid}_${index}`}
                    song={song}
                    queueContext={getFilteredSongs(selectedFilter)}
                    index={index}
                  />
                ))}
              </View>
            </View>
          </View>
        ) : (
          /* DEFAULT FULL ECHO MUSIC HOME FEED */
          <>
            {/* 1. SPEED DIAL (Shortcuts) - 2 Columns of 56dp height tiles (8 tiles total) */}
            <View style={styles.shortcutsSection}>
              <View style={styles.shortcutsGrid}>
                {echoSpeedDialSongs.slice(0, 8).map((song) => {
                  const isThisCurrent = currentSong?.ytid === song.ytid;
                  return (
                    <Pressable
                      key={`shortcut_${song.ytid}`}
                      style={[
                        styles.shortcutTile,
                        isThisCurrent && styles.activeShortcutTile,
                      ]}
                      onPress={() => playSong(song, echoSpeedDialSongs)}>
                      <Image
                        source={{ uri: song.image }}
                        style={styles.shortcutThumb}
                        contentFit="cover"
                      />
                      <Text style={styles.shortcutTitle} numberOfLines={2}>
                        {song.title}
                      </Text>
                      {isThisCurrent && isPlaying ? (
                        <View style={styles.shortcutWave}>
                          <Ionicons name="volume-high" size={16} color={EchoColors.primary} />
                        </View>
                      ) : null}
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* 2. HERO CAROUSEL (Horizontal Centered Hero Cards with Auto Play/Slide) */}
            <View style={styles.heroSection}>
              <FlatList
                horizontal
                pagingEnabled={false}
                showsHorizontalScrollIndicator={false}
                data={echoHeroCarouselItems}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.heroContentList}
                renderItem={({ item }: { item: HeroCarouselItem }) => {
                  const isCurrent = currentSong?.ytid === item.song.ytid;
                  return (
                    <Pressable
                      style={styles.heroCard}
                      onPress={() => playSong(item.song, initialFeaturedSongs)}>
                      <Image
                        source={{ uri: item.song.image }}
                        style={styles.heroImage}
                        contentFit="cover"
                        transition={250}
                      />

                      {/* Dark gradient for text readability */}
                      <LinearGradient
                        colors={[
                          'transparent',
                          'rgba(11, 11, 14, 0.4)',
                          'rgba(11, 11, 14, 0.95)',
                        ]}
                        style={StyleSheet.absoluteFill}
                      />

                      {/* Active playing indicator badge */}
                      {isCurrent && isPlaying ? (
                        <View style={styles.heroPlayingBadge}>
                          <Ionicons name="volume-high" size={16} color="#FFFFFF" />
                        </View>
                      ) : null}

                      {/* Overlay text */}
                      <View style={styles.heroOverlayContent}>
                        <View style={styles.badgePill}>
                          <LinearGradient
                            colors={item.gradientColors}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.badgePillGradient}>
                            <Text style={styles.badgePillText}>{item.badge}</Text>
                          </LinearGradient>
                        </View>

                        <View style={styles.heroTitleRow}>
                          <View style={{ flex: 1, marginRight: 10 }}>
                            <Text style={styles.heroSongTitle} numberOfLines={1}>
                              {item.song.title}
                            </Text>
                            <Text style={styles.heroSongArtist} numberOfLines={1}>
                              {item.song.artist}
                            </Text>
                          </View>

                          <View style={styles.heroPlayCircle}>
                            <Ionicons
                              name={isCurrent && isPlaying ? 'pause' : 'play'}
                              size={20}
                              color="#FFFFFF"
                              style={{ marginLeft: isCurrent && isPlaying ? 0 : 2 }}
                            />
                          </View>
                        </View>
                      </View>
                    </Pressable>
                  );
                }}
              />
            </View>

            {/* 3. KEEP LISTENING / LISTEN AGAIN */}
            {recentSongs.length > 0 ? (
              <View style={styles.feedSection}>
                {renderNavTitle('Keep listening', {
                  label: 'LISTEN AGAIN',
                  onPlayAll: () => playSong(recentSongs[0], recentSongs),
                })}
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalCardsScroll}>
                  {recentSongs.map((song) => renderHorizontalCard(song, recentSongs))}
                </ScrollView>
              </View>
            ) : null}

            {/* 4. SIMILAR TO ARTIST 1: ARIJIT SINGH */}
            {arijitSection ? (
              <View style={styles.feedSection}>
                {renderNavTitle(arijitSection.artistName, {
                  label: 'SIMILAR TO',
                  thumbnail: arijitSection.avatar,
                  onPlayAll: () => playSong(arijitSection.songs[0], arijitSection.songs),
                  onPress: () => handleOpenArtist(arijitSection.artistName),
                })}
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalCardsScroll}>
                  {arijitSection.songs.map((song) =>
                    renderHorizontalCard(song, arijitSection.songs)
                  )}
                </ScrollView>
              </View>
            ) : null}

            {/* 5. MOODS & GENRES (2-Row Horizontal Grid of buttons matching Echo Music) */}
            <View style={styles.feedSection}>
              {renderNavTitle('Moods & genres', {
                onPress: () => setIsMoodsModalOpen(true),
              })}

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.moodsGridScroll}>
                <View style={styles.moodsColumn}>
                  {echoMoodsAndGenres
                    .slice(0, Math.ceil(echoMoodsAndGenres.length / 2))
                    .map((mood) => (
                      <Pressable
                        key={mood.id}
                        style={styles.moodButton}
                        onPress={() => setSelectedGenreName(mood.label)}>
                        <View
                          style={[styles.moodAccentStrip, { backgroundColor: mood.color }]}
                        />
                        <Ionicons
                          name={mood.icon as any}
                          size={15}
                          color={mood.color}
                          style={{ marginRight: 8, marginLeft: 8 }}
                        />
                        <Text style={styles.moodButtonText} numberOfLines={1}>
                          {mood.label}
                        </Text>
                      </Pressable>
                    ))}
                </View>
                <View style={styles.moodsColumn}>
                  {echoMoodsAndGenres
                    .slice(Math.ceil(echoMoodsAndGenres.length / 2))
                    .map((mood) => (
                      <Pressable
                        key={mood.id}
                        style={styles.moodButton}
                        onPress={() => setSelectedGenreName(mood.label)}>
                        <View
                          style={[styles.moodAccentStrip, { backgroundColor: mood.color }]}
                        />
                        <Ionicons
                          name={mood.icon as any}
                          size={15}
                          color={mood.color}
                          style={{ marginRight: 8, marginLeft: 8 }}
                        />
                        <Text style={styles.moodButtonText} numberOfLines={1}>
                          {mood.label}
                        </Text>
                      </Pressable>
                    ))}
                </View>
              </ScrollView>
            </View>

            {/* 6. SIMILAR TO ARTIST 2: THE WEEKND */}
            {weekndSection ? (
              <View style={styles.feedSection}>
                {renderNavTitle(weekndSection.artistName, {
                  label: 'SIMILAR TO',
                  thumbnail: weekndSection.avatar,
                  onPlayAll: () => playSong(weekndSection.songs[0], weekndSection.songs),
                  onPress: () => handleOpenArtist(weekndSection.artistName),
                })}
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalCardsScroll}>
                  {weekndSection.songs.map((song) =>
                    renderHorizontalCard(song, weekndSection.songs)
                  )}
                </ScrollView>
              </View>
            ) : null}

            {/* 7. QUICK PICKS (4-item vertical list) */}
            <View style={styles.feedSection}>
              {renderNavTitle('Quick picks', {
                onPlayAll: () => {
                  if (initialFeaturedSongs.length > 0) {
                    playSong(initialFeaturedSongs[0], initialFeaturedSongs);
                  }
                },
              })}
              <View style={styles.trackList}>
                {initialFeaturedSongs.slice(0, 4).map((song, index) => (
                  <SongItem
                    key={`quick_${song.ytid}_${index}`}
                    song={song}
                    queueContext={initialFeaturedSongs}
                    index={index}
                  />
                ))}
              </View>
            </View>

            {/* 8. SIMILAR TO ARTIST 3: TAYLOR SWIFT */}
            {taylorSection ? (
              <View style={styles.feedSection}>
                {renderNavTitle(taylorSection.artistName, {
                  label: 'SIMILAR TO',
                  thumbnail: taylorSection.avatar,
                  onPlayAll: () => playSong(taylorSection.songs[0], taylorSection.songs),
                  onPress: () => handleOpenArtist(taylorSection.artistName),
                })}
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalCardsScroll}>
                  {taylorSection.songs.map((song) =>
                    renderHorizontalCard(song, taylorSection.songs)
                  )}
                </ScrollView>
              </View>
            ) : null}

            {/* 9. FROM THE COMMUNITY (Exact 320x420 CommunityPlaylistCard from Echo Music) */}
            <View style={styles.feedSection}>
              {renderNavTitle('From the community')}
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={sortedCommunityPlaylists}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.communityScroll}
                renderItem={({ item }) => {
                  const isBookmarked = !!bookmarkedPlaylists[item.id];
                  return (
                    <Pressable
                      style={styles.communityCard}
                      onPress={() => handleOpenCommunityPlaylist(item)}>
                      {/* Top Header: 100x100 4-Quad Image Collage + Title & Author */}
                      <View style={styles.communityCardHeader}>
                        <View style={styles.communityCollageBox}>
                          <View style={styles.communityCollageRow}>
                            <Image
                              source={{ uri: item.thumbnails[0] || item.songs[0]?.image }}
                              style={styles.communityCollageQuarter}
                              contentFit="cover"
                            />
                            <Image
                              source={{ uri: item.thumbnails[1] || item.songs[1]?.image }}
                              style={styles.communityCollageQuarter}
                              contentFit="cover"
                            />
                          </View>
                          <View style={styles.communityCollageRow}>
                            <Image
                              source={{ uri: item.thumbnails[2] || item.songs[2]?.image }}
                              style={styles.communityCollageQuarter}
                              contentFit="cover"
                            />
                            <Image
                              source={{ uri: item.thumbnails[3] || item.songs[3]?.image }}
                              style={styles.communityCollageQuarter}
                              contentFit="cover"
                            />
                          </View>
                        </View>

                        <View style={styles.communityHeaderMeta}>
                          <Text style={styles.communityCardTitle} numberOfLines={2}>
                            {item.title}
                          </Text>
                          <Text style={styles.communityCardAuthor} numberOfLines={1}>
                            {item.author}
                          </Text>
                        </View>
                      </View>

                      {/* 3 Song Preview Rows matching item.songs.take(3) in Echo Music */}
                      <View style={styles.communitySongsList}>
                        {item.songs.slice(0, 3).map((song) => {
                          const isThisCurrent = currentSong?.ytid === song.ytid;
                          return (
                            <Pressable
                              key={`comm_song_${item.id}_${song.ytid}`}
                              style={styles.communitySongRow}
                              onPress={() => playSong(song, item.songs)}>
                              <Image
                                source={{ uri: song.image }}
                                style={styles.communitySongThumb}
                                contentFit="cover"
                              />
                              <View style={styles.communitySongMeta}>
                                <Text
                                  style={[
                                    styles.communitySongTitle,
                                    isThisCurrent && { color: EchoColors.primary },
                                  ]}
                                  numberOfLines={1}>
                                  {song.title}
                                </Text>
                                <Text style={styles.communitySongArtist} numberOfLines={1}>
                                  {song.artist}
                                </Text>
                              </View>

                              {isThisCurrent && isPlaying ? (
                                <View style={styles.communityPlayingBadge}>
                                  <Ionicons name="volume-high" size={15} color={EchoColors.primary} />
                                </View>
                              ) : null}
                            </Pressable>
                          );
                        })}
                      </View>

                      {/* Bottom Action Row: Play (White 48dp circle), Radio, Bookmark */}
                      <View style={styles.communityActionsRow}>
                        <Pressable
                          style={styles.communityPlayButton}
                          onPress={(e) => {
                            e.stopPropagation();
                            if (item.songs.length > 0) {
                              playSong(item.songs[0], item.songs);
                            }
                          }}>
                          <Ionicons name="play" size={24} color="#0B0B0E" style={{ marginLeft: 2 }} />
                        </Pressable>

                        <Pressable
                          style={styles.communityCircleButton}
                          onPress={(e) => {
                            e.stopPropagation();
                            if (item.songs.length > 1) {
                              playSong(item.songs[1], item.songs);
                            } else if (item.songs.length > 0) {
                              playSong(item.songs[0], item.songs);
                            }
                          }}>
                          <Ionicons name="radio" size={22} color="#FFFFFF" />
                        </Pressable>

                        <Pressable
                          style={styles.communityCircleButton}
                          onPress={(e) => {
                            e.stopPropagation();
                            toggleBookmark(item.id);
                          }}>
                          <Ionicons
                            name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                            size={22}
                            color={isBookmarked ? EchoColors.primary : '#FFFFFF'}
                          />
                        </Pressable>
                      </View>
                    </Pressable>
                  );
                }}
              />
            </View>

            {/* 10. SIMILAR TO ARTIST 4: COLDPLAY */}
            {coldplaySection ? (
              <View style={styles.feedSection}>
                {renderNavTitle(coldplaySection.artistName, {
                  label: 'SIMILAR TO',
                  thumbnail: coldplaySection.avatar,
                  onPlayAll: () => playSong(coldplaySection.songs[0], coldplaySection.songs),
                  onPress: () => handleOpenArtist(coldplaySection.artistName),
                })}
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalCardsScroll}>
                  {coldplaySection.songs.map((song) =>
                    renderHorizontalCard(song, coldplaySection.songs)
                  )}
                </ScrollView>
              </View>
            ) : null}

            {/* 11. FORGOTTEN FAVORITES */}
            {recentSongs.length > 4 ? (
              <View style={styles.feedSection}>
                {renderNavTitle('Forgotten favorites', {
                  onPlayAll: () => playSong(recentSongs[4], recentSongs),
                })}
                <View style={styles.trackList}>
                  {recentSongs.slice(4, 8).map((song, index) => (
                    <SongItem
                      key={`fav_${song.ytid}_${index}`}
                      song={song}
                      queueContext={recentSongs}
                      index={index}
                    />
                  ))}
                </View>
              </View>
            ) : null}
          </>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Playlist Detail Modal */}
      <PlaylistDetailModal
        visible={!!selectedPlaylist}
        playlist={selectedPlaylist}
        onClose={() => setSelectedPlaylist(null)}
      />

      {/* Artist Detail Modal */}
      <ArtistDetailModal
        visible={!!selectedArtist}
        artist={selectedArtist}
        onClose={() => setSelectedArtist(null)}
        onSelectAlbum={(alb) => {
          handleOpenAlbum(alb);
        }}
        onSelectArtist={(name) => {
          handleOpenArtist(name);
        }}
      />

      {/* Album Detail Modal */}
      <AlbumDetailModal
        visible={!!selectedAlbum}
        album={selectedAlbum}
        onClose={() => setSelectedAlbum(null)}
        onSelectArtist={(name) => {
          setSelectedAlbum(null);
          handleOpenArtist(name);
        }}
      />

      {/* Genre & Mood Browse Modal (Echo Music YouTubeBrowseScreen) */}
      <GenreBrowseModal
        visible={!!selectedGenreName}
        genreName={selectedGenreName}
        onClose={() => setSelectedGenreName(null)}
        onSelectPlaylist={(pl) => setSelectedPlaylist(pl)}
        onSelectAlbum={(alb) => setSelectedAlbum(alb)}
      />

      {/* Moods & Genres List Modal (Echo Music MoodAndGenresScreen) */}
      <MoodAndGenresModal
        visible={isMoodsModalOpen}
        onClose={() => setIsMoodsModalOpen(false)}
        onSelectGenre={(name) => setSelectedGenreName(name)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0B0B0E',
  },
  scrollContent: {
    paddingBottom: 130, // space for floating player & toolbar
  },
  topAppBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoIcon: {
    width: 28,
    height: 28,
  },
  brandTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  appBarActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  chipsRowContainer: {
    marginVertical: 8,
  },
  chipsRowContent: {
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 8,
  },
  surpriseMeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: EchoRadii.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  activeFilterChip: {
    backgroundColor: EchoColors.primary,
    borderColor: EchoColors.primary,
  },
  filterChipText: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 13,
    fontWeight: '600',
  },
  activeFilterChipText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  filteredViewContainer: {
    paddingHorizontal: 16,
    marginTop: 12,
  },
  filterHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
  },
  filterHeaderLabel: {
    color: EchoColors.primary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  filterHeaderTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 2,
  },
  resetFilterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: EchoRadii.pill,
    gap: 4,
  },
  resetFilterText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  shortcutsSection: {
    paddingHorizontal: 16,
    marginVertical: 10,
  },
  shortcutsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  shortcutTile: {
    width: (SCREEN_WIDTH - 40) / 2,
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    borderRadius: 8,
    overflow: 'hidden',
  },
  activeShortcutTile: {
    backgroundColor: 'rgba(237, 85, 100, 0.2)',
  },
  shortcutThumb: {
    width: 56,
    height: 56,
    backgroundColor: EchoColors.surface,
  },
  shortcutTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginHorizontal: 10,
    lineHeight: 16,
  },
  shortcutWave: {
    marginRight: 8,
  },
  heroSection: {
    marginVertical: 12,
  },
  heroContentList: {
    paddingHorizontal: 16,
    gap: 12,
  },
  heroCard: {
    width: HERO_CARD_WIDTH,
    height: 330,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: EchoColors.surface,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  heroImage: {
    ...StyleSheet.absoluteFill,
  },
  heroPlayingBadge: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: EchoColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroOverlayContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  badgePill: {
    alignSelf: 'flex-start',
    borderRadius: EchoRadii.pill,
    overflow: 'hidden',
    marginBottom: 8,
  },
  badgePillGradient: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgePillText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  heroTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroSongTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  heroSongArtist: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 13,
    marginTop: 2,
  },
  heroPlayCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: EchoColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 6,
  },
  feedSection: {
    marginTop: 22,
  },
  navTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
    gap: 12,
  },
  navTitleAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  navTitleCol: {
    flex: 1,
    justifyContent: 'center',
  },
  navTitleLabel: {
    color: EchoColors.textMuted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  navTitleText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  navPlayAllButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  horizontalCardsScroll: {
    paddingHorizontal: 16,
    gap: 14,
  },
  gridCard: {
    width: 144,
  },
  gridCardCoverBox: {
    width: 144,
    height: 144,
    borderRadius: 14,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: EchoColors.surface,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  gridCardCover: {
    width: 144,
    height: 144,
  },
  gridCardPlayingBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: EchoColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridCardTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 8,
    lineHeight: 17,
  },
  gridCardSubtitle: {
    color: EchoColors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  moodsGridScroll: {
    paddingHorizontal: 16,
    gap: 10,
  },
  moodsColumn: {
    gap: 10,
  },
  moodButton: {
    width: 165,
    height: MOOD_BUTTON_HEIGHT,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    paddingRight: 10,
  },
  moodAccentStrip: {
    width: 4,
    height: MOOD_BUTTON_HEIGHT,
  },
  moodButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  trackList: {
    paddingHorizontal: 12,
  },
  communityScroll: {
    paddingHorizontal: 16,
    gap: 16,
  },
  communityCard: {
    width: 320,
    height: 420,
    backgroundColor: '#1C1C22',
    borderRadius: 28,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  communityCardHeader: {
    flexDirection: 'row',
    padding: 16,
    gap: 14,
    alignItems: 'center',
  },
  communityCollageBox: {
    width: 100,
    height: 100,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  communityCollageRow: {
    flexDirection: 'row',
    width: 100,
    height: 50,
  },
  communityCollageQuarter: {
    width: 50,
    height: 50,
  },
  communityHeaderMeta: {
    flex: 1,
    justifyContent: 'center',
  },
  communityCardTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
  communityCardAuthor: {
    color: EchoColors.textMuted,
    fontSize: 13,
    marginTop: 6,
    fontWeight: '500',
  },
  communitySongsList: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: 'center',
    gap: 8,
  },
  communitySongRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    gap: 12,
    borderRadius: 12,
  },
  communitySongThumb: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  communitySongMeta: {
    flex: 1,
    justifyContent: 'center',
  },
  communitySongTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  communitySongArtist: {
    color: EchoColors.textMuted,
    fontSize: 12,
    marginTop: 3,
  },
  communityPlayingBadge: {
    paddingHorizontal: 6,
  },
  communityActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 8,
  },
  communityPlayButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  communityCircleButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
