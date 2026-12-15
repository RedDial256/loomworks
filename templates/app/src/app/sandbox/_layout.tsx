import type { FC } from 'react';
import { Stack } from 'expo-router';

import { ScreenBoundary } from '@/sandbox/components/ScreenBoundary';
import type { ScreenBoundaryProps } from '@/sandbox/components/ScreenBoundary.types';

const INDEX_OPTIONS = { title: 'Sandbox' };

// Wraps every sandbox screen, as Reanimated documents for Expo Router.
const renderScreen = ({ children }: ScreenBoundaryProps) => (
  <ScreenBoundary>{children}</ScreenBoundary>
);

/** Native stack: shared element and zoom transitions only run on it. */
const SandboxLayout: FC = () => {
  return (
    <Stack screenLayout={renderScreen}>
      <Stack.Screen name="index" options={INDEX_OPTIONS} />
      <Stack.Screen name="[id]" />
    </Stack>
  );
};

export default SandboxLayout;
