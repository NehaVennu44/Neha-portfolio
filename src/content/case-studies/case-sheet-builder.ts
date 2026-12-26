/**
 * Copy and images for /work/case-sheet-builder.
 *
 * Images load by file name from src/assets/case-studies/case-sheet-builder.
 * Until a file exists, its slot shows a labelled placeholder.
 */
import type { HeadingContent } from '../types';
import type { ImageSlotContent } from './images';
import type { CaseStudyHeroContent } from './types';

export const templates = ['Cardiac', 'General', 'Diabetic Male', 'Diabetic Female', 'Diabetic Follow-up'];

export const hero: CaseStudyHeroContent = {
  project: 'Case Sheet Builder',
  category: 'Healthcare · B2B Web Application',
  heading: ['What if creating a medical case sheet', "didn't require building a new form"],
  headingEnd: 'every time?',
  intro: [
    'What started as a requirement to digitise five medical case sheets turned into an opportunity to design a flexible template-building experience.',
    'I designed an experience that allows hospital administrators to configure case-sheet templates and makes those templates accessible to doctors during video consultations.',
  ],
  details: [
    { label: 'My role', value: 'Product Designer' },
    { label: 'Timeline', value: 'Less than one month' },
    { label: 'Platform', value: 'Web application' },
    { label: 'Contribution', value: 'End-to-end product design' },
  ],
  image: {
    number: '01',
    file: 'case-sheet-builder/01-hero-builder',
    title: 'Main hero mockup',
    needed: 'The three-panel administrator builder, full desktop screen',
    alt: 'The three-panel Case Sheet Builder used by hospital administrators',
    size: [1512, 982],
  },
};

export const origin = {
  heading: [
    [{ text: 'It started with five' }],
    [{ text: 'different case sheets.', slab: true }],
  ] satisfies HeadingContent,
  note: 'Five documents,\none question.',
  body: [
    'The initial requirement was to convert five existing medical case-sheet documents into digital forms.',
    'Each document represented a different consultation or medical context. Simply recreating them as separate forms could solve the immediate requirement, but it raised a bigger question:',
  ],
  question:
    'Would administrators need a completely new form every time they wanted to introduce or customise a case sheet?',
  outcome: 'That question shifted the direction towards a more flexible solution.',
};

export const biggerQuestion = {
  heading: [
    [{ text: 'But did we really need' }],
    [{ text: 'five separate forms?', slab: true }],
  ] satisfies HeadingContent,
  body: 'Instead of treating each case sheet as an isolated form, I explored the possibility of a reusable builder. The idea was to give hospital administrators the flexibility to:',
  abilities: [
    'Create templates',
    'Add and organise sections',
    'Choose different field types',
    'Configure field options',
    'Build structured tables',
    'Preview the final template',
  ],
  outcome:
    'This moved the experience from a collection of fixed forms towards a configurable system.',
};

export const understanding = {
  heading: [
    [{ text: 'Before moving pixels,' }],
    [{ text: 'I needed to understand what was' }],
    [{ text: 'inside those documents.', slab: true }],
  ] satisfies HeadingContent,
  body: [
    'I reviewed the supplied case-sheet documents and explored a competitor product through its free trial to understand how form-building experiences handled different types of information.',
    'I looked at:',
  ],
  steps: [
    'Supplied documents',
    'Competitor exploration',
    'Content understanding',
    'Configuration approach',
  ],
  observations: [
    'How information was grouped into sections.',
    'Which fields were common across templates.',
    'Which fields needed different input types.',
    'Where dropdown options were required.',
    'Where structured tables were more suitable.',
  ],
  outcome:
    'This helped me think about the building blocks needed for a flexible configuration experience.',
};

export const builder = {
  heading: [
    [{ text: 'The real challenge was making' }],
    [{ text: 'flexibility feel organised.', slab: true }],
  ] satisfies HeadingContent,
  body: [
    'The administrator needed to configure multiple parts of a case sheet without losing track of the overall structure.',
    'I designed a three-panel builder layout to organise the configuration experience.',
  ],
  image: {
    number: '05',
    file: 'case-sheet-builder/05-builder-layout',
    title: 'Three-panel builder layout',
    needed: 'The builder at full size, with all three panels visible',
    alt: 'The builder screen with its three panels marked 1 to 3',
    size: [1397, 839],
  } satisfies ImageSlotContent,
  /** What each panel holds, and its marker position as a percentage of the image. */
  panels: [
    { text: 'The hospital admin menu, with Case-sheets selected.', x: 4, y: 8 },
    { text: 'Every section in the template, numbered and with its field count.', x: 18.6, y: 28.2 },
    {
      text: 'The selected section and its fields, with settings such as label, input type, helper text and required.',
      x: 39.3,
      y: 28.2,
    },
  ],
};

export const fields = {
  heading: [
    [{ text: 'Not every piece of information belongs' }],
    [{ text: 'in the same kind of field.', slab: true }],
  ] satisfies HeadingContent,
  body: [
    'A case sheet contains different kinds of information. A single input pattern would not be suitable for everything.',
    'The builder needed to support multiple field and component types so administrators could configure information according to the template requirements.',
  ],
  count: 17,
  countLabel: 'field and component types in the approved experience',
  image: {
    number: '06',
    file: 'case-sheet-builder/06-field-library',
    title: 'Field and component library',
    needed: 'All 17 field and component types, using the names in the product',
    alt: 'The 17 field and component types available in the builder',
  } satisfies ImageSlotContent,
};

