import React, { useState } from 'react';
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
import { AlbumDetail, ArtistDetail, Song } from '@/types/music';
import { usePlayer } from '@/context/PlayerContext';
import { SongItem } from '@/components/SongItem';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';

interface Props {
  visible: boolean;
  artist: ArtistDetail | null;
  onClose: () => void;
  onSelectAlbum?: (album: AlbumDetail) => void;
  onSelectArtist?: (artistName: string) => void;
}

export function ArtistDetailModal({
  visible,
  artist,
  onClose,
  onSelectAlbum,
  onSelectArtist,
}: Props) {
  const { playSong } = usePlayer();
  const [isFollowing, setIsFollowing] = useState(false);

  if (!artist) return null;

  const handlePlayAll = () => {
    if (artist.topSongs.length > 0) {
      playSong(artist.topSongs[0], artist.topSongs);
    }
  };

  const handleShuffle = () => {
    if (artist.topSongs.length > 0) {
      const shuffled = [...artist.topSongs].sort(() => Math.random() - 0.5);
      playSong(shuffled[0], shuffled);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        {/* Top App Bar */}
        <View style={styles.topBar}>
          <Pressable style={styles.iconBtn} onPress={onClose} hitSlop={10}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </Pressable>
          <Text style={styles.topBarTitle} numberOfLines={1}>
            {artist.name}
          </Text>
          <Pressable
            style={styles.iconBtn}
            onPress={() => setIsFollowing((prev) => !prev)}
            hitSlop={10}>
            <Ionicons
              name={isFollowing ? 'heart' : 'heart-outline'}
              size={24}
              color={isFollowing ? EchoColors.primary : '#FFFFFF'}
            />
          </Pressable>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          
          {/* Artist Hero Banner */}
          <View style={styles.heroSection}>
            <View style={styles.avatarWrap}>
              <Image
                source={{ uri: artist.avatar }}
                style={styles.avatarImg}
                contentFit="cover"
                transition={250}
              />
              <LinearGradient
                colors={['transparent', 'rgba(11, 11, 14, 0.4)']}
                style={StyleSheet.absoluteFill}
              />
            </View>

            <Text style={styles.artistName} numberOfLines={2}>
              {artist.name}
            </Text>

            <View style={styles.badgeRow}>
              <View style={styles.verifiedBadge}>
                <Ionicons name="checkmark-circle" size={14} color={EchoColors.primary} />
                <Text style={styles.verifiedText}>OFFICIAL ARTIST</Text>
              </View>
              {artist.subscribers ? (
                <Text style={styles.subscribersText}>{artist.subscribers}</Text>
              ) : null}
            </View>

            {/* Action Buttons Row: Play, Shuffle, Radio */}
            <View style={styles.actionRow}>
              <Pressable style={styles.playButton} onPress={handlePlayAll}>
                <Ionicons name="play" size={20} color="#FFFFFF" style={{ marginRight: 6 }} />
                <Text style={styles.playButtonText}>Play</Text>
              </Pressable>

              <Pressable style={styles.actionIconBtn} onPress={handleShuffle}>
                <Ionicons name="shuffle" size={20} color="#FFFFFF" />
              </Pressable>

              <Pressable style={styles.actionIconBtn} onPress={handlePlayAll}>
                <Ionicons name="radio" size={20} color={EchoColors.primary} />
              </Pressable>
            </View>
          </View>

          {/* Top Songs Section */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Top tracks</Text>
            <Pressable onPress={handlePlayAll} hitSlop={8}>
              <Text style={styles.seeAllText}>Play all</Text>
            </Pressable>
          </View>

          <View style={styles.songsList}>
            {artist.topSongs.map((song: Song, index: number) => (
              <View key={`artist_song_${song.ytid}_${index}`} style={styles.songRowWrap}>
                <Text style={styles.rankNumber}>{index + 1}</Text>
                <View style={{ flex: 1 }}>
                  <SongItem
                    song={song}
                    queueContext={artist.topSongs}
                    index={index}
                  />
                </View>
              </View>
            ))}
          </View>

          {/* Albums Section (if available) */}
          {artist.albums && artist.albums.length > 0 ? (
            <View style={styles.subSection}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Albums & Singles</Text>
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.albumsScroll}>
                {artist.albums.map((album, idx) => (
                  <Pressable
                    key={`album_${album.id}_${idx}`}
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
                    <Text style={styles.albumYear}>
                      {album.year || 'Album'}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          ) : null}

          {/* Similar Artists Section (if available) */}
          {artist.similarArtists && artist.similarArtists.length > 0 ? (
            <View style={styles.subSection}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Fans also like</Text>
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.similarArtistsScroll}>
                {artist.similarArtists.map((sim, idx) => (
                  <Pressable
                    key={`sim_${sim.id}_${idx}`}
                    style={styles.simArtistCard}
                    onPress={() => onSelectArtist?.(sim.name)}>
                    <Image
                      source={{ uri: sim.avatar }}
                      style={styles.simAvatar}
                      contentFit="cover"
                    />
                    <Text style={styles.simArtistName} numberOfLines={1}>
                      {sim.name}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          ) : null}

          <View style={{ height: 60 }} />
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0B0B0E',
  },
  topBar: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  topBarTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 12,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  avatarWrap: {
    width: 140,
    height: 140,
    borderRadius: 70,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: EchoColors.primary,
    marginBottom: 16,
    shadowColor: EchoColors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  artistName: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 6,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  verifiedText: {
    color: EchoColors.primary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  subscribersText: {
    color: EchoColors.textMuted,
    fontSize: 12,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 20,
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: EchoColors.primary,
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: EchoRadii.pill,
    shadowColor: EchoColors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  playButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  actionIconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  seeAllText: {
    color: EchoColors.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  songsList: {
    paddingHorizontal: 10,
  },
  songRowWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rankNumber: {
    color: EchoColors.textMuted,
    fontSize: 15,
    fontWeight: '700',
    width: 22,
    textAlign: 'center',
    marginLeft: 6,
  },
  subSection: {
    marginTop: 10,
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
    borderRadius: 14,
    backgroundColor: EchoColors.surface,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  albumTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 8,
  },
  albumYear: {
    color: EchoColors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  similarArtistsScroll: {
    paddingHorizontal: 16,
    gap: 16,
  },
  simArtistCard: {
    width: 90,
    alignItems: 'center',
  },
  simAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  simArtistName: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 6,
    textAlign: 'center',
  },
});
