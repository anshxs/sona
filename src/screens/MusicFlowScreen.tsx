import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Pressable,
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
import { echoHeroCarouselItems, initialFeaturedSongs } from '@/database/data';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';
import { Song } from '@/types/music';

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get('window');

export function MusicFlowScreen() {
  const {
    currentSong,
    isPlaying,
    lyrics,
    activeLyricIndex,
    playSong,
    togglePlayPause,
    toggleLikeCurrentSong,
    isLiked,
    openPlayerModal,
    addToQueue,
  } = usePlayer();

  const flowQueue: Song[] = initialFeaturedSongs.length > 0 ? initialFeaturedSongs : [echoHeroCarouselItems[0].song];
  const [currentIndex, setCurrentIndex] = useState(0);

  const flowQueueRef = useRef(flowQueue);
  const currentSongRef = useRef(currentSong);
  const playSongRef = useRef(playSong);

  useEffect(() => {
    flowQueueRef.current = flowQueue;
    currentSongRef.current = currentSong;
    playSongRef.current = playSong;
  });

  const [viewabilityConfigCallbackPairs] = useState(() => [
    {
      viewabilityConfig: { itemVisiblePercentThreshold: 60 },
      onViewableItemsChanged: ({ viewableItems }: { viewableItems: any[] }) => {
        if (viewableItems && viewableItems.length > 0) {
          const idx = viewableItems[0].index;
          if (idx !== null && idx !== undefined) {
            setCurrentIndex(idx);
            const queue = flowQueueRef.current;
            const cur = currentSongRef.current;
            const targetSong = queue[idx];
            if (targetSong && cur?.ytid !== targetSong.ytid) {
              playSongRef.current(targetSong, queue);
            }
          }
        }
      },
    },
  ]);

  const handleShare = async (song: Song) => {
    try {
      await Share.share({
        title: `${song.title} by ${song.artist}`,
        message: `Discovered on Echo Music Flow: ${song.title} by ${song.artist}! https://youtu.be/${song.ytid}`,
      });
    } catch {}
  };

  const renderFlowItem = ({ item }: { item: Song }) => {
    const isThisPlaying = currentSong?.ytid === item.ytid;
    const currentActiveLyric =
      isThisPlaying && lyrics.synced && activeLyricIndex >= 0
        ? lyrics.synced[activeLyricIndex]?.text
        : null;

    const nextUpcomingLyric =
      isThisPlaying && lyrics.synced && activeLyricIndex >= 0 && lyrics.synced[activeLyricIndex + 1]
        ? lyrics.synced[activeLyricIndex + 1]?.text
        : null;

    return (
      <View style={styles.flowCard}>
        {/* Full-bleed Blurred Backdrop */}
        <Image
          source={{ uri: item.image }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          blurRadius={60}
        />

        {/* Dark Scrim */}
        <LinearGradient
          colors={[
            'rgba(11, 11, 14, 0.45)',
            'rgba(11, 11, 14, 0.65)',
            'rgba(11, 11, 14, 0.95)',
          ]}
          style={StyleSheet.absoluteFill}
        />

        <SafeAreaView style={styles.cardSafeArea}>
            {/* Header */}
            <View style={styles.topHeader}>
              <View style={styles.flowBadge}>
                <Ionicons name="swap-vertical" size={14} color="#FFFFFF" />
                <Text style={styles.flowBadgeText}>MUSIC FLOW</Text>
              </View>
              <Text style={styles.swipeHint}>
                {currentIndex + 1} / {flowQueue.length}
              </Text>
            </View>

          {/* Upper Lyrics Feature */}
          <View style={styles.lyricsArea}>
            {currentActiveLyric ? (
              <View style={styles.lyricsBox}>
                <Text style={styles.activeLyricText}>{currentActiveLyric}</Text>
                {nextUpcomingLyric && (
                  <Text style={styles.nextLyricText}>{nextUpcomingLyric}</Text>
                )}
              </View>
            ) : (
              <View style={styles.discoveryHeader}>
                <Text style={styles.discoveryLead}>DISCOVER</Text>
                <Text style={styles.discoverySub}>Curated for your taste</Text>
              </View>
            )}
          </View>

          {/* Centered Crisp Album Art with Tap to Play/Pause */}
          <View style={styles.centerArtContainer}>
            <Pressable
              style={styles.artworkFrame}
              onPress={() => {
                if (isThisPlaying) {
                  togglePlayPause();
                } else {
                  playSong(item, flowQueue);
                }
              }}>
              <Image
                source={{ uri: item.image }}
                style={styles.artworkImage}
                contentFit="cover"
                transition={300}
              />

              {/* Play Glyph Overlay when paused */}
              {(!isThisPlaying || !isPlaying) && (
                <View style={styles.pausedGlyphOverlay}>
                  <Ionicons name="play" size={44} color="rgba(255,255,255,0.9)" />
                </View>
              )}
            </Pressable>
          </View>

          {/* Bottom Area: Song Info on left, Action buttons on right */}
          <View style={styles.bottomSection}>
            <View style={styles.songMeta}>
              <Text style={styles.titleText} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={styles.artistText} numberOfLines={1}>
                {item.artist}
              </Text>
              <View style={styles.artistPill}>
                <Text style={styles.artistPillText}>View Artist</Text>
                <Ionicons name="arrow-forward" size={12} color="#FFFFFF" />
              </View>
            </View>

            {/* Action Bar */}
            <View style={styles.actionsBar}>
              <Pressable
                onPress={() => {
                  if (isThisPlaying) toggleLikeCurrentSong();
                }}
                style={styles.actionBtn}>
                <Ionicons
                  name={isThisPlaying && isLiked ? 'heart' : 'heart-outline'}
                  size={28}
                  color={isThisPlaying && isLiked ? EchoColors.primary : '#FFFFFF'}
                />
              </Pressable>

              <Pressable
                onPress={() => {
                  playSong(item, flowQueue);
                  openPlayerModal();
                }}
                style={styles.actionBtn}>
                <Ionicons name="expand-outline" size={26} color="#FFFFFF" />
              </Pressable>

              <Pressable
                onPress={() => addToQueue(item)}
                style={styles.actionBtn}>
                <Ionicons name="list-outline" size={26} color="#FFFFFF" />
              </Pressable>

              <Pressable
                onPress={() => handleShare(item)}
                style={styles.actionBtn}>
                <Ionicons name="share-social-outline" size={26} color="#FFFFFF" />
              </Pressable>
            </View>
          </View>
        </SafeAreaView>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={flowQueue}
        keyExtractor={(item) => `flow_${item.ytid}`}
        renderItem={renderFlowItem}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        viewabilityConfigCallbackPairs={viewabilityConfigCallbackPairs}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0B0E',
  },
  flowCard: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  cardSafeArea: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 120, // leave space for floating navigation bar
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  flowBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(237, 85, 100, 0.25)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: EchoRadii.pill,
    borderWidth: 1,
    borderColor: EchoColors.primary,
  },
  flowBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  swipeHint: {
    color: EchoColors.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  lyricsArea: {
    paddingHorizontal: 8,
    minHeight: 80,
    justifyContent: 'center',
  },
  lyricsBox: {
    gap: 6,
  },
  activeLyricText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 28,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  nextLyricText: {
    color: 'rgba(255, 255, 255, 0.45)',
    fontSize: 16,
    fontWeight: '600',
  },
  discoveryHeader: {
    alignItems: 'center',
  },
  discoveryLead: {
    color: EchoColors.primary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
  },
  discoverySub: {
    color: EchoColors.textSecondary,
    fontSize: 15,
    fontWeight: '600',
    marginTop: 2,
  },
  centerArtContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  artworkFrame: {
    width: Math.min(SCREEN_WIDTH - 72, 280),
    height: Math.min(SCREEN_WIDTH - 72, 280),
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
  },
  pausedGlyphOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSection: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  songMeta: {
    flex: 1,
    marginRight: 16,
  },
  titleText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  artistText: {
    color: EchoColors.textSecondary,
    fontSize: 15,
    fontWeight: '500',
    marginTop: 4,
  },
  artistPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.35)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: EchoRadii.pill,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  artistPillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  actionsBar: {
    gap: 16,
    alignItems: 'center',
  },
  actionBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
