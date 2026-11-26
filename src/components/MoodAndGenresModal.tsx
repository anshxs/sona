import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { EchoColors } from '@/constants/echoTheme';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSelectGenre: (genreName: string) => void;
}

interface MoodItem {
  id: string;
  label: string;
  icon: string;
  color: string;
}

const MOODS_AND_MOMENTS: MoodItem[] = [
  { id: 'm_chill', label: 'Chill', icon: 'leaf-outline', color: '#10B981' },
  { id: 'm_commute', label: 'Commute', icon: 'car-outline', color: '#3B82F6' },
  { id: 'm_energy', label: 'Energy Boost', icon: 'flash-outline', color: '#F59E0B' },
  { id: 'm_feel_good', label: 'Feel Good', icon: 'sunny-outline', color: '#F97316' },
  { id: 'm_focus', label: 'Focus', icon: 'disc-outline', color: '#6366F1' },
  { id: 'm_party', label: 'Party', icon: 'sparkles-outline', color: '#EC4899' },
  { id: 'm_romance', label: 'Romance', icon: 'heart-outline', color: '#EF4444' },
  { id: 'm_sleep', label: 'Sleep', icon: 'moon-outline', color: '#8B5CF6' },
  { id: 'm_workout', label: 'Workout', icon: 'barbell-outline', color: '#14B8A6' },
];

const GENRES: MoodItem[] = [
  { id: 'g_pop', label: 'Pop', icon: 'musical-notes-outline', color: '#06B6D4' },
  { id: 'g_bollywood', label: 'Bollywood & Desi', icon: 'disc-outline', color: '#FB8500' },
  { id: 'g_rock', label: 'Rock', icon: 'flame-outline', color: '#D62828' },
  { id: 'g_hiphop', label: 'Hip-Hop & Rap', icon: 'mic-outline', color: '#7209B7' },
  { id: 'g_rnb', label: 'R&B & Soul', icon: 'radio-outline', color: '#4361EE' },
  { id: 'g_dance', label: 'Dance & Electronic', icon: 'headset-outline', color: '#00F5D4' },
  { id: 'g_indie', label: 'Indie & Alternative', icon: 'leaf-outline', color: '#48CAE4' },
  { id: 'g_classical', label: 'Classical', icon: 'musical-note-outline', color: '#B5838D' },
  { id: 'g_jazz', label: 'Jazz & Blues', icon: 'beer-outline', color: '#DDA15E' },
];

export function MoodAndGenresModal({ visible, onClose, onSelectGenre }: Props) {
  if (!visible) return null;

  const renderGridSection = (title: string, items: MoodItem[]) => (
    <View style={styles.section}>
      <Text style={styles.sectionHeader}>{title}</Text>
      <View style={styles.grid}>
        {items.map((item) => (
          <Pressable
            key={item.id}
            style={styles.moodButton}
            onPress={() => {
              onClose();
              onSelectGenre(item.label);
            }}>
            <View style={[styles.moodAccentStrip, { backgroundColor: item.color }]} />
            <Ionicons
              name={item.icon as any}
              size={18}
              color={item.color}
              style={{ marginRight: 10, marginLeft: 10 }}
            />
            <Text style={styles.moodButtonText} numberOfLines={1}>
              {item.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      onRequestClose={onClose}>
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        {/* Top App Bar matching Echo Music MoodAndGenresScreen.kt */}
        <View style={styles.appBar}>
          <Pressable onPress={onClose} style={styles.backButton} hitSlop={10}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </Pressable>
          <Text style={styles.appBarTitle}>Moods & genres</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {renderGridSection('Moods & moments', MOODS_AND_MOMENTS)}
          {renderGridSection('Genres', GENRES)}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: EchoColors.background,
  },
  appBar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: EchoColors.background,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appBarTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 28,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
  },
  moodButton: {
    width: '48%',
    height: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingRight: 10,
  },
  moodAccentStrip: {
    width: 5,
    height: 48,
  },
  moodButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
});