export const tables = {
  heading: [
    [{ text: 'Some information needed more' }],
    [{ text: 'than a simple input field.', slab: true }],
  ] satisfies HeadingContent,
  body: [
    'Certain medical information is better represented as structured, related entries rather than a collection of unrelated inputs.',
    'For these requirements, I designed a repeatable table configuration experience. Administrators could configure:',
  ],
  options: ['Table columns', 'Column labels', 'Input types', 'Repeatable rows'],
  outcome: 'This allowed related information to be organised within a consistent structure.',
  configure: {
    number: '07',
    file: 'case-sheet-builder/07-table-configuration',
    title: 'Table configuration',
    needed: 'The table settings, showing columns, labels and input types',
    alt: 'Table configuration with its columns, labels and input types',
    size: [1107, 683],
  } satisfies ImageSlotContent,
  preview: {
    number: '08',
    file: 'case-sheet-builder/08-table-preview',
    title: 'Configured table',
    needed: 'The same table as it appears in the template',
    alt: 'The configured table as it appears in the template',
    size: [1456, 898],
  } satisfies ImageSlotContent,
};

export const reuse = {
  heading: [
    [{ text: 'Build it once.', slab: true }],
    [{ text: 'See how it comes together.' }],
  ] satisfies HeadingContent,
  body: [
    'The experience also needed to make template configuration easier to understand before finalising it.',
    'A new section starts from the Add section button in the side panel, which opens an empty section on the right.',
    'I included reusable sections and a template preview so administrators could organise content and review how the configured case sheet would appear.',
  ],
  addSection: {
    file: 'case-sheet-builder/09-add-section',
    alt: 'The end of the Sections side panel, with the Add section button',
    size: [288, 350],
    result: 'An empty section opens here',
  },
  preview: {
    number: '10',
    file: 'case-sheet-builder/10-template-preview',
    title: 'Template preview',
    needed: 'The full preview of a configured case sheet',
    alt: 'Preview of a configured case sheet',
    size: [1512, 982],
  } satisfies ImageSlotContent,
};

export const twoSides = {
  heading: [
    [{ text: 'The template is built by one person.' }],
    [{ text: 'Used by another.', slab: true }],
  ] satisfies HeadingContent,
  body: [
    'The administrator experience was only one part of the product. The configured templates were intended to be used by doctors during video consultations.',
    'I designed both sides of this experience. The goal was to make the connection between configuration and usage clear.',
  ],
  steps: [
    'Hospital administrator',
    'Creates and configures the template',
    'Doctor uses the case sheet during the consultation',
  ],
  admin: {
    label: 'Administrator',
    caption: 'For creating and customising templates.',
    image: {
      number: '11',
      file: 'case-sheet-builder/11-administrator-experience',
      title: 'Administrator experience',
      needed: 'The final administrator interface',
      alt: 'The administrator list of case-sheet templates, with a button to add a new one',
      size: [1512, 982],
    } satisfies ImageSlotContent,
  },
  doctor: {
    label: 'Doctor',
    caption: 'For accessing and using those templates during consultations.',
    image: {
      number: '12',
      file: 'case-sheet-builder/12-doctor-experience',
      title: 'Doctor experience',
      needed: 'The doctor interface during a video consultation',
      alt: 'A cardiology case sheet open beside the patient during a video consultation',
      size: [1512, 982],
    } satisfies ImageSlotContent,
  },
};

export const finalDesign = {
  heading: [
    [{ text: 'A flexible builder, from' }],
    [{ text: 'configuration to consultation.', slab: true }],
  ] satisfies HeadingContent,
  body: [
    'The final approved design brought the administrator and doctor experiences together into one product workflow.',
    'The design covered template configuration, different field and component types, reusable sections, table configuration, preview and the doctor-side experience.',
  ],
  main: {
    number: '13',
    file: 'case-sheet-builder/13-showcase',
    title: 'Final design',
    needed: 'A wide mockup of the final design',
    alt: 'The final case sheet design on a laptop',
    size: [2400, 1500],
  } satisfies ImageSlotContent,
};

export const contribution = {
  heading: [
    [{ text: 'A little bit of everything, from' }],
    [{ text: 'understanding to interface.', slab: true }],
  ] satisfies HeadingContent,
  items: [
    'Reviewing supplied requirements and medical documents',
    'Exploring competitor form-building experiences',
    'Understanding the template configuration needs',
    'Designing the three-panel administrator builder',
    'Designing the 17 field and component types',
    'Designing table configuration and reusable sections',
    'Designing the template preview',
    'Designing the doctor experience',
    'Creating the high-fidelity web application designs',
  ],
};

export const reflection = {
  heading: [
    [{ text: 'What this project' }],
    [{ text: 'taught me.', slab: true }],
  ] satisfies HeadingContent,
  body: [
    'This project helped me look beyond the immediate requirement of digitising a few forms.',
    'It made me think about how a one-time task could become a reusable product experience, and how flexibility can be introduced without making an interface difficult to understand.',
    'Designing both the administrator and doctor experiences also helped me consider how the configuration process connects to the eventual use of the case sheet.',
  ],
  status:
    'The designs were approved, but the product was not released into production, so I do not have post-launch usage data or measured outcomes to report.',
};
