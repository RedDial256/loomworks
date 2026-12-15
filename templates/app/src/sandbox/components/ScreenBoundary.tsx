import type { FC } from 'react';
import { useIsFocused } from 'expo-router';

import { SharedTransitionBoundary } from 'react-native-reanimated';

import type { ScreenBoundaryProps } from './ScreenBoundary.types';

/** Marks a sandbox screen for shared transitions; only the focused one is active. */
export const ScreenBoundary: FC<ScreenBoundaryProps> = ({ children }) => {
  const isFocused = useIsFocused();
  return (
    <SharedTransitionBoundary isActive={isFocused}>
      {children}
    </SharedTransitionBoundary>
  );
};
