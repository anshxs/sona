import React from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { usePlayer } from '@/context/PlayerContext';
import { Playlist } from '@/types/music';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';
import { SongItem } from './SongItem';

interface Props {
  visible: boolean;
  playlist: Playlist | null;
  onClose: () => void;
  onDelete?: (id: string) => void;
}

export function PlaylistDetailModal({ visible, playlist, onClose, onDelete }: Props) {
  const { playSong } = usePlayer();

  if (!playlist) return null;

  const handlePlayAll = () => {
    if (playlist.songs.length > 0) {
      playSong(playlist.songs[0], playlist.songs);
    }
  };

  const handleShufflePlay = () => {
    if (playlist.songs.length > 0) {
      const shuffled = [...playlist.songs].sort(() => Math.random() - 0.5);
      playSong(shuffled[0], shuffled);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        {/* Header Bar */}
        <View style={styles.navBar}>
          <Pressable onPress={onClose} style={styles.backButton}>
            <Ionicons name="chevron-down" size={28} color="#FFFFFF" />
          </Pressable>
          {playlist.isUserCreated && onDelete && (
            <Pressable
              onPress={() => {
                onDelete(playlist.id);
                onClose();
              }}
              style={styles.deleteButton}>
              <Ionicons name="trash-outline" size={22} color="#EF4444" />
            </Pressable>
          )}
        </View>

        <FlatList
          data={playlist.songs}
          keyExtractor={(item, idx) => `${item.ytid}_${idx}`}
          renderItem={({ item, index }) => (
            <SongItem song={item} queueContext={playlist.songs} index={index} />
          )}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.headerComponent}>
              <Image
                source={{ uri: playlist.image }}
                style={styles.bannerArtwork}
                contentFit="cover"
              />
              <Text style={styles.playlistTitle}>{playlist.title}</Text>
              {playlist.description ? (
                <Text style={styles.playlistDesc}>{playlist.description}</Text>
              ) : null}
              <Text style={styles.metaCount}>
                {playlist.songs.length} track{playlist.songs.length !== 1 ? 's' : ''}
              </Text>

              {/* Action Buttons */}
              <View style={styles.actionsRow}>
                <Pressable
                  style={[
                    styles.primaryButton,
                    playlist.songs.length === 0 && styles.disabledButton,
                  ]}
                  onPress={handlePlayAll}
                  disabled={playlist.songs.length === 0}>
                  <Ionicons name="play" size={20} color="#0A0E17" />
                  <Text style={styles.primaryButtonText}>Play</Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.secondaryButton,
                    playlist.songs.length === 0 && styles.disabledButton,
                  ]}
                  onPress={handleShufflePlay}
                  disabled={playlist.songs.length === 0}>
                  <Ionicons name="shuffle" size={20} color="#FFFFFF" />
                  <Text style={styles.secondaryButtonText}>Shuffle</Text>
                </Pressable>
              </View>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="musical-notes-outline" size={48} color="#4B5563" />
              <Text style={styles.emptyText}>No songs in this playlist yet</Text>
            </View>
          }
        />
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: EchoColors.background,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  backButton: {
    padding: 6,
  },
  deleteButton: {
    padding: 6,
  },
  listContent: {
    paddingBottom: 40,
  },
  headerComponent: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  bannerArtwork: {
    width: 180,
    height: 180,
    borderRadius: EchoRadii.card,
    backgroundColor: EchoColors.surface,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: EchoColors.glassBorder,
  },
  playlistTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
  },
  playlistDesc: {
    color: EchoColors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
  },
  metaCount: {
    color: EchoColors.textMuted,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 6,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 18,
    width: '100%',
    justifyContent: 'center',
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: EchoColors.primary,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: EchoRadii.pill,
    gap: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: EchoRadii.pill,
    gap: 8,
    borderWidth: 1,
    borderColor: EchoColors.glassBorder,
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.5,
  },
  emptyContainer: {
    paddingVertical: 48,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  emptyText: {
    color: EchoColors.textMuted,
    fontSize: 15,
  },
});
