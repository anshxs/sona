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
import { Song } from '@/types/music';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';

export function QueueModal() {
  const {
    queue,
    queueIndex,
    isQueueModalOpen,
    closeQueueModal,
    playSong,
    removeFromQueue,
    clearQueue,
  } = usePlayer();

  const renderItem = ({ item, index }: { item: Song; index: number }) => {
    const isCurrent = index === queueIndex;

    return (
      <Pressable
        style={[styles.queueItem, isCurrent && styles.activeQueueItem]}
        onPress={() => playSong(item, queue)}>
        <Image
          source={{ uri: item.image }}
          style={styles.artwork}
          contentFit="cover"
        />

        <View style={styles.textContainer}>
          <Text
            style={[styles.title, isCurrent && styles.activeText]}
            numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {item.artist}
          </Text>
        </View>

        {isCurrent ? (
          <View style={styles.playingIndicator}>
            <Ionicons name="volume-high" size={20} color={EchoColors.primary} />
          </View>
        ) : (
          <Pressable
            onPress={(e) => {
              e.stopPropagation();
              removeFromQueue(index);
            }}
            style={styles.deleteButton}
            hitSlop={8}>
            <Ionicons name="close" size={20} color="#9CA3AF" />
          </Pressable>
        )}
      </Pressable>
    );
  };

  return (
    <Modal
      visible={isQueueModalOpen}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={closeQueueModal}>
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Playing Queue</Text>
          <View style={styles.headerActions}>
            {queue.length > 1 && (
              <Pressable onPress={clearQueue} style={styles.clearBtn}>
                <Text style={styles.clearBtnText}>Clear</Text>
              </Pressable>
            )}
            <Pressable onPress={closeQueueModal} style={styles.closeBtn}>
              <Ionicons name="close" size={24} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>

        {/* List */}
        {queue.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="list" size={48} color="#4B5563" />
            <Text style={styles.emptyText}>Queue is empty</Text>
          </View>
        ) : (
          <FlatList
            data={queue}
            keyExtractor={(item, idx) => `${item.ytid}_${idx}`}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
          />
        )}
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: EchoColors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: EchoColors.glassBorder,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  clearBtn: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: EchoRadii.pill,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
  },
  clearBtnText: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 4,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  queueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: EchoRadii.md,
    marginBottom: 6,
  },
  activeQueueItem: {
    backgroundColor: 'rgba(237, 85, 100, 0.15)',
  },
  artwork: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: EchoColors.surface,
  },
  textContainer: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  activeText: {
    color: EchoColors.primary,
  },
  artist: {
    color: EchoColors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  playingIndicator: {
    paddingHorizontal: 8,
  },
  deleteButton: {
    padding: 8,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  emptyText: {
    color: EchoColors.textMuted,
    fontSize: 16,
  },
});
