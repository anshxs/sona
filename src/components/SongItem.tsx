import { EchoColors, EchoRadii } from '@/constants/echoTheme';
import { usePlayer } from '@/context/PlayerContext';
import { Song } from '@/types/music';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useState } from 'react';
import {
  Modal,
  Pressable,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { AddToPlaylistModal } from './AddToPlaylistModal';

interface Props {
  song: Song;
  queueContext?: Song[];
  index?: number;
  showIndex?: boolean;
}

export function SongItem({ song, queueContext, index, showIndex = false }: Props) {
  const {
    currentSong,
    isPlaying,
    playSong,
    playNext,
    addToQueue,
    isLiked,
    toggleLikeCurrentSong,
  } = usePlayer();

  const [showMenu, setShowMenu] = useState(false);
  const [showAddToPlaylist, setShowAddToPlaylist] = useState(false);

  const isCurrent = currentSong?.ytid === song.ytid;
  const isThisLiked = isCurrent ? isLiked : false;

  const handlePlay = () => {
    playSong(song, queueContext);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        title: `${song.title} - ${song.artist}`,
        message: `Listen to ${song.title} by ${song.artist} on Echo Music: https://youtu.be/${song.ytid}`,
      });
    } catch { }
  };

  // Subtitle with bullet separator: "The Weeknd • 03:20"
  const subtitle = [song.artist, song.durationFormatted].filter(Boolean).join(' • ');

  return (
    <>
      <Pressable
        style={[styles.container, isCurrent && styles.activeContainer]}
        onPress={handlePlay}
        android_ripple={{ color: 'rgba(255, 255, 255, 0.08)' }}>

        {/* Optional Index */}
        {showIndex && index !== undefined && (
          <View style={styles.indexBox}>
            {isCurrent && isPlaying ? (
              <Ionicons name="volume-high" size={16} color={EchoColors.primary} />
            ) : (
              <Text style={[styles.indexNumber, isCurrent && styles.activeText]}>
                {index + 1}
              </Text>
            )}
          </View>
        )}

        {/* Thumbnail with rounded corners and active play overlay */}
        <View style={styles.thumbWrapper}>
          <Image
            source={{ uri: song.image }}
            style={styles.thumbnail}
            contentFit="cover"
            transition={200}
          />
          {isCurrent && isPlaying && (
            <View style={styles.playingOverlay}>
              <Ionicons name="volume-high" size={16} color="#FFFFFF" />
            </View>
          )}
        </View>

        {/* Metadata */}
        <View style={styles.metaCol}>
          <Text
            style={[styles.title, isCurrent && styles.activeText]}
            numberOfLines={1}>
            {song.title}
          </Text>
          <View style={styles.subRow}>
            {isThisLiked && (
              <Ionicons
                name="heart"
                size={12}
                color={EchoColors.primary}
                style={styles.inlineBadge}
              />
            )}
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          </View>
        </View>

        {/* 3-dots Menu Button */}
        <Pressable
          onPress={(e) => {
            e.stopPropagation();
            setShowMenu(true);
          }}
          hitSlop={12}
          style={styles.menuBtn}>
          <Ionicons
            name="ellipsis-vertical"
            size={18}
            color={EchoColors.textMuted}
          />
        </Pressable>
      </Pressable>

      {/* Echo Liquid Glass Action Sheet */}
      <Modal
        visible={showMenu}
        transparent
        animationType="fade"
        onRequestClose={() => setShowMenu(false)}>
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setShowMenu(false)}>
          <View style={styles.actionSheet}>
            <View style={styles.dragHandle} />

            {/* Track Info in Sheet */}
            <View style={styles.sheetHeader}>
              <Image source={{ uri: song.image }} style={styles.sheetThumb} />
              <View style={styles.sheetMeta}>
                <Text style={styles.sheetTitle} numberOfLines={1}>
                  {song.title}
                </Text>
                <Text style={styles.sheetArtist} numberOfLines={1}>
                  {song.artist}
                </Text>
              </View>
            </View>

            <View style={styles.sheetDivider} />

            {/* Menu Options */}
            <Pressable
              style={styles.sheetItem}
              onPress={() => {
                setShowMenu(false);
                playNext(song);
              }}>
              <Ionicons name="play-forward-outline" size={22} color="#FFFFFF" />
              <Text style={styles.sheetItemText}>Play Next</Text>
            </Pressable>

            <Pressable
              style={styles.sheetItem}
              onPress={() => {
                setShowMenu(false);
                addToQueue(song);
              }}>
              <Ionicons name="list-outline" size={22} color="#FFFFFF" />
              <Text style={styles.sheetItemText}>Add to Queue</Text>
            </Pressable>

            <Pressable
              style={styles.sheetItem}
              onPress={() => {
                setShowMenu(false);
                setShowAddToPlaylist(true);
              }}>
              <Ionicons name="add-circle-outline" size={22} color="#FFFFFF" />
              <Text style={styles.sheetItemText}>Add to Playlist</Text>
            </Pressable>

            {isCurrent && (
              <Pressable
                style={styles.sheetItem}
                onPress={() => {
                  setShowMenu(false);
                  toggleLikeCurrentSong();
                }}>
                <Ionicons
                  name={isLiked ? 'heart' : 'heart-outline'}
                  size={22}
                  color={isLiked ? EchoColors.primary : '#FFFFFF'}
                />
                <Text style={styles.sheetItemText}>
                  {isLiked ? 'Remove from Liked' : 'Like Song'}
                </Text>
              </Pressable>
            )}

            <Pressable
              style={styles.sheetItem}
              onPress={() => {
                setShowMenu(false);
                handleShare();
              }}>
              <Ionicons name="share-social-outline" size={22} color="#FFFFFF" />
              <Text style={styles.sheetItemText}>Share Track</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>

      {/* Add To Playlist Dialog */}
      <AddToPlaylistModal
        visible={showAddToPlaylist}
        song={song}
        onClose={() => setShowAddToPlaylist(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: EchoRadii.md,
    marginBottom: 4,
  },
  activeContainer: {
    backgroundColor: 'rgba(237, 85, 100, 0.12)',
  },
  indexBox: {
    width: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  indexNumber: {
    color: EchoColors.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  thumbWrapper: {
    position: 'relative',
    width: 48,
    height: 48,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: EchoColors.surface,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  playingOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(237, 85, 100, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaCol: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  title: {
    color: EchoColors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  inlineBadge: {
    marginRight: 4,
  },
  subtitle: {
    color: EchoColors.textSecondary,
    fontSize: 12,
  },
  activeText: {
    color: EchoColors.primary,
    fontWeight: '700',
  },
  menuBtn: {
    padding: 8,
    marginLeft: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'flex-end',
  },
  actionSheet: {
    backgroundColor: 'rgba(20, 20, 26, 0.96)',
    borderTopLeftRadius: EchoRadii.dialog,
    borderTopRightRadius: EchoRadii.dialog,
    borderWidth: 1,
    borderColor: EchoColors.glassBorder,
    padding: 20,
    paddingBottom: 38,
  },
  dragHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    alignSelf: 'center',
    marginBottom: 16,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sheetThumb: {
    width: 46,
    height: 46,
    borderRadius: 10,
    backgroundColor: EchoColors.surface,
  },
  sheetMeta: {
    flex: 1,
    marginLeft: 14,
  },
  sheetTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  sheetArtist: {
    color: EchoColors.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  sheetDivider: {
    height: 1,
    backgroundColor: EchoColors.glassBorder,
    marginVertical: 14,
  },
  sheetItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 12,
  },
  sheetItemText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
