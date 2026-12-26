/**
 * All copy, links and images live here, so content can change without touching components.
 * A "\n" marks a line break from the design. It only applies at full desktop width.
 */
import arrowRight from '@/assets/icons/arrow-right.svg';
import arrowUpRight from '@/assets/icons/arrow-up-right.svg';
import brush from '@/assets/icons/brush.svg';
import bulb from '@/assets/icons/bulb.svg';
import compass from '@/assets/icons/compass.svg';
import documentIcon from '@/assets/icons/document.svg';
import draw from '@/assets/icons/draw.svg';
import flow from '@/assets/icons/flow.svg';
import globeSearch from '@/assets/icons/globe-search.svg';
import handshake from '@/assets/icons/handshake.svg';
import layers from '@/assets/icons/layers.svg';
import leaf from '@/assets/icons/leaf.svg';
import leafLight from '@/assets/icons/leaf-light.svg';
import location from '@/assets/icons/location.svg';
import mindGear from '@/assets/icons/mind-gear.svg';
import mindQuestion from '@/assets/icons/mind-question.svg';
import motion from '@/assets/icons/motion.svg';
import play from '@/assets/icons/play.svg';
import refresh from '@/assets/icons/refresh.svg';
import smile from '@/assets/icons/smile.svg';
import sparkle from '@/assets/icons/sparkle.svg';
import sparkleLight from '@/assets/icons/sparkle-light.svg';
import caseSheetBuilder from '@/assets/images/case-sheet-builder.webp';
import heydu from '@/assets/images/heydu.webp';
import styloSpace from '@/assets/images/stylo-space.webp';
import type {
  ActionLinkContent,
  Article,
  ExperienceItem,
  Footnote,
  HeadingContent,
  InquiryOption,
  NavItem,
  PersonaTag,
  Project,
  Topic,
  Toolbox,
  WorkflowStep,
} from './types';

