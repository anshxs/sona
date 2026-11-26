import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePlayer } from '@/context/PlayerContext';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';

interface Props {
  visible: boolean;
  onClose: () => void;
}

const TIMER_OPTIONS = [15, 30, 45, 60, 90];

export function SleepTimerModal({ visible, onClose }: Props) {
  const { sleepTimerRemaining, setSleepTimer } = usePlayer();

  const handleSelectOption = (minutes: number | null) => {
    setSleepTimer(minutes);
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
            <Ionicons name="moon" size={22} color={EchoColors.primary} />
            <Text style={styles.title}>Sleep Timer</Text>
          </View>

          <Text style={styles.description}>
            Audio playback will automatically stop after the selected duration.
          </Text>

          <View style={styles.optionsList}>
            {TIMER_OPTIONS.map((min) => {
              const isSelected = sleepTimerRemaining === min;
              return (
                <Pressable
                  key={min}
                  style={[
                    styles.optionItem,
                    isSelected && styles.activeOptionItem,
                  ]}
                  onPress={() => handleSelectOption(min)}>
                  <Text
                    style={[
                      styles.optionText,
                      isSelected && styles.activeOptionText,
                    ]}>
                    {min} minutes
                  </Text>
                  {isSelected && (
                    <Ionicons
                      name="checkmark-circle"
                      size={20}
                      color={EchoColors.primary}
                    />
                  )}
                </Pressable>
              );
            })}

            {sleepTimerRemaining && (
              <Pressable
                style={[styles.optionItem, styles.turnOffItem]}
                onPress={() => handleSelectOption(null)}>
                <Text style={styles.turnOffText}>Turn Off Timer</Text>
                <Ionicons name="close-circle" size={20} color="#EF4444" />
              </Pressable>
            )}
          </View>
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
    maxWidth: 340,
    backgroundColor: 'rgba(20, 20, 26, 0.96)',
    borderRadius: EchoRadii.dialog,
    padding: 20,
    borderWidth: 1,
    borderColor: EchoColors.glassBorder,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  description: {
    color: '#94A3B8',
    fontSize: 13,
    marginBottom: 16,
    lineHeight: 18,
  },
  optionsList: {
    gap: 8,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#0F172A',
    borderRadius: 12,
  },
  activeOptionItem: {
    backgroundColor: 'rgba(237, 85, 100, 0.15)',
    borderWidth: 1,
    borderColor: EchoColors.primary,
  },
  optionText: {
    color: EchoColors.textPrimary,
    fontSize: 15,
    fontWeight: '500',
  },
  activeOptionText: {
    color: EchoColors.primary,
    fontWeight: '700',
  },
  turnOffItem: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    marginTop: 4,
  },
  turnOffText: {
    color: '#EF4444',
    fontSize: 15,
    fontWeight: '600',
  },
});
