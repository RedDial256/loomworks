/**
 * Card to demo transition, while ADR 0006 re-checks it on Reanimated 4.8.
 * - `shared`: Reanimated shared element transition; stable and on by default
 *   from 4.8, inside the `SharedTransitionBoundary` of each sandbox screen.
 * - `zoom`: Expo Router's Apple zoom; iOS 18+ only, a plain push elsewhere.
 */
export type CardTransition = 'shared' | 'zoom';

export const CARD_TRANSITION = 'shared' as CardTransition;

/** Tag shared by a card thumbnail and its demo's first section. */
export const sharedTagFor = (id: string) =>
  CARD_TRANSITION === 'shared' ? `demo-${id}` : undefined;
