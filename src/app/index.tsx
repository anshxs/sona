import { EchoPlayerModal } from '@/components/EchoPlayerModal';
import { FloatingMiniPlayer } from '@/components/FloatingMiniPlayer';
import { EchoTab, FloatingNavigationToolbar } from '@/components/FloatingNavigationToolbar';
import { QueueModal } from '@/components/QueueModal';
import { EchoColors } from '@/constants/echoTheme';
import { EchoHomeScreen } from '@/screens/EchoHomeScreen';
import { EchoLibraryScreen } from '@/screens/EchoLibraryScreen';
import { EchoSearchScreen } from '@/screens/EchoSearchScreen';
import { EchoSettingsScreen } from '@/screens/EchoSettingsScreen';
import { MusicFlowScreen } from '@/screens/MusicFlowScreen';
import { useEffect, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';

export default function AppEntry() {
  const [activeTab, setActiveTab] = useState<EchoTab>('home');
  const [showSettings, setShowSettings] = useState(false);

  // Android hardware back button: return to Home tab if on another screen
  useEffect(() => {
    const onBackPress = () => {
      if (showSettings) {
        setShowSettings(false);
        return true;
      }
      if (activeTab !== 'home') {
        setActiveTab('home');
        return true;
      }
      return false;
    };

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPress
    );
    return () => subscription.remove();
  }, [activeTab, showSettings]);

  return (
    <View style={styles.container}>
      {/* Screen View */}
      <View style={styles.screenContainer}>
        {activeTab === 'home' && (
          <EchoHomeScreen
            onOpenSettings={() => setShowSettings(true)}
            onNavigateSearch={() => setActiveTab('search')}
            onNavigateFlow={() => setActiveTab('musicflow')}
          />
        )}
        {activeTab === 'search' && <EchoSearchScreen />}
        {activeTab === 'musicflow' && <MusicFlowScreen />}
        {activeTab === 'library' && (
          <EchoLibraryScreen onOpenSettings={() => setShowSettings(true)} />
        )}
      </View>

      {/* Floating Bottom Overlays: Mini Player & Navigation Pill */}
      <View style={styles.floatingOverlay} pointerEvents="box-none">
        {/* Hide mini player on MusicFlow since it is a full-screen audio player itself */}
        {activeTab !== 'musicflow' && <FloatingMiniPlayer />}
        <FloatingNavigationToolbar
          activeTab={activeTab}
          onTabSelect={(tab) => setActiveTab(tab)}
        />
      </View>

      {/* Full Player Modal & Queue */}
      <EchoPlayerModal />
      <QueueModal />

      {/* Echo Settings Screen */}
      <EchoSettingsScreen
        visible={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: EchoColors.background,
  },
  screenContainer: {
    flex: 1,
  },
  floatingOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
  },
});
