import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  Modal,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { usePlayer } from '@/context/PlayerContext';
import { formatSecondsToTime } from '@/services/api';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';
import { SleepTimerModal } from './SleepTimerModal';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const ARTWORK_SIZE = Math.min(SCREEN_WIDTH - 64, 330);

export function EchoPlayerModal() {
  const {
    currentSong,
    isPlaying,
    isBuffering,
    position,
    duration,
    repeatMode,
    isShuffle,
    isLiked,
    lyrics,
    activeLyricIndex,
    isPlayerModalOpen,
    sleepTimerRemaining,
    closePlayerModal,
    openQueueModal,
    togglePlayPause,
    seekTo,
    nextSong,
    previousSong,
    toggleShuffle,
    toggleRepeat,
    toggleLikeCurrentSong,
  } = usePlayer();

  const [showLyrics, setShowLyrics] = useState(false);
  const [showSleepTimerModal, setShowSleepTimerModal] = useState(false);
  const [showDnaModal, setShowDnaModal] = useState(false);
  const lyricsScrollViewRef = useRef<any>(null);

  // Auto-scroll lyrics smoothly when active lyric index advances
  useEffect(() => {
    if (showLyrics && activeLyricIndex >= 0 && lyricsScrollViewRef.current) {
      lyricsScrollViewRef.current.scrollTo({
        y: Math.max(0, activeLyricIndex * 54 - 130),
        animated: true,
      });
    }
  }, [activeLyricIndex, showLyrics]);

  if (!currentSong) return null;

  const progressPercent = duration > 0 ? Math.min(1, Math.max(0, position / duration)) : 0;

  const handleShare = async () => {
    try {
      await Share.share({
        title: `${currentSong.title} by ${currentSong.artist}`,
        message: `Listening to ${currentSong.title} by ${currentSong.artist} on Echo Music! https://youtu.be/${currentSong.ytid}`,
      });
    } catch {}
  };

  const handleSeekTouch = (e: any) => {
    if (duration <= 0) return;
    const { locationX } = e.nativeEvent;
    const barWidth = SCREEN_WIDTH - 48;
    const fraction = Math.max(0, Math.min(1, locationX / barWidth));
    seekTo(fraction * duration);
  };

  return (
    <Modal
      visible={isPlayerModalOpen}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={closePlayerModal}>
      <View style={styles.container}>
        {/* Deep Blurred Dynamic Artwork Backdrop */}
        <Image
          source={{ uri: currentSong.image }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          blurRadius={65}
        />

        {/* Gradient Scrim for Apple Music / Material You deep overlay */}
        <LinearGradient
          colors={[
            'rgba(11, 11, 14, 0.65)',
            'rgba(11, 11, 14, 0.85)',
            '#0B0B0E',
          ]}
          style={StyleSheet.absoluteFill}
        />

        <SafeAreaView style={styles.safeArea}>
          {/* Header */}
          <View style={styles.header}>
            <Pressable onPress={closePlayerModal} style={styles.headerBtn} hitSlop={12}>
              <Ionicons name="chevron-down" size={26} color="#FFFFFF" />
            </Pressable>

            <View style={styles.headerTitleCol}>
              <Text style={styles.headerContext}>PLAYING FROM</Text>
              <Text style={styles.headerSource} numberOfLines={1}>
                {currentSong.isLive ? 'Live Stream' : 'Echo Music'}
              </Text>
            </View>

            <Pressable onPress={openQueueModal} style={styles.headerBtn} hitSlop={12}>
              <Ionicons name="list" size={24} color="#FFFFFF" />
            </Pressable>
          </View>

          {/* Center Visual: Large Album Art OR Synced Lyrics */}
          <View style={styles.centerContainer}>
            {showLyrics ? (
              <View style={styles.lyricsCard}>
                <View style={styles.lyricsCardHeader}>
                  <Text style={styles.lyricsBadge}>SYNCHRONIZED LYRICS</Text>
                  <Pressable
                    onPress={() => setShowLyrics(false)}
                    hitSlop={8}
                    style={styles.closeLyricsBtn}>
                    <Ionicons name="close-circle" size={22} color={EchoColors.textMuted} />
                  </Pressable>
                </View>

                {lyrics.synced && lyrics.synced.length > 0 ? (
                  <ScrollView
                    ref={lyricsScrollViewRef}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.lyricsScroll}>
                    {lyrics.synced.map((line, idx) => {
                      const isActive = idx === activeLyricIndex;
                      return (
                        <Pressable
                          key={idx}
                          onPress={() => seekTo(line.time)}
                          style={[
                            styles.lyricLineBox,
                            isActive && styles.activeLyricLineBox,
                          ]}>
                          <Text
                            style={[
                              styles.lyricLineText,
                              isActive && styles.activeLyricLineText,
                            ]}>
                            {line.text}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </ScrollView>
                ) : lyrics.plain ? (
                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.lyricsScroll}>
                    <Text style={styles.plainLyrics}>{lyrics.plain}</Text>
                  </ScrollView>
                ) : (
                  <View style={styles.noLyricsBox}>
                    <Ionicons name="musical-notes-outline" size={44} color={EchoColors.textMuted} />
                    <Text style={styles.noLyricsText}>No synchronized lyrics found</Text>
                  </View>
                )}
              </View>
            ) : (
              <Pressable
                style={styles.artworkWrapper}
                onPress={() => setShowLyrics(true)}>
                <Image
                  source={{ uri: currentSong.image }}
                  style={styles.artworkImage}
                  contentFit="cover"
                  transition={250}
                />
              </Pressable>
            )}
          </View>

          {/* Song Info Row */}
          <View style={styles.infoRow}>
            <View style={styles.metaCol}>
              <Text style={styles.songTitle} numberOfLines={1}>
                {currentSong.title}
              </Text>
              <Text style={styles.songArtist} numberOfLines={1}>
                {currentSong.artist}
              </Text>
            </View>

            <Pressable
              onPress={toggleLikeCurrentSong}
              hitSlop={14}
              style={styles.likeBtn}>
              <Ionicons
                name={isLiked ? 'heart' : 'heart-outline'}
                size={26}
                color={isLiked ? EchoColors.primary : '#FFFFFF'}
              />
            </Pressable>
          </View>

          {/* Seek Progress Bar */}
          {!currentSong.isLive && (
            <View style={styles.seekContainer}>
              <Pressable onPress={handleSeekTouch} style={styles.seekTouchArea}>
                <View style={styles.seekBackground}>
                  <View
                    style={[
                      styles.seekFill,
                      { width: `${progressPercent * 100}%` },
                    ]}
                  />
                </View>
              </Pressable>

              <View style={styles.timestampsRow}>
                <Text style={styles.timeText}>
                  {formatSecondsToTime(position)}
                </Text>
                <Text style={styles.timeText}>
                  {formatSecondsToTime(duration)}
                </Text>
              </View>
            </View>
          )}

          {/* Playback Controls Row */}
          <View style={styles.controlsRow}>
            <Pressable
              onPress={toggleShuffle}
              hitSlop={10}
              style={styles.controlIconBtn}>
              <Ionicons
                name="shuffle"
                size={22}
                color={isShuffle ? EchoColors.primary : EchoColors.textMuted}
              />
            </Pressable>

            <Pressable
              onPress={previousSong}
              hitSlop={14}
              style={styles.controlIconBtn}>
              <Ionicons name="play-skip-back" size={30} color="#FFFFFF" />
            </Pressable>

            <Pressable
              onPress={togglePlayPause}
              style={styles.playPauseCircle}
              hitSlop={10}>
              {isBuffering ? (
                <ActivityIndicator size="small" color="#0B0B0E" />
              ) : (
                <Ionicons
                  name={isPlaying ? 'pause' : 'play'}
                  size={32}
                  color="#0B0B0E"
                  style={{ marginLeft: isPlaying ? 0 : 3 }}
                />
              )}
            </Pressable>

            <Pressable
              onPress={nextSong}
              hitSlop={14}
              style={styles.controlIconBtn}>
              <Ionicons name="play-skip-forward" size={30} color="#FFFFFF" />
            </Pressable>

            <Pressable
              onPress={toggleRepeat}
              hitSlop={10}
              style={styles.controlIconBtn}>
              <Ionicons
                name={repeatMode === 'one' ? 'repeat-outline' : 'repeat'}
                size={22}
                color={repeatMode !== 'off' ? EchoColors.primary : EchoColors.textMuted}
              />
              {repeatMode === 'one' && (
                <Text style={styles.repeatOneText}>1</Text>
              )}
            </Pressable>
          </View>

          {/* Bottom Action Bar */}
          <View style={styles.bottomBar}>
            <Pressable
              onPress={() => setShowLyrics((prev) => !prev)}
              style={[
                styles.lyricsTogglePill,
                showLyrics && styles.activeLyricsPill,
              ]}>
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={18}
                color={showLyrics ? EchoColors.primary : '#FFFFFF'}
              />
              <Text
                style={[
                  styles.lyricsPillText,
                  showLyrics && { color: EchoColors.primary },
                ]}>
                Lyrics
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setShowDnaModal(true)}
              style={styles.losslessBadge}>
              <Text style={styles.losslessBadgeText}>LOSSLESS</Text>
            </Pressable>

            <Pressable
              onPress={() => setShowSleepTimerModal(true)}
              style={styles.bottomIconBtn}>
              <Ionicons
                name="moon-outline"
                size={22}
                color={sleepTimerRemaining ? EchoColors.primary : EchoColors.textSecondary}
              />
              {sleepTimerRemaining && (
                <Text style={styles.sleepBadge}>{sleepTimerRemaining}m</Text>
              )}
            </Pressable>

            <Pressable onPress={openQueueModal} style={styles.bottomIconBtn}>
              <Ionicons
                name="list"
                size={22}
                color={EchoColors.textSecondary}
              />
            </Pressable>

            <Pressable onPress={handleShare} style={styles.bottomIconBtn}>
              <Ionicons
                name="share-outline"
                size={22}
                color={EchoColors.textSecondary}
              />
            </Pressable>
          </View>
        </SafeAreaView>
      </View>

      {/* Sleep Timer Dialog */}
      <SleepTimerModal
        visible={showSleepTimerModal}
        onClose={() => setShowSleepTimerModal(false)}
      />

      {/* Music DNA Bottom Sheet */}
      <Modal
        visible={showDnaModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDnaModal(false)}>
        <Pressable
          style={styles.dnaOverlay}
          onPress={() => setShowDnaModal(false)}>
          <Pressable style={styles.dnaCard} onPress={(e) => e.stopPropagation()}>
            <View style={styles.dnaHeader}>
              <Ionicons name="finger-print" size={24} color={EchoColors.primary} />
              <Text style={styles.dnaTitle}>Music DNA</Text>
            </View>
            <Text style={styles.dnaSongTitle} numberOfLines={1}>
              {currentSong.title}
            </Text>
            <Text style={styles.dnaArtist}>{currentSong.artist}</Text>

            <View style={styles.dnaDivider} />

            <View style={styles.dnaInfoGrid}>
              <View style={styles.dnaStatBox}>
                <Text style={styles.dnaStatLabel}>SOURCE</Text>
                <Text style={styles.dnaStatValue}>YouTube Music</Text>
              </View>
              <View style={styles.dnaStatBox}>
                <Text style={styles.dnaStatLabel}>STREAM FORMAT</Text>
                <Text style={styles.dnaStatValue}>HLS Audio (.m3u8)</Text>
              </View>
              <View style={styles.dnaStatBox}>
                <Text style={styles.dnaStatLabel}>BITRATE</Text>
                <Text style={styles.dnaStatValue}>High Quality</Text>
              </View>
              <View style={styles.dnaStatBox}>
                <Text style={styles.dnaStatLabel}>LYRICS PROVIDER</Text>
                <Text style={styles.dnaStatValue}>LRCLIB Open API</Text>
              </View>
            </View>

            <Pressable
              style={styles.dnaCloseBtn}
              onPress={() => setShowDnaModal(false)}>
              <Text style={styles.dnaCloseText}>Done</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0B0E',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    paddingBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  headerBtn: {
    padding: 6,
  },
  headerTitleCol: {
    alignItems: 'center',
  },
  headerContext: {
    color: EchoColors.textMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  headerSource: {
    color: EchoColors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },
  artworkWrapper: {
    width: ARTWORK_SIZE,
    height: ARTWORK_SIZE,
    borderRadius: EchoRadii.cardLg,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  artworkImage: {
    width: '100%',
    height: '100%',
    backgroundColor: EchoColors.surface,
  },
  lyricsCard: {
    width: ARTWORK_SIZE,
    height: ARTWORK_SIZE * 1.1,
    backgroundColor: 'rgba(20, 20, 26, 0.85)',
    borderRadius: EchoRadii.cardLg,
    padding: 18,
    borderWidth: 1,
    borderColor: EchoColors.glassBorder,
  },
  lyricsCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
  },
  lyricsBadge: {
    color: EchoColors.primary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  closeLyricsBtn: {
    padding: 2,
  },
  lyricsScroll: {
    paddingVertical: 16,
  },
  lyricLineBox: {
    paddingVertical: 8,
  },
  activeLyricLineBox: {
    paddingVertical: 12,
  },
  lyricLineText: {
    color: 'rgba(255, 255, 255, 0.35)',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  activeLyricLineText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    textShadowColor: EchoColors.primaryGlow,
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  plainLyrics: {
    color: EchoColors.textSecondary,
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
  },
  noLyricsBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  noLyricsText: {
    color: EchoColors.textMuted,
    fontSize: 14,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  metaCol: {
    flex: 1,
    marginRight: 16,
  },
  songTitle: {
    color: EchoColors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  songArtist: {
    color: EchoColors.textSecondary,
    fontSize: 16,
    fontWeight: '500',
    marginTop: 4,
  },
  likeBtn: {
    padding: 6,
  },
  seekContainer: {
    marginVertical: 6,
  },
  seekTouchArea: {
    height: 30,
    justifyContent: 'center',
  },
  seekBackground: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  seekFill: {
    height: '100%',
    backgroundColor: EchoColors.primary,
  },
  timestampsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -4,
  },
  timeText: {
    color: EchoColors.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 14,
    paddingHorizontal: 8,
  },
  controlIconBtn: {
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playPauseCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  losslessBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  losslessBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  repeatOneText: {
    position: 'absolute',
    top: 4,
    right: 4,
    fontSize: 9,
    fontWeight: '900',
    color: EchoColors.primary,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingTop: 4,
  },
  bottomIconBtn: {
    padding: 8,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4,
  },
  sleepBadge: {
    color: EchoColors.primary,
    fontSize: 11,
    fontWeight: '700',
  },
  lyricsTogglePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: EchoRadii.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  activeLyricsPill: {
    backgroundColor: 'rgba(237, 85, 100, 0.18)',
    borderWidth: 1,
    borderColor: EchoColors.primary,
  },
  lyricsPillText: {
    color: EchoColors.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  dnaOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  dnaCard: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#141418',
    borderRadius: EchoRadii.dialog,
    padding: 22,
    borderWidth: 1,
    borderColor: EchoColors.glassBorder,
  },
  dnaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  dnaTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  dnaSongTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 4,
  },
  dnaArtist: {
    color: EchoColors.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  dnaDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginVertical: 14,
  },
  dnaInfoGrid: {
    gap: 10,
  },
  dnaStatBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 10,
    borderRadius: 12,
  },
  dnaStatLabel: {
    color: EchoColors.textMuted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  dnaStatValue: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  dnaCloseBtn: {
    marginTop: 18,
    backgroundColor: EchoColors.primary,
    borderRadius: EchoRadii.pill,
    paddingVertical: 10,
    alignItems: 'center',
  },
  dnaCloseText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
