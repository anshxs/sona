import React from 'react';
import { EchoSettingsScreen } from './EchoSettingsScreen';

export function SettingsScreen({ onClose }: { onClose?: () => void }) {
  return (
    <EchoSettingsScreen
      visible={true}
      onClose={onClose || (() => {})}
    />
  );
}
