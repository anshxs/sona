import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';

export type EchoTab = 'home' | 'search' | 'musicflow' | 'library';

interface Props {
  activeTab: EchoTab;
  onTabSelect: (tab: EchoTab) => void;
}

export function FloatingNavigationToolbar({ activeTab, onTabSelect }: Props) {
  const tabs: { key: EchoTab; label: string; iconActive: keyof typeof Ionicons.glyphMap; iconInactive: keyof typeof Ionicons.glyphMap }[] = [
    {
      key: 'home',
      label: 'Home',
      iconActive: 'home',
      iconInactive: 'home-outline',
    },
    {
      key: 'search',
      label: 'Search',
      iconActive: 'search',
      iconInactive: 'search-outline',
    },
    {
      key: 'musicflow',
      label: 'Flow',
      iconActive: 'swap-vertical',
      iconInactive: 'swap-vertical-outline',
    },
    {
      key: 'library',
      label: 'Library',
      iconActive: 'library',
      iconInactive: 'library-outline',
    },
  ];

  return (
    <View style={styles.outerContainer}>
      <View style={styles.pillContainer}>
        <BlurView intensity={75} tint="dark" style={styles.blurView}>
          <View style={styles.tabsRow}>
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <Pressable
                  key={tab.key}
                  style={[styles.tabButton, isActive && styles.activeTabButton]}
                  onPress={() => onTabSelect(tab.key)}>
                  <Ionicons
                    name={isActive ? tab.iconActive : tab.iconInactive}
                    size={20}
                    color={isActive ? '#FFFFFF' : EchoColors.textMuted}
                  />
                  {isActive && (
                    <Text style={styles.activeLabel}>{tab.label}</Text>
                  )}
                </Pressable>
              );
            })}
          </View>
        </BlurView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    alignItems: 'center',
  },
  pillContainer: {
    borderRadius: EchoRadii.pill,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: EchoColors.glassBorder,
    backgroundColor: 'rgba(20, 20, 26, 0.7)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 10,
    width: '100%',
    maxWidth: 360,
  },
  blurView: {
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tabButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: EchoRadii.pill,
    gap: 6,
  },
  activeTabButton: {
    backgroundColor: EchoColors.primary,
  },
  activeLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
