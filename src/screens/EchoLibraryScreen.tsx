import React, { useCallback, useEffect, useState } from 'react';
import {
  Modal,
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
import { Playlist, Song } from '@/types/music';
import {
  createUserPlaylist,
  deleteUserPlaylist,
  getLikedSongs,
  getRecentlyPlayed,
  getUserPlaylists,
} from '@/services/storage';
import { PlaylistDetailModal } from '@/components/PlaylistDetailModal';
import { SongItem } from '@/components/SongItem';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';

const LIBRARY_TABS = ['Playlists', 'Songs', 'Artists', 'History'];

interface Props {
  onOpenSettings?: () => void;
}

export function EchoLibraryScreen({ onOpenSettings }: Props) {
  const [likedSongs, setLikedSongs] = useState<Song[]>([]);
  const [recentSongs, setRecentSongs] = useState<Song[]>([]);
  const [userPlaylists, setUserPlaylists] = useState<Playlist[]>([]);
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const [selectedFilter, setSelectedFilter] = useState('Playlists');
  const [showNewModal, setShowNewModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const loadData = useCallback(async () => {
    const [liked, recent, custom] = await Promise.all([
      getLikedSongs(),
      getRecentlyPlayed(),
      getUserPlaylists(),
    ]);
    setLikedSongs(liked);
    setRecentSongs(recent);
    setUserPlaylists(custom);
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([getLikedSongs(), getRecentlyPlayed(), getUserPlaylists()]).then(
      ([liked, recent, custom]) => {
        if (active) {
          setLikedSongs(liked);
          setRecentSongs(recent);
          setUserPlaylists(custom);
        }
      }
    );
    return () => {
      active = false;
    };
  }, []);

  const handleCreatePlaylist = async () => {
    if (!newTitle.trim()) return;
    await createUserPlaylist(newTitle.trim());
    setNewTitle('');
    setShowNewModal(false);
    loadData();
  };

  const handleDeletePlaylist = async (id: string) => {
    await deleteUserPlaylist(id);
    loadData();
  };

  const openLikedSongs = () => {
    setSelectedPlaylist({
      id: 'liked_echo',
      title: 'Liked Songs',
      description: 'Your favorite tracks in one place',
      image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500&auto=format&fit=crop',
      songs: likedSongs,
    });
  };

  const openHistory = () => {
    setSelectedPlaylist({
      id: 'history_echo',
      title: 'Listening History',
      description: 'Songs you recently enjoyed on Echo',
      image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500&auto=format&fit=crop',
      songs: recentSongs,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Library</Text>
          <View style={styles.headerActions}>
            <Pressable
              onPress={() => setShowNewModal(true)}
              style={styles.addBtn}
              hitSlop={8}>
              <Ionicons name="add" size={24} color="#FFFFFF" />
            </Pressable>
            {onOpenSettings && (
              <Pressable
                onPress={onOpenSettings}
                style={styles.addBtn}
                hitSlop={8}>
                <Ionicons name="settings-outline" size={22} color="#FFFFFF" />
              </Pressable>
            )}
          </View>
        </View>

        {/* Filter Pills */}
        <View style={styles.tabsRow}>
          {LIBRARY_TABS.map((tab) => {
            const isSelected = selectedFilter === tab;
            return (
              <Pressable
                key={tab}
                style={[styles.tabChip, isSelected && styles.activeTabChip]}
                onPress={() => setSelectedFilter(tab)}>
                <Text
                  style={[
                    styles.tabChipText,
                    isSelected && styles.activeTabChipText,
                  ]}>
                  {tab}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Liked Songs Tile (Shown under Playlists) */}
        {selectedFilter === 'Playlists' && (
          <Pressable style={styles.likedHeroCard} onPress={openLikedSongs}>
            <LinearGradient
              colors={['#ED5564', '#9333EA']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.likedIconCircle}>
              <Ionicons name="heart" size={28} color="#FFFFFF" />
            </LinearGradient>
            <View style={styles.likedMeta}>
              <Text style={styles.likedTitle}>Liked Songs</Text>
              <Text style={styles.likedSubtitle}>
                {likedSongs.length} track{likedSongs.length !== 1 ? 's' : ''} saved
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={EchoColors.textMuted} />
          </Pressable>
        )}

        {/* History Tile (Shown under Playlists) */}
        {selectedFilter === 'Playlists' && (
          <Pressable style={styles.libraryRowTile} onPress={openHistory}>
            <View style={[styles.tileIconCircle, { backgroundColor: 'rgba(59, 130, 246, 0.2)' }]}>
              <Ionicons name="time" size={22} color="#3B82F6" />
            </View>
            <View style={styles.likedMeta}>
              <Text style={styles.likedTitle}>Listening History</Text>
              <Text style={styles.likedSubtitle}>
                {recentSongs.length} track{recentSongs.length !== 1 ? 's' : ''} recently played
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={EchoColors.textMuted} />
          </Pressable>
        )}

        {/* User Playlists */}
        {selectedFilter === 'Playlists' && (
          <View style={styles.playlistsSection}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeading}>Your Playlists</Text>
              <Text style={styles.sectionSubCount}>({userPlaylists.length})</Text>
            </View>

            {userPlaylists.length === 0 ? (
              <View style={styles.emptyCard}>
                <Ionicons name="folder-open-outline" size={40} color={EchoColors.textMuted} />
                <Text style={styles.emptyTitle}>No custom playlists yet</Text>
                <Text style={styles.emptySub}>Create your own collections and mixes</Text>
                <Pressable
                  style={styles.createBtn}
                  onPress={() => setShowNewModal(true)}>
                  <Text style={styles.createBtnText}>Create Playlist</Text>
                </Pressable>
              </View>
            ) : (
              <View style={styles.playlistsList}>
                {userPlaylists.map((pl) => (
                  <Pressable
                    key={pl.id}
                    style={styles.playlistRow}
                    onPress={() => setSelectedPlaylist(pl)}>
                    <Image source={{ uri: pl.image }} style={styles.plThumb} />
                    <View style={styles.plMeta}>
                      <Text style={styles.plTitle} numberOfLines={1}>
                        {pl.title}
                      </Text>
                      <Text style={styles.plSub}>
                        {pl.songs.length} track{pl.songs.length !== 1 ? 's' : ''}
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={EchoColors.textMuted} />
                  </Pressable>
                ))}
              </View>
            )}
          </View>
        )}

        {/* Songs Tab */}
        {selectedFilter === 'Songs' && (
          <View style={styles.playlistsSection}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeading}>All Songs</Text>
              <Text style={styles.sectionSubCount}>({likedSongs.length + recentSongs.length})</Text>
            </View>
            <View style={{ gap: 4 }}>
              {[...likedSongs, ...recentSongs].map((song, idx) => (
                <SongItem
                  key={`song_${song.ytid}_${idx}`}
                  song={song}
                  queueContext={[...likedSongs, ...recentSongs]}
                  index={idx}
                />
              ))}
            </View>
          </View>
        )}

        {/* Artists Tab */}
        {selectedFilter === 'Artists' && (
          <View style={styles.playlistsSection}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeading}>Artists</Text>
            </View>
            <View style={{ gap: 8 }}>
              {Array.from(new Set([...likedSongs, ...recentSongs].map((s) => s.artist))).map(
                (artistName, idx) => (
                  <View key={`artist_${artistName}_${idx}`} style={styles.playlistRow}>
                    <View style={[styles.plThumb, { borderRadius: 24, alignItems: 'center', justifyContent: 'center' }]}>
                      <Ionicons name="person" size={20} color={EchoColors.primary} />
                    </View>
                    <View style={styles.plMeta}>
                      <Text style={styles.plTitle}>{artistName}</Text>
                      <Text style={styles.plSub}>Artist in your library</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={EchoColors.textMuted} />
                  </View>
                )
              )}
            </View>
          </View>
        )}

        {/* History Tab */}
        {selectedFilter === 'History' && (
          <View style={styles.playlistsSection}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionHeading}>Recently Played</Text>
              <Text style={styles.sectionSubCount}>({recentSongs.length})</Text>
            </View>
            <View style={{ gap: 4 }}>
              {recentSongs.map((song, idx) => (
                <SongItem
                  key={`hist_${song.ytid}_${idx}`}
                  song={song}
                  queueContext={recentSongs}
                  index={idx}
                />
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Create Dialog */}
      <Modal
        visible={showNewModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowNewModal(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setShowNewModal(false)}>
          <Pressable style={styles.dialogCard} onPress={(e) => e.stopPropagation()}>
            <Text style={styles.dialogTitle}>New Playlist</Text>
            <TextInput
              value={newTitle}
              onChangeText={setNewTitle}
              placeholder="Give your playlist a name..."
              placeholderTextColor={EchoColors.textMuted}
              style={styles.dialogInput}
              autoFocus
            />
            <View style={styles.dialogActions}>
              <Pressable onPress={() => setShowNewModal(false)} style={styles.cancelBtn}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </Pressable>
              <Pressable onPress={handleCreatePlaylist} style={styles.confirmBtn}>
                <Text style={styles.confirmBtnText}>Create</Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Playlist Detail Modal */}
      <PlaylistDetailModal
        visible={!!selectedPlaylist}
        playlist={selectedPlaylist}
        onClose={() => {
          setSelectedPlaylist(null);
          loadData();
        }}
        onDelete={handleDeletePlaylist}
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
    paddingHorizontal: 20,
    paddingBottom: 130,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  addBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabsRow: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: 10,
  },
  tabChip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: EchoRadii.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  activeTabChip: {
    backgroundColor: EchoColors.primary,
    borderColor: EchoColors.primary,
  },
  tabChipText: {
    color: EchoColors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  activeTabChipText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  likedHeroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: EchoRadii.card,
    padding: 12,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  likedIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  libraryRowTile: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: EchoRadii.card,
    padding: 12,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  tileIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  likedMeta: {
    flex: 1,
    marginLeft: 14,
  },
  likedTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  likedSubtitle: {
    color: EchoColors.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  playlistsSection: {
    marginTop: 18,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginBottom: 10,
  },
  sectionHeading: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  sectionSubCount: {
    color: EchoColors.textMuted,
    fontSize: 13,
  },
  emptyCard: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 36,
    gap: 8,
  },
  emptyTitle: {
    color: EchoColors.textSecondary,
    fontSize: 15,
    fontWeight: '700',
  },
  emptySub: {
    color: EchoColors.textMuted,
    fontSize: 12,
  },
  createBtn: {
    marginTop: 8,
    backgroundColor: EchoColors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: EchoRadii.pill,
  },
  createBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  playlistsList: {
    gap: 8,
  },
  playlistRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: EchoRadii.card,
    padding: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  plThumb: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: EchoColors.surface,
  },
  plMeta: {
    flex: 1,
    marginLeft: 12,
  },
  plTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  plSub: {
    color: EchoColors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  dialogCard: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#141418',
    borderRadius: EchoRadii.dialog,
    padding: 22,
    borderWidth: 1,
    borderColor: EchoColors.glassBorder,
  },
  dialogTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 14,
  },
  dialogInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#FFFFFF',
    fontSize: 15,
  },
  dialogActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 18,
  },
  cancelBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  cancelBtnText: {
    color: EchoColors.textMuted,
    fontSize: 14,
  },
  confirmBtn: {
    backgroundColor: EchoColors.primary,
    borderRadius: EchoRadii.pill,
    paddingVertical: 8,
    paddingHorizontal: 18,
  },
  confirmBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});
