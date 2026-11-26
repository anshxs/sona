import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { AlbumDetail, ArtistDetail, SearchResultItem, Song } from '@/types/music';
import { getSearchSuggestions, searchEchoMusic } from '@/services/api';
import {
  addSearchHistory,
  getSearchHistory,
  removeSearchHistory,
} from '@/services/storage';
import { usePlayer } from '@/context/PlayerContext';
import { SongItem } from '@/components/SongItem';
import { ArtistDetailModal } from '@/components/ArtistDetailModal';
import { AlbumDetailModal } from '@/components/AlbumDetailModal';
import { GenreBrowseModal } from '@/components/GenreBrowseModal';
import {
  echoSimilarArtistSections,
  getAlbumDetail,
  getArtistDetail,
} from '@/database/data';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const FILTER_CATEGORIES = ['All', 'Songs', 'Artists', 'Albums', 'Playlists'];

const EXPLORE_CATEGORIES = [
  { label: 'Chill & Relax', query: 'Chill Hindi English acoustic relax', icon: 'leaf-outline', colors: ['#059669', '#10B981'] as [string, string] },
  { label: 'High Energy', query: 'High energy dance gym workout', icon: 'flash-outline', colors: ['#D97706', '#F59E0B'] as [string, string] },
  { label: 'Deep Focus', query: 'Lofi deep focus study instrumental', icon: 'disc-outline', colors: ['#4F46E5', '#6366F1'] as [string, string] },
  { label: 'Workout & Gym', query: 'Workout motivation hype beast mode', icon: 'barbell-outline', colors: ['#0D9488', '#14B8A6'] as [string, string] },
  { label: 'Romantic Hits', query: 'Romantic love songs Arijit Taylor', icon: 'heart-outline', colors: ['#DC2626', '#EF4444'] as [string, string] },
  { label: 'Party & Club', query: 'Club party hits dance pop', icon: 'sparkles-outline', colors: ['#DB2777', '#EC4899'] as [string, string] },
  { label: 'Bollywood Hits', query: 'Bollywood top 50 Hindi new release', icon: 'musical-note-outline', colors: ['#EA580C', '#F97316'] as [string, string] },
  { label: 'Global Pop', query: 'Global top pop hits billboard', icon: 'globe-outline', colors: ['#0284C7', '#06B6D4'] as [string, string] },
  { label: 'Rock Classics', query: 'Classic rock stadium anthems Queen Coldplay', icon: 'guitar-outline', colors: ['#9333EA', '#A855F7'] as [string, string] },
  { label: 'Lo-Fi Study', query: 'Lofi girl chill beats study relaxing', icon: 'headset-outline', colors: ['#7C3AED', '#8B5CF6'] as [string, string] },
];

