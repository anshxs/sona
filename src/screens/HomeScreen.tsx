import React from 'react';
import { EchoHomeScreen } from './EchoHomeScreen';

export function HomeScreen({ onNavigateSearch }: { onNavigateSearch?: () => void }) {
  return (
    <EchoHomeScreen
      onNavigateSearch={onNavigateSearch || (() => {})}
      onNavigateFlow={() => {}}
      onOpenSettings={() => {}}
    />
  );
}
