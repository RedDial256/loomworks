/** Visible thumbnail height, in pt. */
export const THUMBNAIL_HEIGHT = 112;

/**
 * Width of the demo screen's content: the screen less its padding and the
 * side safe areas. The thumbnail lays the demo out at this width, so the
 * shared transition only scales it and nothing wraps differently.
 */
export const demoContentWidth = (
  screenWidth: number,
  insets: { left: number; right: number },
  padding: number
) => screenWidth - 2 * padding - insets.left - insets.right;

/**
 * Transform that scales content `layoutWidth` by `contentHeight`
 * until it fits a `width` by `THUMBNAIL_HEIGHT` frame less `inset` on each
 * side, centered. React Native scales around the view's center, so the
 * translation moves it back; this avoids `transformOrigin`.
 */
export const fitThumbnail = (
  width: number,
  layoutWidth: number,
  contentHeight: number,
  inset: number
) => {
  const height = Math.max(contentHeight, 1);
  const scale = Math.min(
    (width - 2 * inset) / layoutWidth,
    (THUMBNAIL_HEIGHT - 2 * inset) / height,
    1
  );
  // Where the scaled content's top left corner should land.
  const left = (width - layoutWidth * scale) / 2;
  const top = (THUMBNAIL_HEIGHT - height * scale) / 2;
  return [
    { translateX: left - ((1 - scale) * layoutWidth) / 2 },
    { translateY: top - ((1 - scale) * height) / 2 },
    { scale },
  ];
};
