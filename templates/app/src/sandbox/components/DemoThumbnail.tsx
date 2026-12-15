import { type FC, useCallback, useState } from 'react';
import { type LayoutChangeEvent, View } from 'react-native';

import Animated from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import { sharedTagFor } from '../sandbox.transition';

import type { DemoThumbnailProps } from './DemoThumbnail.types';
import {
  demoContentWidth,
  fitThumbnail,
  THUMBNAIL_HEIGHT,
} from './DemoThumbnail.utils';

/**
 * Live render of the demo's first section, laid out at the demo screen's width and
 * scaled down until it fits the frame, centered. It is decoration: no touches
 * and hidden from screen readers (the card is the link).
 *
 * The scaled canvas, not the frame, is the shared view: the transition then
 * animates its scale to the demo screen's, so the content grows with it.
 */
export const DemoThumbnail: FC<DemoThumbnailProps> = ({ demo, width }) => {
  const [contentHeight, setContentHeight] = useState(0);
  const { theme, rt } = useUnistyles();

  const measure = useCallback(
    (event: LayoutChangeEvent) =>
      setContentHeight(event.nativeEvent.layout.height),
    []
  );

  const frame = { width, height: THUMBNAIL_HEIGHT };
  const layoutWidth = demoContentWidth(
    rt.screen.width,
    rt.insets,
    theme.spacing.xl
  );
  // Hidden until measured, so the first frame does not flash unscaled.
  const canvas = {
    width: layoutWidth,
    opacity: contentHeight > 0 ? 1 : 0,
    transform: fitThumbnail(
      width,
      layoutWidth,
      contentHeight,
      theme.spacing.md
    ),
  };
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.frame, frame]}>
      <Animated.View
        onLayout={measure}
        sharedTransitionTag={sharedTagFor(demo.id)}
        style={[styles.canvas, canvas]}>
        {demo.sections[0]?.content}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: { overflow: 'hidden', pointerEvents: 'none' },
  canvas: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
