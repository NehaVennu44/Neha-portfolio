/**
 * Copy and images for /work/stylo-space.
 *
 * Images load by file name from src/assets/case-studies/stylo-space.
 * A stage without a supplied screen shows its text only.
 */
import type { HeadingContent } from '../types';
import type { ImageSlotContent } from './images';
import type { CaseStudyHeroContent } from './types';

export interface Stage {
  name: string;
  text: string;
  /** Screens that are not supplied yet are left out of the page. */
  images: ImageSlotContent[];
}

export const hero: CaseStudyHeroContent = {
  project: 'Stylo Space: Interior Project Management',
  category: 'B2B SaaS · Interior Design',
  heading: ['Bringing every part of an', 'interior project into'],
  headingEnd: 'one organised workflow.',
  intro: [
    'Interior projects come with a lot of moving parts. Client details, rooms, materials, configurations, costs and quotations. I worked on bringing these pieces together into a structured workflow that makes project management easier to follow.',
    'I worked on the product from scratch in about a month. The initial requirements and an AI-generated prototype were my starting references.',
  ],
  details: [
    { label: 'My role', value: 'UI/UX Designer' },
    { label: 'Timeline', value: 'One month' },
    { label: 'Platform', value: 'Web application' },
    { label: 'Contribution', value: 'From product understanding and workflow to UI design' },
  ],
  image: {
    number: '01',
    file: 'stylo-space/01-hero',
    title: 'Main project preview',
    needed: 'The Operations Hub or the strongest application screen',
    alt: 'The Stylo Space projects screen on a laptop, with a search bar, status filters and project cards',
    size: [2400, 1500],
  },
};

export const context = {
  heading: [
    [{ text: "First, let's understand" }],
    [{ text: "what we're organising.", slab: true }],
  ] satisfies HeadingContent,
  body: [
    'Stylo Space was envisioned as one place for interior design firms, independent designers and turnkey contractors to manage the different parts of their projects.',
    'It needed to support everything from collecting client information to preparing the quotation. So I had to understand how each stage connects to the next, instead of treating them as separate screens.',
  ],
  parts: ['Client details', 'Rooms', 'Materials', 'Configurations', 'Costs', 'Quotations'],
};

export const challenge = {
  heading: [
    [{ text: 'Lots of information. Multiple stages.' }],
    [{ text: 'One workflow.', slab: true }],
  ] satisfies HeadingContent,
  body: [
    'The challenge was to organise different project activities into a workflow that felt structured without making the experience overwhelming.',
    'Each stage had its own information and purpose, but they all needed to work together as part of the same project journey.',
  ],
  question:
    'How might we organise multiple stages of an interior design project into a workflow that feels clear, connected and easy to manage?',
};

export const process = {
  heading: [
    [{ text: 'Before designing screens,' }],
    [{ text: 'I needed to connect the dots.', slab: true }],
  ] satisfies HeadingContent,
  body: [
    'I started with the requirements and the AI-generated prototype. They gave me a sense of the product direction and the information each stage needed.',
    'From there, I defined the workflow, organised the information architecture and mapped the user flows before moving into the interface.',
  ],
  steps: [
    'Understanding the requirements',
    'Defining the workflow',
    'Organising the information architecture',
    'Mapping user flows',
    'Designing the interface',
  ],
};

export const hub = {
  heading: [
    [{ text: 'Everything starts' }],
    [{ text: 'from one place.', slab: true }],
  ] satisfies HeadingContent,
  body: [
    'The Operations Hub is the central dashboard. Every project sits here as a card, with its status, client, number of rooms and estimate.',
    'I wanted people to know where each project stands before opening it. From here they can search, filter by status or start a new one.',
  ],
  image: {
    number: '05',
    file: 'stylo-space/05-operations-hub',
    title: 'Operations Hub',
    needed: 'The full dashboard at desktop size',
    alt: 'The Stylo Space projects screen, with search, status filters and a card for each project',
    size: [1512, 982],
  } satisfies ImageSlotContent,
};

