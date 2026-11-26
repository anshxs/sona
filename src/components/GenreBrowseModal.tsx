import React from 'react';
import {
  Modal,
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
import { AlbumDetail, Playlist } from '@/types/music';
import { CommunityPlaylist, getGenreBrowseData } from '@/database/data';
import { usePlayer } from '@/context/PlayerContext';
import { SongItem } from '@/components/SongItem';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';

interface Props {
  visible: boolean;
  genreName: string | null;
  onClose: () => void;
  onSelectPlaylist?: (playlist: Playlist) => void;
  onSelectAlbum?: (album: AlbumDetail) => void;
}

export function GenreBrowseModal({
  visible,
  genreName,
  onClose,
  onSelectPlaylist,
  onSelectAlbum,
}: Props) {
  const { playSong } = usePlayer();

  if (!visible || !genreName) return null;

  const data = getGenreBrowseData(genreName);

  const handlePlayAll = () => {
    if (data.topSongs.length > 0) {
      playSong(data.topSongs[0], data.topSongs);
    }
  };

  const handleShuffle = () => {
    if (data.topSongs.length > 0) {
      const shuffled = [...data.topSongs].sort(() => Math.random() - 0.5);
      playSong(shuffled[0], shuffled);
    }
  };

  const handleOpenCommunity = (item: CommunityPlaylist) => {
    onSelectPlaylist?.({
      id: item.id,
      title: item.title,
      description: `Curated by ${item.author}`,
      image: item.thumbnails[0] || item.songs[0]?.image,
      songs: item.songs,
    });
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      onRequestClose={onClose}>
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        {/* Top App Bar matching Echo Music */}
        <View style={styles.appBar}>
          <Pressable onPress={onClose} style={styles.backButton} hitSlop={10}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </Pressable>
          <Text style={styles.appBarTitle} numberOfLines={1}>
            {data.title}
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Hero Banner with Accent Gradient */}
          <View style={styles.heroBanner}>
            <LinearGradient
              colors={[data.color, 'rgba(11, 11, 14, 0.95)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={StyleSheet.absoluteFill}
            />

            <View style={styles.heroContent}>
              <View style={[styles.iconPill, { backgroundColor: 'rgba(255, 255, 255, 0.15)' }]}>
                <Ionicons name={data.icon as any} size={28} color="#FFFFFF" />
              </View>

              <Text style={styles.heroTitle}>{data.title}</Text>
              <Text style={styles.heroSubtitle}>{data.description}</Text>

              {/* Action Buttons: Play All & Shuffle */}
              <View style={styles.actionButtonsRow}>
                <Pressable style={styles.playAllButton} onPress={handlePlayAll}>
                  <Ionicons name="play" size={18} color="#0B0B0E" style={{ marginLeft: 2 }} />
                  <Text style={styles.playAllText}>Play All</Text>
                </Pressable>

                <Pressable style={styles.shuffleButton} onPress={handleShuffle}>
                  <Ionicons name="shuffle" size={18} color="#FFFFFF" />
                  <Text style={styles.shuffleText}>Shuffle</Text>
                </Pressable>
              </View>
            </View>
          </View>

          {/* Section 1: Curated Playlists */}
          {data.playlists.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Featured Playlists</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.playlistsScroll}>
                {data.playlists.map((playlist) => (
                  <Pressable
                    key={`gen_pl_${playlist.id}`}
                    style={styles.playlistCard}
                    onPress={() => handleOpenCommunity(playlist)}>
                    {/* 4-Image Quad Box */}
                    <View style={styles.quadBox}>
                      <View style={styles.quadRow}>
                        <Image
                          source={{ uri: playlist.thumbnails[0] || playlist.songs[0]?.image }}
                          style={styles.quadQuarter}
                          contentFit="cover"
                        />
                        <Image
                          source={{ uri: playlist.thumbnails[1] || playlist.songs[1]?.image }}
                          style={styles.quadQuarter}
                          contentFit="cover"
                        />
                      </View>
                      <View style={styles.quadRow}>
                        <Image
                          source={{ uri: playlist.thumbnails[2] || playlist.songs[2]?.image }}
                          style={styles.quadQuarter}
                          contentFit="cover"
                        />
                        <Image
                          source={{ uri: playlist.thumbnails[3] || playlist.songs[3]?.image }}
                          style={styles.quadQuarter}
                          contentFit="cover"
                        />
                      </View>

                      <Pressable
                        style={styles.floatingPlayCircle}
                        onPress={(e) => {
                          e.stopPropagation();
                          if (playlist.songs.length > 0) {
                            playSong(playlist.songs[0], playlist.songs);
                          }
                        }}>
                        <Ionicons name="play" size={16} color="#0B0B0E" style={{ marginLeft: 2 }} />
                      </Pressable>
                    </View>

                    <Text style={styles.playlistTitle} numberOfLines={1}>
                      {playlist.title}
                    </Text>
                    <Text style={styles.playlistAuthor} numberOfLines={1}>
                      {playlist.author}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          )}

          {/* Section 2: Top Tracks */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Top Tracks</Text>
            <View style={styles.tracksList}>
              {data.topSongs.map((song, idx) => (
                <SongItem
                  key={`gen_track_${song.ytid}_${idx}`}
                  song={song}
                  queueContext={data.topSongs}
                  index={idx}
                />
              ))}
            </View>
          </View>

          {/* Section 3: Albums */}
          {data.albums.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Essential Albums</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.albumsScroll}>
                {data.albums.map((album) => (
                  <Pressable
                    key={`gen_alb_${album.id}`}
                    style={styles.albumCard}
                    onPress={() => onSelectAlbum?.(album)}>
                    <Image
                      source={{ uri: album.image }}
                      style={styles.albumCover}
                      contentFit="cover"
                    />
                    <Text style={styles.albumTitle} numberOfLines={1}>
                      {album.title}
                    </Text>
                    <Text style={styles.albumSubtitle} numberOfLines={1}>
                      {album.artist} • {album.year}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: EchoColors.background,
  },
  appBar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: EchoColors.background,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appBarTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  heroBanner: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 28,
    position: 'relative',
    overflow: 'hidden',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  heroContent: {
    zIndex: 1,
  },
  iconPill: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.75)',
    marginTop: 6,
    lineHeight: 20,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 20,
  },
  playAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 6,
  },
  playAllText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0B0B0E',
  },
  shuffleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  shuffleText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  section: {
    marginTop: 28,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  playlistsScroll: {
    paddingHorizontal: 16,
    gap: 14,
  },
  playlistCard: {
    width: 150,
  },
  quadBox: {
    width: 150,
    height: 150,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  quadRow: {
    flexDirection: 'row',
    width: 150,
    height: 75,
  },
  quadQuarter: {
    width: 75,
    height: 75,
  },
  floatingPlayCircle: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playlistTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  playlistAuthor: {
    color: EchoColors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  tracksList: {
    paddingHorizontal: 8,
  },
  albumsScroll: {
    paddingHorizontal: 16,
    gap: 14,
  },
  albumCard: {
    width: 140,
  },
  albumCover: {
    width: 140,
    height: 140,
    borderRadius: EchoRadii.card,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  albumTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
  },
  albumSubtitle: {
    color: EchoColors.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
});