export function EchoSearchScreen() {
  const { playSong } = usePlayer();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Search Results
  const [topResult, setTopResult] = useState<SearchResultItem | undefined>(undefined);
  const [allResults, setAllResults] = useState<SearchResultItem[]>([]);
  const [songs, setSongs] = useState<Song[]>([]);

  // Modals
  const [selectedArtistDetail, setSelectedArtistDetail] = useState<ArtistDetail | null>(null);
  const [selectedAlbumDetail, setSelectedAlbumDetail] = useState<AlbumDetail | null>(null);
  const [selectedGenreName, setSelectedGenreName] = useState<string | null>(null);

  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    getSearchHistory().then(setHistory);
  }, []);

  const handleQueryChange = (text: string) => {
    setQuery(text);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    if (text.trim().length > 1) {
      debounceTimer.current = setTimeout(async () => {
        const suggs = await getSearchSuggestions(text);
        setSuggestions(suggs);
      }, 250);
    } else {
      setSuggestions([]);
    }
  };

  const executeSearch = async (searchQuery: string) => {
    const trimmed = searchQuery.trim();
    if (!trimmed) return;

    Keyboard.dismiss();
    setQuery(trimmed);
    setSuggestions([]);
    setIsLoading(true);
    setHasSearched(true);

    await addSearchHistory(trimmed);
    getSearchHistory().then(setHistory);

    const { topResult: tResult, results, songs: songList } = await searchEchoMusic(trimmed);

    setTopResult(tResult);
    setAllResults(results);
    setSongs(songList);
    setIsLoading(false);
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    setTopResult(undefined);
    setAllResults([]);
    setSongs([]);
    setHasSearched(false);
  };

  const handleRemoveHistory = async (term: string) => {
    await removeSearchHistory(term);
    setHistory((prev) => prev.filter((h) => h !== term));
  };

  const handleArtistClick = (artistItem: SearchResultItem) => {
    const detail = getArtistDetail(artistItem.title);
    setSelectedArtistDetail(detail);
  };

  const handleAlbumClick = (albumItem: SearchResultItem) => {
    const detail = getAlbumDetail(albumItem.title);
    setSelectedAlbumDetail(detail);
  };

  // Filtered lists based on category
  const artistsList = [
    ...(topResult?.type === 'artist' ? [topResult] : []),
    ...allResults.filter((r) => r.type === 'artist'),
  ].filter((v, idx, arr) => arr.findIndex((x) => x.title === v.title) === idx);

  const albumsList = allResults.filter((r) => r.type === 'album');
  const playlistsList = allResults.filter((r) => r.type === 'playlist');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Top Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Search</Text>

        {/* Glass Search Input */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={EchoColors.textMuted} />
          <TextInput
            value={query}
            onChangeText={handleQueryChange}
            onSubmitEditing={() => executeSearch(query)}
            placeholder="Search tracks, artists, albums..."
            placeholderTextColor={EchoColors.textMuted}
            style={styles.searchInput}
            returnKeyType="search"
            autoCapitalize="none"
          />
          {query.length > 0 && (
            <Pressable onPress={handleClear} style={styles.clearBtn} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={EchoColors.textMuted} />
            </Pressable>
          )}
        </View>

        {/* Filter Categories Chips (Shown when has searched) */}
        {hasSearched && (
          <View style={styles.categoriesRow}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContent}>
              {FILTER_CATEGORIES.map((cat) => {
                const isSelected = selectedFilter === cat;
                return (
                  <Pressable
                    key={cat}
                    style={[styles.filterChip, isSelected && styles.activeFilterChip]}
                    onPress={() => setSelectedFilter(cat)}>
                    <Text style={[styles.filterChipText, isSelected && styles.activeFilterChipText]}>
                      {cat}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        )}
      </View>

      {/* Real-time suggestions dropdown */}
      {suggestions.length > 0 && query.length > 0 && (
        <View style={styles.suggestionsBox}>
          {suggestions.map((sugg, idx) => (
            <Pressable
              key={`sugg_${idx}`}
              style={styles.suggestionRow}
              onPress={() => executeSearch(sugg)}>
              <Ionicons name="search-outline" size={16} color={EchoColors.textMuted} />
              <Text style={styles.suggestionText} numberOfLines={1}>
                {sugg}
              </Text>
              <Ionicons name="arrow-back-outline" size={16} color={EchoColors.textMuted} style={{ transform: [{ rotate: '45deg' }] }} />
            </Pressable>
          ))}
        </View>
      )}

      {/* Main Content Area */}
      {isLoading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={EchoColors.primary} />
          <Text style={styles.loadingText}>Searching Echo Music...</Text>
        </View>
      ) : hasSearched ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.resultsScroll}>
          
          {/* Top Result Artist Card (When filter is 'All' or 'Artists') */}
          {(selectedFilter === 'All' || selectedFilter === 'Artists') && topResult?.type === 'artist' && (
            <Pressable
              style={styles.topArtistCard}
              onPress={() => handleArtistClick(topResult)}>
              <View style={styles.artistAvatarRow}>
                <Image
                  source={{ uri: topResult.image }}
                  style={styles.artistAvatarLarge}
                  contentFit="cover"
                />
                <View style={styles.artistMetaCol}>
                  <View style={styles.topResultPill}>
                    <Text style={styles.topResultPillText}>TOP ARTIST</Text>
                  </View>
                  <Text style={styles.artistHeroName} numberOfLines={1}>
                    {topResult.title}
                  </Text>
                  <Text style={styles.artistHeroSub} numberOfLines={1}>
                    {topResult.subtitle}
                  </Text>
                </View>

                {/* Direct Radio Play */}
                <Pressable
                  style={styles.heroPlayCircle}
                  onPress={(e) => {
                    e.stopPropagation();
                    if (topResult.topSongs && topResult.topSongs.length > 0) {
                      playSong(topResult.topSongs[0], topResult.topSongs);
                    }
                  }}>
                  <Ionicons name="play" size={18} color="#FFFFFF" style={{ marginLeft: 2 }} />
                </Pressable>
              </View>

              {/* Artist's Top Tracks Preview */}
              {topResult.topSongs && topResult.topSongs.length > 0 && (
                <View style={styles.artistTracksPreview}>
                  <Text style={styles.previewTitle}>Top Songs</Text>
                  {topResult.topSongs.slice(0, 3).map((song, idx) => (
                    <SongItem
                      key={`artist_top_${song.ytid}_${idx}`}
                      song={song}
                      queueContext={topResult.topSongs}
                      index={idx}
                    />
                  ))}
                </View>
              )}
            </Pressable>
          )}

          {/* Artists List (When filter is 'Artists' or 'All' with other artists) */}
          {selectedFilter === 'Artists' && (
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Artists</Text>
              {artistsList.length === 0 ? (
                <Text style={styles.emptyFilterText}>No artists found for &quot;{query}&quot;</Text>
              ) : (
                artistsList.map((artist, idx) => (
                  <Pressable
                    key={`artist_item_${idx}`}
                    style={styles.artistRow}
                    onPress={() => handleArtistClick(artist)}>
                    <Image
                      source={{ uri: artist.image }}
                      style={styles.artistAvatarSmall}
                      contentFit="cover"
                    />
                    <View style={styles.artistRowMeta}>
                      <Text style={styles.artistRowTitle}>{artist.title}</Text>
                      <Text style={styles.artistRowSub}>{artist.subtitle}</Text>
                    </View>
                    <Pressable
                      style={styles.radioChip}
                      onPress={(e) => {
                        e.stopPropagation();
                        handleArtistClick(artist);
                      }}>
                      <Ionicons name="play" size={14} color="#FFFFFF" />
                    </Pressable>
                  </Pressable>
                ))
              )}
            </View>
          )}

          {/* Albums List (When filter is 'Albums') */}
          {selectedFilter === 'Albums' && (
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Albums</Text>
              {albumsList.length === 0 ? (
                <Text style={styles.emptyFilterText}>No albums found for &quot;{query}&quot;</Text>
              ) : (
                albumsList.map((album, idx) => (
                  <Pressable
                    key={`album_item_${idx}`}
                    style={styles.albumRow}
                    onPress={() => handleAlbumClick(album)}>
                    <Image source={{ uri: album.image }} style={styles.albumThumb} />
                    <View style={styles.albumMeta}>
                      <Text style={styles.albumTitle} numberOfLines={1}>{album.title}</Text>
                      <Text style={styles.albumSub} numberOfLines={1}>{album.subtitle}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={EchoColors.textMuted} />
                  </Pressable>
                ))
              )}
            </View>
          )}

          {/* Playlists List (When filter is 'Playlists') */}
          {selectedFilter === 'Playlists' && (
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Playlists</Text>
              {playlistsList.length === 0 ? (
                <Text style={styles.emptyFilterText}>No playlists found for &quot;{query}&quot;</Text>
              ) : (
                playlistsList.map((pl, idx) => (
                  <View key={`pl_item_${idx}`} style={styles.albumRow}>
                    <Image source={{ uri: pl.image }} style={styles.albumThumb} />
                    <View style={styles.albumMeta}>
                      <Text style={styles.albumTitle} numberOfLines={1}>{pl.title}</Text>
                      <Text style={styles.albumSub} numberOfLines={1}>{pl.subtitle}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={EchoColors.textMuted} />
                  </View>
                ))
              )}
            </View>
          )}

          {/* Songs List (When filter is 'All' or 'Songs') */}
          {(selectedFilter === 'All' || selectedFilter === 'Songs') && (
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Songs</Text>
              {songs.length === 0 ? (
                <Text style={styles.emptyFilterText}>No songs found</Text>
              ) : (
                songs.map((song, index) => (
                  <SongItem
                    key={`search_${song.ytid}_${index}`}
                    song={song}
                    queueContext={songs}
                    index={index}
                  />
                ))
              )}
            </View>
          )}

          <View style={{ height: 40 }} />
        </ScrollView>
      ) : (
        /* IDLE / CATEGORIES & EXPLORE STATE (MATCHING ECHO MUSIC) */
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.idleContainer}>
          
          {/* Recent Searches */}
          {history.length > 0 && (
            <View style={styles.idleSection}>
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.idleSectionTitle}>Recent searches</Text>
              </View>

              <View style={styles.historyChipsRow}>
                {history.map((term) => (
                  <View key={term} style={styles.historyChip}>
                    <Pressable onPress={() => executeSearch(term)} style={styles.historyChipTouch}>
                      <Ionicons name="time-outline" size={14} color={EchoColors.textMuted} />
                      <Text style={styles.historyChipText}>{term}</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => handleRemoveHistory(term)}
                      hitSlop={6}
                      style={styles.historyRemoveBtn}>
                      <Ionicons name="close" size={14} color={EchoColors.textMuted} />
                    </Pressable>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Trending Artists Horizontal Row */}
          <View style={styles.idleSection}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.idleSectionTitle}>Top artists</Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.trendingArtistsScroll}>
              {echoSimilarArtistSections.map((sec) => (
                <Pressable
                  key={`trend_artist_${sec.id}`}
                  style={styles.trendingArtistCard}
                  onPress={() => {
                    const detail = getArtistDetail(sec.artistName);
                    setSelectedArtistDetail(detail);
                  }}>
                  <Image
                    source={{ uri: sec.avatar }}
                    style={styles.trendingArtistAvatar}
                    contentFit="cover"
                  />
                  <Text style={styles.trendingArtistName} numberOfLines={1}>
                    {sec.artistName}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          {/* Explore Categories & Genres (2-Column Grid of Vibrant Cards) */}
          <View style={styles.idleSection}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.idleSectionTitle}>Browse categories</Text>
            </View>

            <View style={styles.categoriesGrid}>
              {EXPLORE_CATEGORIES.map((cat, idx) => (
                <Pressable
                  key={`cat_card_${idx}`}
                  style={styles.categoryCard}
                  onPress={() => setSelectedGenreName(cat.label)}>
                  <LinearGradient
                    colors={cat.colors}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.categoryCardGradient}>
                    <Ionicons name={cat.icon as any} size={22} color="#FFFFFF" style={styles.catIcon} />
                    <Text style={styles.categoryCardTitle} numberOfLines={2}>
                      {cat.label}
                    </Text>
                  </LinearGradient>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={{ height: 60 }} />
        </ScrollView>
      )}

      {/* Artist Detail Modal */}
      <ArtistDetailModal
        visible={!!selectedArtistDetail}
        artist={selectedArtistDetail}
        onClose={() => setSelectedArtistDetail(null)}
        onSelectAlbum={(alb) => {
          setSelectedAlbumDetail(alb);
        }}
        onSelectArtist={(name) => {
          setSelectedArtistDetail(getArtistDetail(name));
        }}
      />

      {/* Album Detail Modal */}
      <AlbumDetailModal
        visible={!!selectedAlbumDetail}
        album={selectedAlbumDetail}
        onClose={() => setSelectedAlbumDetail(null)}
        onSelectArtist={(name) => {
          setSelectedAlbumDetail(null);
          setSelectedArtistDetail(getArtistDetail(name));
        }}
      />

      {/* Genre & Mood Browse Modal (Echo Music YouTubeBrowseScreen) */}
      <GenreBrowseModal
        visible={!!selectedGenreName}
        genreName={selectedGenreName}
        onClose={() => setSelectedGenreName(null)}
        onSelectAlbum={(alb) => setSelectedAlbumDetail(alb)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0B0B0E',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 10,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: EchoRadii.pill,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
    marginLeft: 10,
  },
  clearBtn: {
    padding: 4,
  },
  categoriesRow: {
    marginTop: 12,
    marginBottom: 4,
  },
  categoriesContent: {
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: EchoRadii.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  activeFilterChip: {
    backgroundColor: EchoColors.primary,
    borderColor: EchoColors.primary,
  },
  filterChipText: {
    color: EchoColors.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  activeFilterChipText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  suggestionsBox: {
    position: 'absolute',
    top: 115,
    left: 16,
    right: 16,
    backgroundColor: 'rgba(20, 20, 26, 0.98)',
    borderRadius: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    zIndex: 999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
  },
  suggestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  suggestionText: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: EchoColors.textMuted,
    fontSize: 14,
    marginTop: 12,
  },
  resultsScroll: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  topArtistCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: 20,
  },
  artistAvatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  artistAvatarLarge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: EchoColors.primary,
  },
  artistMetaCol: {
    flex: 1,
    marginLeft: 14,
  },
  topResultPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(237, 85, 100, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: EchoRadii.pill,
    marginBottom: 4,
  },
  topResultPillText: {
    color: EchoColors.primary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  artistHeroName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  artistHeroSub: {
    color: EchoColors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  heroPlayCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: EchoColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  artistTracksPreview: {
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
  },
  previewTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
  },
  sectionContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.4,
    marginBottom: 12,
  },
  emptyFilterText: {
    color: EchoColors.textMuted,
    fontSize: 14,
    marginVertical: 12,
  },
  artistRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  artistAvatarSmall: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  artistRowMeta: {
    flex: 1,
    marginLeft: 12,
  },
  artistRowTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  artistRowSub: {
    color: EchoColors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  radioChip: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  albumRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  albumThumb: {
    width: 50,
    height: 50,
    borderRadius: 8,
  },
  albumMeta: {
    flex: 1,
    marginLeft: 12,
  },
  albumTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  albumSub: {
    color: EchoColors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  idleContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  idleSection: {
    marginBottom: 26,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  idleSectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  historyChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  historyChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: EchoRadii.pill,
    paddingLeft: 12,
    paddingRight: 8,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  historyChipTouch: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  historyChipText: {
    color: '#FFFFFF',
    fontSize: 13,
  },
  historyRemoveBtn: {
    marginLeft: 6,
    padding: 2,
  },
  trendingArtistsScroll: {
    gap: 16,
  },
  trendingArtistCard: {
    alignItems: 'center',
    width: 76,
  },
  trendingArtistAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  trendingArtistName: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 6,
    textAlign: 'center',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  categoryCard: {
    width: (SCREEN_WIDTH - 42) / 2,
    height: 90,
    borderRadius: 14,
    overflow: 'hidden',
  },
  categoryCardGradient: {
    flex: 1,
    padding: 14,
    justifyContent: 'space-between',
  },
  catIcon: {
    alignSelf: 'flex-end',
    opacity: 0.9,
  },
  categoryCardTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
});
