import React, { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export function EchoSettingsScreen({ visible, onClose }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAccent, setSelectedAccent] = useState(EchoColors.primary);
  const [isAmoled, setIsAmoled] = useState(true);
  const [glassEffects, setGlassEffects] = useState(true);
  const [audioQuality, setAudioQuality] = useState<'Lossless' | '320kbps' | '160kbps'>('Lossless');
  const [sponsorBlock, setSponsorBlock] = useState(true);
  const [normalizeVolume, setNormalizeVolume] = useState(true);
  const [gaplessPlayback, setGaplessPlayback] = useState(true);
  const [musicFlowAutoplay, setMusicFlowAutoplay] = useState(true);

  const accentColors = [
    { name: 'Echo Coral', hex: '#ED5564' },
    { name: 'Neon Green', hex: '#10B981' },
    { name: 'Cyber Purple', hex: '#8B5CF6' },
    { name: 'Electric Blue', hex: '#3B82F6' },
    { name: 'Amber Gold', hex: '#F59E0B' },
  ];

  const handleClearCache = () => {
    Alert.alert(
      'Clear Storage & Cache',
      'This will clear temporarily cached thumbnails and song streams (approx 24.5 MB). Offline songs remain safe.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear Now',
          style: 'destructive',
          onPress: () => Alert.alert('Success', 'Cache cleared successfully!'),
        },
      ]
    );
  };

  const matchesSearch = (text: string) => {
    if (!searchQuery.trim()) return true;
    return text.toLowerCase().includes(searchQuery.toLowerCase());
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}>
      <SafeAreaView style={styles.safeArea}>
        {/* Top Header */}
        <View style={styles.header}>
          <Pressable onPress={onClose} style={styles.backBtn} hitSlop={12}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </Pressable>
          <Text style={styles.headerTitle}>Settings</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Search Input */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={18} color={EchoColors.textSecondary} style={styles.searchIcon} />
          <TextInput
            placeholder="Search settings..."
            placeholderTextColor={EchoColors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color={EchoColors.textSecondary} />
            </Pressable>
          )}
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          
          {/* Account & Profile Card */}
          {matchesSearch('account profile audiophile') && (
            <View style={styles.card}>
              <View style={styles.profileRow}>
                <Image
                  source={require('@/assets/images/echo-logo.png')}
                  style={styles.profileAvatar}
                  contentFit="contain"
                />
                <View style={styles.profileMeta}>
                  <View style={styles.profileBadgeRow}>
                    <Text style={styles.profileName}>Echo Audiophile</Text>
                    <View style={styles.proBadge}>
                      <Text style={styles.proBadgeText}>PRO</Text>
                    </View>
                  </View>
                  <Text style={styles.profileEmail}>lossless.streamer@echo.music</Text>
                </View>
              </View>
            </View>
          )}

          {/* Appearance Section */}
          {matchesSearch('appearance amoled dark color theme glass') && (
            <View style={styles.section}>
              <Text style={styles.sectionHeader}>APPEARANCE</Text>
              <View style={styles.card}>
                <View style={styles.settingRow}>
                  <View style={styles.settingTextCol}>
                    <Text style={styles.settingTitle}>Pure AMOLED Black</Text>
                    <Text style={styles.settingSubtitle}>Deep blacks to save battery on OLED screens</Text>
                  </View>
                  <Switch
                    value={isAmoled}
                    onValueChange={setIsAmoled}
                    thumbColor={isAmoled ? selectedAccent : '#94A3B8'}
                    trackColor={{ false: '#334155', true: `${selectedAccent}66` }}
                  />
                </View>

                <View style={styles.divider} />

                <View style={styles.settingRow}>
                  <View style={styles.settingTextCol}>
                    <Text style={styles.settingTitle}>Liquid Glass Blur</Text>
                    <Text style={styles.settingSubtitle}>Translucent acrylic navigation and player panels</Text>
                  </View>
                  <Switch
                    value={glassEffects}
                    onValueChange={setGlassEffects}
                    thumbColor={glassEffects ? selectedAccent : '#94A3B8'}
                    trackColor={{ false: '#334155', true: `${selectedAccent}66` }}
                  />
                </View>

                <View style={styles.divider} />

                <View style={styles.colorAccentCol}>
                  <Text style={styles.settingTitle}>Accent Color Scheme</Text>
                  <View style={styles.accentGrid}>
                    {accentColors.map((color) => {
                      const isSelected = selectedAccent === color.hex;
                      return (
                        <Pressable
                          key={color.hex}
                          style={[
                            styles.accentChip,
                            isSelected && { borderColor: '#FFFFFF', borderWidth: 2 },
                          ]}
                          onPress={() => setSelectedAccent(color.hex)}>
                          <View style={[styles.accentCircle, { backgroundColor: color.hex }]} />
                          <Text style={[styles.accentLabel, isSelected && { color: '#FFFFFF', fontWeight: '700' }]}>
                            {color.name}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              </View>
            </View>
          )}

          {/* Player & Audio Quality Section */}
          {matchesSearch('audio quality player lossless sponsorblock gapless') && (
            <View style={styles.section}>
              <Text style={styles.sectionHeader}>PLAYER & AUDIO</Text>
              <View style={styles.card}>
                <Text style={styles.settingTitle}>Streaming Audio Quality</Text>
                <View style={styles.qualityRow}>
                  {(['Lossless', '320kbps', '160kbps'] as const).map((q) => {
                    const isSelected = audioQuality === q;
                    return (
                      <Pressable
                        key={q}
                        style={[
                          styles.qualityChip,
                          isSelected && { backgroundColor: selectedAccent },
                        ]}
                        onPress={() => setAudioQuality(q)}>
                        <Text style={[styles.qualityChipText, isSelected && { color: '#FFFFFF', fontWeight: '700' }]}>
                          {q === 'Lossless' ? '✨ Lossless' : q}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>

                <View style={styles.divider} />

                <View style={styles.settingRow}>
                  <View style={styles.settingTextCol}>
                    <Text style={styles.settingTitle}>SponsorBlock Integration</Text>
                    <Text style={styles.settingSubtitle}>Automatically skip intros, outros, and sponsor ads</Text>
                  </View>
                  <Switch
                    value={sponsorBlock}
                    onValueChange={setSponsorBlock}
                    thumbColor={sponsorBlock ? selectedAccent : '#94A3B8'}
                    trackColor={{ false: '#334155', true: `${selectedAccent}66` }}
                  />
                </View>

                <View style={styles.divider} />

                <View style={styles.settingRow}>
                  <View style={styles.settingTextCol}>
                    <Text style={styles.settingTitle}>Volume Normalization</Text>
                    <Text style={styles.settingSubtitle}>Equalize loudness differences between tracks</Text>
                  </View>
                  <Switch
                    value={normalizeVolume}
                    onValueChange={setNormalizeVolume}
                    thumbColor={normalizeVolume ? selectedAccent : '#94A3B8'}
                    trackColor={{ false: '#334155', true: `${selectedAccent}66` }}
                  />
                </View>

                <View style={styles.divider} />

                <View style={styles.settingRow}>
                  <View style={styles.settingTextCol}>
                    <Text style={styles.settingTitle}>Gapless Playback</Text>
                    <Text style={styles.settingSubtitle}>Zero silence transition between continuous tracks</Text>
                  </View>
                  <Switch
                    value={gaplessPlayback}
                    onValueChange={setGaplessPlayback}
                    thumbColor={gaplessPlayback ? selectedAccent : '#94A3B8'}
                    trackColor={{ false: '#334155', true: `${selectedAccent}66` }}
                  />
                </View>
              </View>
            </View>
          )}

          {/* Music Flow Discovery */}
          {matchesSearch('flow musicflow tiktok swipe autoplay') && (
            <View style={styles.section}>
              <Text style={styles.sectionHeader}>MUSIC FLOW</Text>
              <View style={styles.card}>
                <View style={styles.settingRow}>
                  <View style={styles.settingTextCol}>
                    <Text style={styles.settingTitle}>Auto-play Flow Previews</Text>
                    <Text style={styles.settingSubtitle}>Play 30s chorus snippets while vertical scrolling</Text>
                  </View>
                  <Switch
                    value={musicFlowAutoplay}
                    onValueChange={setMusicFlowAutoplay}
                    thumbColor={musicFlowAutoplay ? selectedAccent : '#94A3B8'}
                    trackColor={{ false: '#334155', true: `${selectedAccent}66` }}
                  />
                </View>
              </View>
            </View>
          )}

          {/* Storage & Clear Cache */}
          {matchesSearch('storage cache clean clear') && (
            <View style={styles.section}>
              <Text style={styles.sectionHeader}>STORAGE</Text>
              <View style={styles.card}>
                <View style={styles.settingRow}>
                  <View style={styles.settingTextCol}>
                    <Text style={styles.settingTitle}>Cached Data</Text>
                    <Text style={styles.settingSubtitle}>24.5 MB used by thumbnails and audio cache</Text>
                  </View>
                  <Pressable style={styles.clearBtn} onPress={handleClearCache}>
                    <Text style={styles.clearBtnText}>Clear</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          )}

          {/* About Echo Music */}
          {matchesSearch('about echo music version license github discord') && (
            <View style={styles.section}>
              <Text style={styles.sectionHeader}>ABOUT</Text>
              <View style={styles.card}>
                <View style={styles.aboutHeader}>
                  <Image
                    source={require('@/assets/images/echo-logo.png')}
                    style={styles.aboutLogo}
                    contentFit="contain"
                  />
                  <Text style={styles.aboutAppName}>Echo Music</Text>
                  <Text style={styles.aboutVersion}>v1.0.0 (React Native + Expo SDK 58)</Text>
                  <Text style={styles.aboutDesc}>
                    An ad-free, high-performance streaming music player engineered with Material3 Liquid Glass design.
                  </Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.linksRow}>
                  <View style={styles.linkItem}>
                    <Ionicons name="logo-github" size={20} color={EchoColors.primary} />
                    <Text style={styles.linkText}>GitHub Open Source</Text>
                  </View>
                  <View style={styles.linkItem}>
                    <Ionicons name="logo-discord" size={20} color="#5865F2" />
                    <Text style={styles.linkText}>Echo Community</Text>
                  </View>
                </View>
              </View>
            </View>
          )}

          <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: EchoColors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    padding: 6,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: EchoColors.surface,
    borderRadius: EchoRadii.card,
    marginHorizontal: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: EchoColors.glassBorder,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    color: EchoColors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    backgroundColor: EchoColors.surface,
    borderRadius: EchoRadii.card,
    padding: 16,
    borderWidth: 1,
    borderColor: EchoColors.glassBorder,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(237, 85, 100, 0.1)',
  },
  profileMeta: {
    marginLeft: 14,
    flex: 1,
  },
  profileBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  profileName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  proBadge: {
    backgroundColor: EchoColors.primary,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  proBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  profileEmail: {
    color: EchoColors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingTextCol: {
    flex: 1,
    marginRight: 12,
  },
  settingTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  settingSubtitle: {
    color: EchoColors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: EchoColors.glassBorder,
    marginVertical: 14,
  },
  colorAccentCol: {
    gap: 12,
  },
  accentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  accentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  accentCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  accentLabel: {
    color: EchoColors.textSecondary,
    fontSize: 12,
  },
  qualityRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  qualityChip: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: EchoRadii.chip,
  },
  qualityChipText: {
    color: EchoColors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  clearBtn: {
    backgroundColor: 'rgba(237, 85, 100, 0.15)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: EchoRadii.pill,
    borderWidth: 1,
    borderColor: EchoColors.primary,
  },
  clearBtnText: {
    color: EchoColors.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  aboutHeader: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  aboutLogo: {
    width: 60,
    height: 60,
    marginBottom: 8,
  },
  aboutAppName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  aboutVersion: {
    color: EchoColors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  aboutDesc: {
    color: EchoColors.textSecondary,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 18,
    paddingHorizontal: 12,
  },
  linksRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 8,
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  linkText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});