export const nav: { links: NavItem[]; contact: NavItem } = {
  links: [
    { id: 'about', label: 'About me' },
    { id: 'workflow', label: 'Work flow' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
  ],
  contact: { id: 'contact', label: 'Contact' },
};

export const hero = {
  name: 'Neha Vennu',
  role: 'UI/UX Designer',
};

/**
 * Shown around the portrait on hover. Positions are pixels inside the 634 x 577 Figma component.
 * compactX replaces x below full desktop width, where the tags are larger relative to the portrait.
 */
export const personaTags: PersonaTag[] = [
  { label: 'Little-details lover', x: 221, y: 35, layer: 'back' },
  { label: 'Making pixels behave', x: 55, compactX: 8, y: 170, layer: 'back' },
  { label: 'Flow untangler', x: 489, y: 301, layer: 'back' },
  { label: 'Research rabbit-holer', x: 417, y: 187, layer: 'front' },
  { label: 'AI sidekick explorer', x: -30, y: 373, layer: 'front' },
  { label: 'Details? I notice them.', x: 486, compactX: 385, y: 366, layer: 'front' },
];

export const about = {
  eyebrow: 'Little about me',
  heading: [
    [{ text: 'Well' }, { text: 'Where', slab: true }],
    [{ text: 'Do I Start ?', slab: true, tracking: 'tight' }],
  ] satisfies HeadingContent,
  paragraphs: [
    {
      text: "I'm a UI/UX Designer who likes asking questions, connecting dots and figuring out why things work the way they do.",
      width: 584,
    },
    {
      text: 'I enjoy taking complicated ideas, untangling the mess a little and turning them into experiences that just make sense.',
      width: 707,
    },
    {
      text: "Some days you'll find me mapping user journeys, some days moving pixels around in Figma, and other days experimenting with AI to see what we can make together.",
      width: 852,
    },
  ],
  facts: [
    { icon: location, text: 'Based in\nHyderabad, India' },
    { icon: sparkleLight, text: 'Designing digital\nproducts across domains' },
    { icon: leafLight, text: 'Curious about\ndesign, psychology & tech' },
  ],
};

export const experience = {
  heading: [
    [{ text: 'A few chapters' }],
    [{ text: 'of my' }, { text: 'design', slab: true }, { text: ' journey.' }],
  ] satisfies HeadingContent,
  subtitle: "Places I've been, and how I've grown along the way.",
  subtitleIcon: smile,
  note: 'Learning,\ndesigning,\nand loving it!',
  items: [
    {
      badge: 'Currently growing at',
      company: 'Interakt Techsol',
      role: 'UI/UX Designer',
      period: 'Mar 2025 – Present',
      summary:
        'Turning requirements into intuitive experiences across multiple\ndigital products.',
      skills: ['UX Strategy', 'Product Design', 'Prototyping'],
      spacing: 'roomy',
    },
    {
      badge: 'My first design chapter',
      company: 'WTA Studios',
      role: 'UI/UX Design Intern',
      period: 'Nov 2024 – Jan 2025',
      summary: 'Exploring design, research and usability testing for real products.',
      skills: ['Research', 'Wireframes', 'UI Design'],
      spacing: 'compact',
    },
  ] satisfies ExperienceItem[],
};

export const workflow = {
  heading: [
    [{ text: 'No magic wand. Just' }],
    [{ text: 'a little' }, { text: 'method.', slab: true }],
  ] satisfies HeadingContent,
  note: 'Curiosity first,\npixels second.',
  steps: [
    {
      title: "First, let's understand.",
      icon: mindQuestion,
      body: "What's the problem? Who are we solving it\nfor? What does the product actually need?",
      aside: 'I start by understanding the requirements,\ncontext and available user insights.',
    },
    {
      title: 'Time to explore.',
      icon: compass,
      body: 'A little research, competitor digging,\nreference hunting and sometimes asking AI to\nhelp me explore possibilities.',
      aside: "I'm not looking for pretty screens just yet. I'm\nlooking for useful ideas.",
    },
    {
      title: "Let's connect the dots.",
      icon: flow,
      body: "Now it's time to organize the chaos.",
      aside:
        'I work on information architecture, user flows\nand navigation so everything has a place and\na purpose.',
    },
    {
      title: 'Make it take shape.',
      icon: draw,
      body: 'From rough wireframes to high-fidelity\ninterfaces, this is where ideas start looking\nlike actual products.',
      aside: 'Time to think about layouts, interactions,\nhierarchy and all those little details.',
    },
    {
      title: 'Bring it to life.',
      icon: play,
      body: 'Clickable prototypes, interaction explorations\nand sometimes a little AI-assisted\nexperimentation using tools like Claude\nand Replit.',
      aside: 'Because seeing an idea in action makes a\nworld of difference.',
    },
    {
      title: 'Not quite done yet!',
      icon: refresh,
      body: 'Review, refine, get feedback and work with\ndevelopers to make sure the experience\ntranslates well into the actual product.',
      aside: 'Good design is rarely a one-and-done thing.',
    },
  ] satisfies WorkflowStep[],
};

export const projects = {
  heading: [
    [{ text: "Enough about me. Let's" }],
    [{ text: 'look at some' }, { text: 'work!', slab: true }],
  ] satisfies HeadingContent,
  note: 'Crafted with care\n& real user flows.',
  linkLabel: 'View Case Study',
  linkIcon: arrowRight,
  items: [
    {
      name: 'Case Sheet Builder',
      category: 'Healthcare · Web Application',
      summary:
        'Turning complex documentation needs into a more flexible experience for healthcare teams.',
      image: caseSheetBuilder,
      imageAlt: 'A cardiology case sheet in the Case Sheet Builder web app on a laptop',
      theme: 'frost',
      href: '/work/case-sheet-builder',
    },
    {
      name: 'Heydu',
      category: 'Education · Community Platform',
      summary:
        'Bringing students, faculty and campus\ncommunication together through a\nconnected digital experience.',
      image: heydu,
      imageAlt: 'The Heydu campus community app open on a phone',
      theme: 'frost',
      href: '/work/heydu',
    },
    {
      name: 'Stylo Space',
      category: 'Interior Design · B2B SaaS',
      summary:
        'Interior design projects come with a lot of\nmoving parts. This platform brings project\nplanning, room configuration, materials and\ncosting into one workflow.',
      image: styloSpace,
      imageAlt: 'The Stylo Space projects screen on a laptop',
      theme: 'cream',
      href: '/work/stylo-space',
    },
  ] satisfies Project[],
};

/** Medium posts, listed directly below the projects. */
export const articles = {
  label: 'Articles on Medium',
  linkLabel: 'Read on Medium',
  items: [
    {
      title: 'When a Simple Form-Building Task Becomes a Product Design Challenge',
      topic: 'Product Design',
      href: 'https://medium.com/@himavennu/when-a-simple-form-building-task-becomes-a-product-design-challenge-327bc24cedc4?sharedUserId=himavennu',
    },
    {
      title: 'Building Faster Isn’t the Same as Building Better',
      topic: 'Design Process',
      href: 'https://medium.com/@himavennu/building-faster-isnt-the-same-as-building-better-e27659b2895b?sharedUserId=himavennu',
    },
  ] satisfies Article[],
};

export const skills = {
  eyebrow: 'My little toolbox',
  heading: [
    [{ text: 'A few things I like', tracking: 'normal' }],
    [{ text: 'working.', slab: true, tracking: 'tight' }, { text: 'with.' }],
  ] satisfies HeadingContent,
  note: 'Always room\nfor one more tool!',
  toolboxes: [
    { title: 'Where ideas take shape', icon: brush, tools: ['Figma', 'FigJam'], span: 2 },
    {
      title: 'Where I figure things out',
      icon: globeSearch,
      tools: ['Competitor Analysis', 'Secondary Research', 'Visual Research', 'Heuristic Evaluation'],
      span: 4,
    },
    {
      title: 'Where the design happens',
      icon: layers,
      tools: [
        'User Flows',
        'Information Architecture',
        'Wireframing',
        'UI Design',
        'Interaction Design',
        'Prototyping',
        'Design Systems',
      ],
      span: 6,
    },
    {
      title: 'My AI sidekicks',
      icon: sparkle,
      tools: ['Claude', 'ChatGPT', 'Google AI Studio', 'Replit'],
      span: 3,
    },
    {
      title: 'Where things come together',
      icon: handshake,
      tools: ['Developer Collaboration', 'Design Documentation', 'Design Handoff'],
      span: 3,
    },
  ] satisfies Toolbox[],
  footnote: {
    icon: leaf,
    text: "A little note: Tools change, ideas evolve, and I'm always happy to add something new to the toolbox.",
  } satisfies Footnote,
};

export const exploring = {
  eyebrow: 'Still learning, still exploring',
  heading: [
    [{ text: 'Apparently, my curiosity' }],
    [{ text: "doesn't have an" }, { text: 'off switch.', slab: true }],
  ] satisfies HeadingContent,
  note: 'Always chasing\nthe next "why?"',
  topics: [
    {
      title: 'AI + Design',
      icon: sparkle,
      body: 'Exploring how AI can help with research, visual exploration,\nrapid prototyping and bringing design ideas to life. Not to\nreplace the thinking, but to make more room for it.',
    },
    {
      title: 'Product thinking',
      icon: bulb,
      body: 'Getting better at understanding the bigger picture: user\nneeds, business goals and the decisions that connect\nthe two.',
    },
    {
      title: 'Motion & interaction',
      icon: motion,
      body: 'Experimenting with animations, interactions and those tiny\ndetails that make a digital experience feel alive.',
    },
    {
      title: 'Design psychology',
      icon: mindGear,
      body: 'Learning more about how people think, make decisions,\nperceive information and interact with products.',
    },
  ] satisfies Topic[],
  footnote: {
    icon: compass,
    text: 'Still learning. Still experimenting. Still finding new rabbit holes to fall into.',
  } satisfies Footnote,
};

export const contact = {
  eyebrow: 'Before you wander off!',
  heading: [
    [{ text: 'Well, that was a' }],
    [{ text: 'little' }, { text: 'about me.', slab: true }],
  ] satisfies HeadingContent,
  question: 'Now tell me how can I join You ?',
  options: [
    { value: 'full-time', title: 'Full-time\nemployee', hint: 'A role on your team.', subject: 'Full-time role' },
    { value: 'freelance', title: 'Freelancer', hint: 'A project with a start\nand an end.', subject: 'Freelance project' },
    { value: 'contract', title: 'Contract', hint: 'A second pair of eyes\non your product.', subject: 'Contract work' },
    { value: 'other', title: 'Other', hint: 'Something else. Tell\nme what.', subject: 'Hello Neha' },
  ] satisfies InquiryOption[],
  emailLabel: 'Say hello',
  email: 'himavennu@gmail.com',
  linksLabel: 'Find me elsewhere',
  links: [
    { label: 'LinkedIn', icon: arrowUpRight, href: 'https://www.linkedin.com/in/nehavennu/' },
    // The PDF is in public/. Replace the file there to update the resume.
    { label: 'Resume', icon: documentIcon, href: `${import.meta.env.BASE_URL}Neha-Vennu-Resume.pdf` },
  ] satisfies ActionLinkContent[],
};

export const signature = {
  name: 'Neha Vennu',
  roles: 'UI/UX Designer · Product Designer',
  copyright: '© 2026 Neha Vennu',
};
