import React, { useEffect, useState } from 'react';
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
import { curatedRadioStations } from '@/database/data';
import { usePlayer } from '@/context/PlayerContext';
import {
  getLikedRadioStations,
  toggleLikeRadioStation,
} from '@/services/storage';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export function RadioStationsModal({ visible, onClose }: Props) {
  const { playRadio, currentSong } = usePlayer();
  const [likedStationIds, setLikedStationIds] = useState<string[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<string>('All');

  useEffect(() => {
    if (visible) {
      getLikedRadioStations().then(setLikedStationIds);
    }
  }, [visible]);

  const genres: string[] = ['All', ...Array.from(new Set(curatedRadioStations.map((r) => r.genre)))];

  const filteredStations =
    selectedGenre === 'All'
      ? curatedRadioStations
      : curatedRadioStations.filter((r) => r.genre === selectedGenre);

  const handleToggleLike = async (id: string) => {
    await toggleLikeRadioStation(id);
    const updated = await getLikedRadioStations();
    setLikedStationIds(updated);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Live Radio Stations</Text>
            <Text style={styles.headerSubtitle}>
              Stream live music stations from around the globe
            </Text>
          </View>
          <Pressable onPress={onClose} style={styles.closeBtn}>
            <Ionicons name="close" size={24} color="#FFFFFF" />
          </Pressable>
        </View>

        {/* Genre Filter Chips */}
        <View style={styles.chipsRow}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={genres}
            keyExtractor={(item) => item}
            contentContainerStyle={styles.chipsContainer}
            renderItem={({ item }) => {
              const isSelected = selectedGenre === item;
              return (
                <Pressable
                  style={[styles.chip, isSelected && styles.activeChip]}
                  onPress={() => setSelectedGenre(item)}>
                  <Text
                    style={[
                      styles.chipText,
                      isSelected && styles.activeChipText,
                    ]}>
                    {item}
                  </Text>
                </Pressable>
              );
            }}
          />
        </View>

        {/* Stations List */}
        <FlatList
          data={filteredStations}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => {
            const isPlayingThis =
              currentSong?.ytid === item.streamUrl && currentSong?.isLive;
            const isLiked = likedStationIds.includes(item.id);

            return (
              <Pressable
                style={[styles.stationItem, isPlayingThis && styles.activeStation]}
                onPress={() => playRadio(item)}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.artwork}
                  contentFit="cover"
                />

                <View style={styles.infoCol}>
                  <View style={styles.nameRow}>
                    <Text
                      style={[
                        styles.stationName,
                        isPlayingThis && styles.activeText,
                      ]}
                      numberOfLines={1}>
                      {item.name}
                    </Text>
                    <View style={styles.liveBadge}>
                      <Text style={styles.liveBadgeText}>LIVE</Text>
                    </View>
                  </View>
                  <Text style={styles.genreText}>{item.genre}</Text>
                </View>

                {isPlayingThis && (
                  <View style={styles.playingIndicator}>
                    <Ionicons name="volume-high" size={20} color="#1DB954" />
                  </View>
                )}

                <Pressable
                  onPress={(e) => {
                    e.stopPropagation();
                    handleToggleLike(item.id);
                  }}
                  style={styles.likeBtn}
                  hitSlop={8}>
                  <Ionicons
                    name={isLiked ? 'heart' : 'heart-outline'}
                    size={22}
                    color={isLiked ? '#1DB954' : '#64748B'}
                  />
                </Pressable>
              </Pressable>
            );
          }}
        />
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  closeBtn: {
    padding: 6,
  },
  chipsRow: {
    paddingVertical: 10,
  },
  chipsContainer: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
  },
  activeChip: {
    backgroundColor: '#1DB954',
    borderColor: '#1DB954',
  },
  chipText: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
  },
  activeChipText: {
    color: '#0A0E17',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  stationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#1E293B',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#243248',
  },
  activeStation: {
    borderColor: '#1DB954',
    backgroundColor: 'rgba(29, 185, 84, 0.08)',
  },
  artwork: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#0F172A',
  },
  infoCol: {
    flex: 1,
    marginLeft: 14,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stationName: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    flexShrink: 1,
  },
  activeText: {
    color: '#1DB954',
  },
  liveBadge: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
  liveBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
  genreText: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  playingIndicator: {
    paddingHorizontal: 6,
  },
  likeBtn: {
    padding: 6,
  },
});
