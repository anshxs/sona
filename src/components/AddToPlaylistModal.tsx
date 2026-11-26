import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Playlist, Song } from '@/types/music';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';
import {
  addSongToPlaylist,
  createUserPlaylist,
  getUserPlaylists,
} from '@/services/storage';

interface Props {
  visible: boolean;
  song: Song | null;
  onClose: () => void;
}

export function AddToPlaylistModal({ visible, song, onClose }: Props) {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    if (visible) {
      getUserPlaylists().then((res) => {
        setPlaylists(res);
        setIsCreating(false);
        setNewTitle('');
      });
    }
  }, [visible]);

  if (!song) return null;

  const handleSelectPlaylist = async (playlistId: string) => {
    await addSongToPlaylist(playlistId, song);
    onClose();
  };

  const handleCreateAndAdd = async () => {
    if (!newTitle.trim()) return;
    const newPl = await createUserPlaylist(newTitle.trim());
    await addSongToPlaylist(newPl.id, song);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.card} onPress={(e) => e.stopPropagation()}>
          <View style={styles.header}>
            <Text style={styles.title}>Add to Playlist</Text>
            <Pressable onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={20} color="#94A3B8" />
            </Pressable>
          </View>

          <Text style={styles.songSubtext} numberOfLines={1}>
            {song.title} - {song.artist}
          </Text>

          {isCreating ? (
            <View style={styles.createBox}>
              <TextInput
                value={newTitle}
                onChangeText={setNewTitle}
                placeholder="Playlist name..."
                placeholderTextColor="#64748B"
                style={styles.input}
                autoFocus
              />
              <View style={styles.createActions}>
                <Pressable
                  onPress={() => setIsCreating(false)}
                  style={styles.cancelBtn}>
                  <Text style={styles.cancelText}>Cancel</Text>
                </Pressable>
                <Pressable
                  onPress={handleCreateAndAdd}
                  style={styles.confirmBtn}>
                  <Text style={styles.confirmText}>Create & Add</Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <Pressable
              style={styles.newPlaylistBtn}
              onPress={() => setIsCreating(true)}>
              <Ionicons name="add-circle" size={24} color={EchoColors.primary} />
              <Text style={styles.newPlaylistText}>New Playlist</Text>
            </Pressable>
          )}

          <FlatList
            data={playlists}
            keyExtractor={(item) => item.id}
            style={styles.list}
            renderItem={({ item }) => (
              <Pressable
                style={styles.playlistItem}
                onPress={() => handleSelectPlaylist(item.id)}>
                <Ionicons name="musical-notes" size={20} color={EchoColors.primary} />
                <View style={styles.itemInfo}>
                  <Text style={styles.playlistName} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.songCount}>
                    {item.songs.length} song{item.songs.length !== 1 ? 's' : ''}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#64748B" />
              </Pressable>
            )}
            ListEmptyComponent={
              !isCreating ? (
                <Text style={styles.emptyText}>No custom playlists yet</Text>
              ) : undefined
            }
          />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    maxHeight: '75%',
    backgroundColor: 'rgba(20, 20, 26, 0.96)',
    borderRadius: EchoRadii.dialog,
    padding: 20,
    borderWidth: 1,
    borderColor: EchoColors.glassBorder,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 4,
  },
  songSubtext: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 4,
    marginBottom: 16,
  },
  newPlaylistBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: EchoRadii.card,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: EchoColors.glassBorder,
  },
  newPlaylistText: {
    color: EchoColors.primary,
    fontSize: 15,
    fontWeight: '700',
  },
  createBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: EchoRadii.card,
    padding: 12,
    marginBottom: 12,
  },
  input: {
    backgroundColor: EchoColors.surface,
    borderRadius: EchoRadii.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#FFFFFF',
    fontSize: 14,
    borderWidth: 1,
    borderColor: EchoColors.glassBorder,
  },
  createActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 10,
  },
  cancelBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  cancelText: {
    color: EchoColors.textSecondary,
    fontSize: 14,
  },
  confirmBtn: {
    backgroundColor: EchoColors.primary,
    borderRadius: EchoRadii.pill,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  confirmText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  list: {
    marginTop: 4,
  },
  playlistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: EchoRadii.sm,
    marginBottom: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  playlistName: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  songCount: {
    color: EchoColors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  emptyText: {
    color: '#64748B',
    textAlign: 'center',
    marginVertical: 16,
    fontSize: 14,
  },
});
