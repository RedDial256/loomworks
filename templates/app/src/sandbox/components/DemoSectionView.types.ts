import type { DemoSection } from '../demos.types';

export type DemoSectionViewProps = {
  section: DemoSection;
  /** Shared transition tag for the content, when the card thumbnail shows it. */
  sharedTag?: string;
};
