import type { ImageSlotContent } from './images';

export interface CaseStudyHeroContent {
  project: string;
  category: string;
  /** Headline lines in DM Sans. The last line, in Cormorant, is headingEnd. */
  heading: string[];
  headingEnd: string;
  intro: string[];
  details: { label: string; value: string }[];
  image: ImageSlotContent;
}