export const workflow = {
  heading: [
    [{ text: 'One project.' }],
    [{ text: 'Five connected stages.', slab: true }],
  ] satisfies HeadingContent,
  body: 'The core experience follows a five-stage workflow. Each stage captures a different part of the project, gradually bringing everything together.',
  stages: [
    {
      name: 'Client KYC & Material-Brand Matrix',
      text: 'Start with the client information and the material and brand details the project needs. This is where the initial project information comes together.',
      images: [
        {
          number: '06',
          file: 'stylo-space/06-client-kyc',
          title: 'Client KYC',
          needed: 'The client information screen',
          alt: 'The Client KYC screen in Stylo Space',
        },
        {
          number: '06',
          file: 'stylo-space/06-material-brand-matrix',
          title: 'Material-Brand Matrix',
          needed: 'The material and brand selection screen',
          alt: 'The Material-Brand Matrix screen in Stylo Space',
        },
      ],
    },
    {
      name: 'Rooms',
      text: 'Next comes the room setup. Each room is a card that shows how many units it holds. Pick one to configure, or add a new room.',
      images: [
        {
          number: '07',
          file: 'stylo-space/07-rooms',
          title: 'Rooms',
          needed: 'The room setup screen',
          alt: 'The Rooms stage, with cards for five rooms and the number of units in each',
          size: [1512, 982],
        },
      ],
    },
    {
      name: 'Configure',
      text: 'This is where the details live, so I kept it to one room at a time. Each unit has its own dimensions, design and materials, with the budget always in view.',
      images: [
        {
          number: '08',
          file: 'stylo-space/08-configure',
          title: 'Configure',
          needed: 'The configuration screen for a room',
          alt: 'The Configure stage, with the units in a room on the left and the design options for one unit on the right',
          size: [1512, 982],
        },
      ],
    },
    {
      name: 'Summary',
      text: 'Once the configurations are done, the summary gives a clearer overview of the whole project.',
      images: [
        {
          number: '09',
          file: 'stylo-space/09-summary',
          title: 'Summary',
          needed: 'The project summary screen',
          alt: 'The Summary stage in Stylo Space',
        },
      ],
    },
    {
      name: 'Quotation',
      text: 'The final stage turns everything into one estimate, with the cost of each room, the discount, GST and the grand total. It can be exported as a PDF, Excel or Word file.',
      images: [
        {
          number: '10',
          file: 'stylo-space/10-quotation',
          title: 'Quotation',
          needed: 'The quotation screen, or its export view',
          alt: 'The export screen, with a project overview, room costs, the grand total and three export formats',
          size: [1512, 982],
        },
      ],
    },
  ] as Stage[],
};

export const together = {
  heading: [
    [{ text: "And here's how" }],
    [{ text: 'the pieces come together.', slab: true }],
  ] satisfies HeadingContent,
  body: 'Instead of a set of unrelated tasks, the project follows one path, from the first client details to the final quotation.',
  image: {
    number: '11',
    file: 'stylo-space/11-complete-workflow',
    title: 'The complete workflow',
    needed: 'One wide mockup with screens from all five stages',
    alt: 'The Rooms stage on a laptop, with the five workflow stages along the top',
    size: [2400, 1500],
  } satisfies ImageSlotContent,
};

export const contribution = {
  heading: [
    [{ text: 'A little bit of everything,' }],
    [{ text: 'from structure to screens.', slab: true }],
  ] satisfies HeadingContent,
  items: [
    'Understanding product requirements',
    'Exploring the initial AI-generated prototype',
    'Defining the overall workflow',
    'Organising the information architecture',
    'Mapping user flows',
    'Designing the Operations Hub',
    'Designing the five-stage project workflow',
    'Creating the UI for the web application',
  ],
};

export const reflection = {
  heading: [
    [{ text: 'What I took away' }],
    [{ text: 'from this project.', slab: true }],
  ] satisfies HeadingContent,
  body: [
    'Working on Stylo Space helped me think beyond individual screens and focus more on how different parts of a product connect.',
    'It was a good exercise in taking a broad set of requirements, finding the structure within them and turning that structure into an interface.',
  ],
  takeaway: 'Sometimes the real design work happens before opening Figma.',
};
