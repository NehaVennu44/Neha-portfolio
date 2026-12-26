export interface NavItem {
  id: string;
  label: string;
}

export interface HeadingSegment {
  text: string;
  /** Sets the segment in Cormorant instead of DM Sans. */
  slab?: boolean;
  tracking?: 'normal' | 'tight';
}

/** A heading is a list of lines, and each line is a list of segments. */
export type HeadingContent = HeadingSegment[][];

export interface PersonaTag {
  label: string;
  x: number;
  compactX?: number;
  y: number;
  layer: 'back' | 'front';
}

export interface ExperienceItem {
  badge: string;
  company: string;
  role: string;
  period: string;
  summary: string;
  skills: string[];
  spacing: 'roomy' | 'compact';
}

export interface WorkflowStep {
  title: string;
  icon: string;
  body: string;
  aside: string;
}

export interface Project {
  name: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  theme: 'frost' | 'cream';
  /** Path of the case study page. */
  href: string;
}

export interface Article {
  title: string;
  topic: string;
  href: string;
}

export interface Toolbox {
  title: string;
  icon: string;
  tools: string[];
  /** Columns taken in the 6-column desktop grid. */
  span: 2 | 3 | 4 | 6;
}

export interface Topic {
  title: string;
  icon: string;
  body: string;
}

export interface Footnote {
  icon: string;
  text: string;
}

export interface InquiryOption {
  value: string;
  title: string;
  hint: string;
  /** Used as the email subject when this option is selected. */
  subject: string;
}

export interface ActionLinkContent {
  label: string;
  icon: string;
  href: string | null;
}
