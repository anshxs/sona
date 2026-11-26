import React, { useState } from 'react';
import {
  Dimensions,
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
import { AlbumDetail, Song } from '@/types/music';
import { usePlayer } from '@/context/PlayerContext';
import { SongItem } from '@/components/SongItem';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const ALBUM_COVER_SIZE = Math.min(SCREEN_WIDTH - 80, 240);

interface Props {
  visible: boolean;
  album: AlbumDetail | null;
  onClose: () => void;
  onSelectArtist?: (artistName: string) => void;
}

export function AlbumDetailModal({ visible, album, onClose, onSelectArtist }: Props) {
  const { playSong } = usePlayer();
  const [isBookmarked, setIsBookmarked] = useState(false);

  if (!album) return null;

  const handlePlayAll = () => {
    if (album.songs.length > 0) {
      playSong(album.songs[0], album.songs);
    }
  };

  const handleShuffle = () => {
    if (album.songs.length > 0) {
      const shuffled = [...album.songs].sort(() => Math.random() - 0.5);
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
            {album.title}
          </Text>
          <Pressable
            style={styles.iconBtn}
            onPress={() => setIsBookmarked((prev) => !prev)}
            hitSlop={10}>
            <Ionicons
              name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
              size={24}
              color={isBookmarked ? EchoColors.primary : '#FFFFFF'}
            />
          </Pressable>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          
          {/* Album Hero Header */}
          <View style={styles.heroSection}>
            <View style={styles.coverWrap}>
              <Image
                source={{ uri: album.image }}
                style={styles.coverImg}
                contentFit="cover"
                transition={250}
              />
              <LinearGradient
                colors={['transparent', 'rgba(11, 11, 14, 0.3)']}
                style={StyleSheet.absoluteFill}
              />
            </View>

            <Text style={styles.albumTitle} numberOfLines={2}>
              {album.title}
            </Text>

            <Pressable
              onPress={() => onSelectArtist?.(album.artist)}
              hitSlop={8}
              style={styles.artistRow}>
              <Text style={styles.artistName}>{album.artist}</Text>
              <Ionicons name="chevron-forward" size={14} color={EchoColors.primary} />
            </Pressable>

            <Text style={styles.metaText}>
              {album.year ? `${album.year} • ` : ''}
              {`${album.songs.length} tracks`}
            </Text>

            {/* Action Buttons Row */}
            <View style={styles.actionRow}>
              <Pressable style={styles.playButton} onPress={handlePlayAll}>
                <Ionicons name="play" size={20} color="#FFFFFF" style={{ marginRight: 6 }} />
                <Text style={styles.playButtonText}>Play</Text>
              </Pressable>

              <Pressable style={styles.actionIconBtn} onPress={handleShuffle}>
                <Ionicons name="shuffle" size={20} color="#FFFFFF" />
              </Pressable>
            </View>
          </View>

          {/* Track List */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Tracks</Text>
            <Text style={styles.trackCountText}>{album.songs.length} songs</Text>
          </View>

          <View style={styles.songsList}>
            {album.songs.map((song: Song, index: number) => (
              <View key={`album_song_${song.ytid}_${index}`} style={styles.songRowWrap}>
                <Text style={styles.trackNum}>{index + 1}</Text>
                <View style={{ flex: 1 }}>
                  <SongItem
                    song={song}
                    queueContext={album.songs}
                    index={index}
                  />
                </View>
              </View>
            ))}
          </View>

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
  coverWrap: {
    width: ALBUM_COVER_SIZE,
    height: ALBUM_COVER_SIZE,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
  },
  coverImg: {
    width: '100%',
    height: '100%',
  },
  albumTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -0.4,
  },
  artistRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  artistName: {
    color: EchoColors.primary,
    fontSize: 15,
    fontWeight: '700',
  },
  metaText: {
    color: EchoColors.textMuted,
    fontSize: 13,
    marginTop: 4,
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
    paddingHorizontal: 32,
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
    marginTop: 20,
    marginBottom: 8,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  trackCountText: {
    color: EchoColors.textMuted,
    fontSize: 13,
  },
  songsList: {
    paddingHorizontal: 10,
  },
  songRowWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trackNum: {
    color: EchoColors.textMuted,
    fontSize: 14,
    fontWeight: '700',
    width: 22,
    textAlign: 'center',
    marginLeft: 6,
  },
});
