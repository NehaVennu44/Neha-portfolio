/**
 * Copy and images for /work/heydu.
 *
 * Images load by file name from src/assets/case-studies/heydu.
 * Until a file exists, its slot shows a labelled placeholder.
 */
import type { HeadingContent } from '../types';
import type { ImageSlotContent } from './images';
import type { CaseStudyHeroContent } from './types';

export const hero: CaseStudyHeroContent = {
  project: 'Heydu: Campus Community Experience',
  category: 'Education · Mobile Application · Web Experience',
  heading: ['A campus has a lot going on.', 'So why should everything'],
  headingEnd: 'feel disconnected?',
  intro: [
    'College life involves a lot of moving parts. Students need updates and learning resources, staff need ways to share information, and college administrators need to manage things across the campus.',
    "I worked on a digital campus experience that brought these different needs into one platform, including role-based mobile experiences, a learning and personality-development module called C-RAP, and the product's branding website.",
  ],
  details: [
    { label: 'My role', value: 'UI/UX Designer' },
    { label: 'Timeline', value: 'About two months for the app, ten days for the website' },
    { label: 'Platform', value: 'Mobile application and website' },
    { label: 'Contribution', value: 'Role-based mobile flows, all of C-\u2060RAP and the branding website' },
  ],
  image: {
    number: '01',
    file: 'heydu/01-hero-preview',
    title: 'Main project preview',
    needed: 'The mobile app and the branding website together',
    alt: 'Three Heydu mobile screens: the splash screen, the welcome screen and the campus feed',
    size: [1512, 982],
  },
};

export const inherited = {
  heading: [
    [{ text: "I wasn't starting" }],
    [{ text: 'with a blank canvas.', slab: true }],
  ] satisfies HeadingContent,
  body: [
    'I joined after the previous designer had left, so there was already some groundwork in place: existing screens, role-based wireframes in Miro and a few college references.',
    'Before drawing anything new, I went through all of it. I wanted to know what was already designed, how each role was expected to use the app and what still needed attention.',
    'That material became my starting point, and I continued shaping the mobile experience from there.',
  ],
};

export const roles = {
  heading: [
    [{ text: 'One campus. Three different' }],
    [{ text: 'ways of using it.', slab: true }],
  ] satisfies HeadingContent,
  body: [
    "The app wasn't meant to look and behave exactly the same for everyone. Students, staff and college administrators each had a different part to play on campus.",
    'So I organised the mobile flows around the roles. For each one, I worked out what they needed to reach, and structured the experience around that.',
  ],
  groups: [
    {
      name: 'Students',
      caption: 'The Classes tab shows posts from students and lecturers, with announcements and study material in the bottom menu.',
      image: {
        number: '03 and 04',
        file: 'heydu/04-student',
        title: 'Student experience',
        needed: 'The main student screens',
        alt: 'The Classes tab in the student view, with a post from a student and one from a lecturer',
        size: [859, 792],
      } as ImageSlotContent,
    },
    {
      name: 'Staff',
      caption: 'Staff have a student directory. They can search it, filter by department and open a student’s profile.',
      image: {
        number: '03 and 05',
        file: 'heydu/05-staff',
        title: 'Staff experience',
        needed: 'The main staff screens',
        alt: 'The staff view of the student directory, with a search bar, a filter and View Profile buttons',
        size: [859, 792],
      } as ImageSlotContent,
    },
    {
      name: 'College',
      caption: 'The college has its own profile, with its posts, saved items and an option to edit.',
      image: {
        number: '03 and 06',
        file: 'heydu/06-college',
        title: 'College experience',
        needed: 'The main college screens',
        alt: 'A college profile in the Heydu app, with a cover photo, an edit button and the posts tab open',
        size: [859, 792],
      } as ImageSlotContent,
    },
  ],
};

