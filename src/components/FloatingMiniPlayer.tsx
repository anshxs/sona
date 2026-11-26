import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { usePlayer } from '@/context/PlayerContext';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';

export function FloatingMiniPlayer() {
  const {
    currentSong,
    isPlaying,
    isBuffering,
    position,
    duration,
    togglePlayPause,
    nextSong,
    isLiked,
    toggleLikeCurrentSong,
    openPlayerModal,
  } = usePlayer();

  if (!currentSong) return null;

  const progressPercent = duration > 0 ? Math.min(1, Math.max(0, position / duration)) * 100 : 0;

  return (
    <View style={styles.wrapper}>
      <Pressable style={styles.card} onPress={openPlayerModal}>
        <BlurView intensity={70} tint="dark" style={styles.blurBackground}>
          {/* Subtle Progress Line at bottom */}
          <View style={styles.progressBarBg}>
            <View
              style={[
                styles.progressBarFill,
                { width: `${progressPercent}%` },
              ]}
            />
          </View>

          <View style={styles.contentRow}>
            {/* Artwork with smooth rounded corners */}
            <Image
              source={{ uri: currentSong.image }}
              style={styles.artwork}
              contentFit="cover"
              transition={200}
            />

            {/* Song Meta */}
            <View style={styles.metaCol}>
              <Text style={styles.title} numberOfLines={1}>
                {currentSong.title}
              </Text>
              <Text style={styles.artist} numberOfLines={1}>
                {currentSong.artist}
              </Text>
            </View>

            {/* Quick Actions */}
            <View style={styles.actionsRow}>
              <Pressable
                onPress={(e) => {
                  e.stopPropagation();
                  toggleLikeCurrentSong();
                }}
                hitSlop={8}
                style={styles.iconBtn}>
                <Ionicons
                  name={isLiked ? 'heart' : 'heart-outline'}
                  size={20}
                  color={isLiked ? EchoColors.primary : EchoColors.textSecondary}
                />
              </Pressable>

              <Pressable
                onPress={(e) => {
                  e.stopPropagation();
                  togglePlayPause();
                }}
                hitSlop={8}
                style={styles.playBtn}>
                {isBuffering ? (
                  <ActivityIndicator size="small" color={EchoColors.primary} />
                ) : (
                  <Ionicons
                    name={isPlaying ? 'pause' : 'play'}
                    size={22}
                    color="#FFFFFF"
                    style={{ marginLeft: isPlaying ? 0 : 2 }}
                  />
                )}
              </Pressable>

              <Pressable
                onPress={(e) => {
                  e.stopPropagation();
                  nextSong();
                }}
                hitSlop={8}
                style={styles.iconBtn}>
                <Ionicons
                  name="play-skip-forward"
                  size={20}
                  color={EchoColors.textSecondary}
                />
              </Pressable>
            </View>
          </View>
        </BlurView>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  card: {
    borderRadius: EchoRadii.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: EchoColors.glassBorder,
    backgroundColor: 'rgba(20, 20, 26, 0.65)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  blurBackground: {
    width: '100%',
  },
  progressBarBg: {
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    width: '100%',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: EchoColors.primary,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  artwork: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: EchoColors.surface,
  },
  metaCol: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
    justifyContent: 'center',
  },
  title: {
    color: EchoColors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  artist: {
    color: EchoColors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconBtn: {
    padding: 6,
  },
  playBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
