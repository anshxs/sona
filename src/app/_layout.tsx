import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PlayerProvider } from '@/context/PlayerContext';
import { EchoColors } from '@/constants/echoTheme';

export default function RootLayout() {
  return (
    <PlayerProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: EchoColors.background },
        }}>
        <Stack.Screen name="index" />
      </Stack>
    </PlayerProvider>
  );
}