export const campus = {
  heading: [
    [{ text: "There's more to college life" }],
    [{ text: 'than just getting updates.', slab: true }],
  ] satisfies HeadingContent,
  body: [
    'Some parts of the app were about communication. Posts from lecturers and students share one feed, split into My College and Classes, and Announcements has its own place in the bottom menu.',
    'Writing a post follows the same split. You choose My College or Classes first, then add text, photos or a file.',
  ],
  feed: {
    number: '07',
    file: 'heydu/07-campus-feed',
    title: 'Campus feed',
    needed: 'The home feed with posts',
    alt: 'The My College feed, with a post from a lecturer about an exam and one from a student about a hackathon',
    size: [859, 792],
  } satisfies ImageSlotContent,
  post: {
    number: '07',
    file: 'heydu/07-create-post',
    title: 'Create a post',
    needed: 'The screen for writing a post',
    alt: 'Writing a post, with My College selected and buttons for photos, the camera and attachments',
    size: [756, 982],
  } satisfies ImageSlotContent,
  materialsBody: [
    'Study material serves a different purpose, so it sits apart from the feed.',
    'Material is its own space, organised the way a college already is: by year, batch, department and subject. You can download one file, or everything in a subject at once.',
  ],
  materials: {
    number: '08',
    file: 'heydu/08-materials',
    title: 'Academic material',
    needed: 'The Material screen',
    alt: 'The Material screen, with year filters and downloadable files for Python programming',
    size: [756, 982],
  } satisfies ImageSlotContent,
};

export const crap = {
  heading: [
    [{ text: 'And then there was C-RAP.', slab: true }],
    [{ text: 'A whole experience within the experience.' }],
  ] satisfies HeadingContent,
  body: [
    'C-RAP was a dedicated learning and personality-development experience within the platform. I designed all of it: the sections, the learning stages and the journeys through each topic.',
    'I didn’t want to treat it as just another screen inside the app, so I worked through how its different parts would connect.',
  ],
  overview: {
    number: '09',
    file: 'heydu/09-crap-overview',
    title: 'C-RAP overview',
    needed: 'The C-RAP start screen',
    alt: 'The C-RAP start screen, with an intro video, four career path cards and numbered steps',
    size: [1512, 982],
  } satisfies ImageSlotContent,
  overviewNote:
    'It opens with a one-minute intro that explains how the journey works. After that, everything is a list of numbered steps, and each step shows whether it’s completed or in progress.',
};

export const journey = {
  heading: [
    [{ text: 'Different topics, different stages,' }],
    [{ text: 'one learning journey.', slab: true }],
  ] satisfies HeadingContent,
  body: 'C-RAP had five main sections. Personality Development alone covered four topics, and the learning moved through three stages. This is how it all fits together:',
  map: {
    root: 'C-RAP',
    sections: [
      'Intro',
      'Personality Development',
      'My First Job Simulation',
      'Questions',
      'Road Map',
    ],
    /** The section that the topics belong to. */
    openSection: 'Personality Development',
    topics: ['Time Management', 'Active Listening', 'Speaking Up', 'Ownership'],
    stages: ['Entry', 'Medium', 'Advanced'],
  },
  outcome:
    'My job was to present all of these topics and stages in a way people could explore without getting lost.',
};

export const together = {
  heading: [
    [{ text: 'Different pieces, one connected' }],
    [{ text: 'campus experience.', slab: true }],
  ] satisfies HeadingContent,
  body: 'The role-based mobile flows, C-RAP and the website each had their own purpose, but they all belong to the same product.',
  image: {
    number: '15',
    file: 'heydu/15-final-showcase',
    title: 'Final design',
    needed: 'One strong mockup of the final design',
    alt: 'The Heydu app on a phone held in one hand, showing a college profile',
    size: [2367, 1331],
  } satisfies ImageSlotContent,
};

export const contribution = {
  heading: [
    [{ text: 'A little bit of everything,' }],
    [{ text: 'across the campus experience.', slab: true }],
  ] satisfies HeadingContent,
  items: [
    'Reviewing existing designs and Miro wireframes',
    'Understanding the product requirements',
    'Designing mobile application flows',
    'Working on the student, staff and college experiences',
    'Designing the complete C-RAP experience',
    'Designing the branding website',
    'Creating high-fidelity screens and prototypes',
  ],
};

export const closing = {
  heading: [
    [{ text: 'Some projects are about building.' }],
    [{ text: 'Others are about picking up' }],
    [{ text: 'where someone left off.', slab: true }],
  ] satisfies HeadingContent,
  body: [
    'On Heydu I worked with a foundation someone else had started, got to know its different user roles and kept shaping the experience across mobile and web.',
    'The part I enjoyed most was C-RAP, because I got to design a complete experience within the larger app instead of isolated screens.',
  ],
  status:
    'The application was developed, but its release is paused. So I can show the design work and its structure, but not usage or results.',
};
