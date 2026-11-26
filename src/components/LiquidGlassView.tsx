import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { EchoColors, EchoRadii } from '@/constants/echoTheme';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
  borderRadius?: number;
}

export function LiquidGlassView({
  children,
  style,
  intensity = 55,
  borderRadius = EchoRadii.cardLg,
}: Props) {
  return (
    <View style={[styles.outerContainer, { borderRadius }, style]}>
      <BlurView
        intensity={intensity}
        tint="dark"
        style={[styles.blurView, { borderRadius }]}>
        <View style={[styles.tintOverlay, { borderRadius }]}>
          {children}
        </View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: EchoColors.glassBorder,
    backgroundColor: 'rgba(20, 20, 26, 0.45)',
  },
  blurView: {
    width: '100%',
    height: '100%',
  },
  tintOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 15, 20, 0.35)',
  },
});
