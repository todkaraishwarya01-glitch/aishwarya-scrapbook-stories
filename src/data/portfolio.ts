import profilePortrait from "@/assets/profile-portrait.jpg";
import trekkingMountains from "@/assets/trekking-mountains.jpg";
import hackathonEvent from "@/assets/hackathon-event.jpg";
import judoDojo from "@/assets/judo-dojo.jpg";
import sketchbookArt from "@/assets/sketchbook-art.jpg";
import schoolStage from "@/assets/school-stage.jpg";

export const ASSETS = {
  profilePortrait,
  trekkingMountains,
  hackathonEvent,
  judoDojo,
  sketchbookArt,
  schoolStage,
};

export const HERO_HIGHLIGHTS = [
  "Event Organisation",
  "Operations & Coordination",
  "Leadership",
  "Creativity",
];

export interface ExperienceItem {
  id: string;
  title: string;
  organisation: string;
  tag: string;
  image: string;
  imageAlt: string;
  points: string[];
  note: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "house-captain",
    title: "House Captain",
    organisation: "St. Teresa's Convent High School",
    tag: "Leadership & Events",
    image: schoolStage,
    imageAlt: "School annual day and event hall",
    points: [
      "Leadership and team coordination across grades.",
      "Organised Annual Day and Teachers' Day celebrations.",
      "Coordinated multiple inter-house sports competitions.",
      "Worked with students and teachers to ensure smooth event execution.",
    ],
    note: "Where I first fell in love with behind-the-scenes planning!",
  },
  {
    id: "science-exhibition",
    title: "Inter-School H-Ward Science Exhibition",
    organisation: "Organising Team & 1st Place Winner",
    tag: "Organising + Competition",
    image: schoolStage,
    imageAlt: "Science exhibition project displays",
    points: [
      "First year: Part of the organising team when the exhibition was hosted at my school.",
      "Second year: Participated and secured First Place in the Senior Project category.",
    ],
    note: "Both sides of the table — running it & winning it.",
  },
  {
    id: "bit-n-build",
    title: "Bit N Build — GDG Hackathon Volunteer",
    organisation: "Google Developer Group · FR.CRCE",
    tag: "Live Event Operations",
    image: hackathonEvent,
    imageAlt: "Hackathon volunteers coordinating student teams",
    points: [
      "Volunteered at a high-energy technical hackathon.",
      "Contributed to on-ground event operations and logistics.",
      "Made announcements and communicated with participants.",
      "Coordinated with fellow volunteers and handled unexpected situations live.",
    ],
    note: "Nothing beats the buzz of a live hackathon floor.",
  },
  {
    id: "shiai-judo",
    title: "Shiai Judo Club",
    organisation: "Active Member & Competition Organiser",
    tag: "Discipline & Teamwork",
    image: judoDojo,
    imageAlt: "Sunlit Judo dojo with tatami mats and judogi",
    points: [
      "Active involvement in Judo training and practice.",
      "Helped organise inter-club Judo competitions.",
      "Developed discipline, consistency, resilience and teamwork.",
    ],
    note: "Fall seven times, stand up eight.",
  },
];

export interface SkillItem {
  name: string;
  featured?: boolean;
  detail: string;
}

export const SKILLS: SkillItem[] = [
  {
    name: "Event Planning & Execution",
    featured: true,
    detail: "From rough timelines and checklists to making sure every moment runs on schedule.",
  },
  {
    name: "Operations Management",
    featured: true,
    detail: "Keeping logistics, volunteers, and moving parts aligned so teams can focus.",
  },
  { name: "Team Coordination", detail: "Connecting people and keeping everyone in the loop." },
  { name: "Leadership", detail: "Stepping up, taking ownership, and backing the team." },
  { name: "Public Speaking", detail: "Clear announcements and confident stage presence." },
  { name: "Communication", detail: "Bridging students, faculty, and participants effortlessly." },
  { name: "On-ground Management", detail: "Calm, hands-on coordination when the room gets busy." },
  { name: "Problem-solving Under Pressure", detail: "Quick thinking when live plans shift." },
  { name: "Adaptability", detail: "Comfortable jumping into new roles and unfamiliar setups." },
  { name: "Creative Thinking", detail: "Fresh angles for themes, layouts, and experiences." },
  { name: "Writing", detail: "Clear copy, reflections, and storytelling." },
];

export const ACHIEVEMENTS = [
  {
    number: "01",
    title: "First Place — Senior Project Category",
    subtitle: "Inter-School H-Ward Science Exhibition",
  },
  {
    number: "02",
    title: "House Captain",
    subtitle: "St. Teresa's Convent High School",
  },
  {
    number: "03",
    title: "Organising Team",
    subtitle: "Inter-School H-Ward Science Exhibition",
  },
  {
    number: "04",
    title: "Hackathon Volunteer",
    subtitle: "Bit N Build, GDG",
  },
  {
    number: "05",
    title: "Organising Team",
    subtitle: "Inter-Club Judo Competitions — Shiai Judo Club",
  },
];

export type GalleryCategory =
  | "trekking"
  | "school"
  | "judo"
  | "sketches"
  | "writing";

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string; blurb: string }[] = [
  { id: "trekking", label: "Trekking & Travel", blurb: "Mountains, trails, and new horizons." },
  { id: "school", label: "School Days", blurb: "House Captain memories, stages, and exhibitions." },
  { id: "judo", label: "Judo", blurb: "On the mat and behind inter-club competitions." },
  { id: "sketches", label: "Sketches & Art", blurb: "Pencil drawings, doodles, and visual notes." },
  { id: "writing", label: "Writing & Reading", blurb: "Original excerpts, book notes, and reflections." },
];

export interface GalleryPhoto {
  id: string;
  category: Exclude<GalleryCategory, "writing">;
  src: string;
  caption: string;
  note?: string;
  custom?: boolean;
}

export interface WritingEntry {
  id: string;
  kind: "Original Writing" | "Favourite Book";
  title: string;
  excerpt: string;
  note?: string;
  custom?: boolean;
}

export const DEFAULT_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "trek-1",
    category: "trekking",
    src: trekkingMountains,
    caption: "Golden hour along a Sahyadri ridge trail — worth every early-morning step.",
    note: "Western Ghats",
  },
  {
    id: "school-1",
    category: "school",
    src: schoolStage,
    caption: "Exhibition hall buzzing during the Inter-School H-Ward Science Exhibition.",
    note: "St. Teresa's",
  },
  {
    id: "judo-1",
    category: "judo",
    src: judoDojo,
    caption: "Quiet afternoon light on the tatami before inter-club competition prep.",
    note: "Shiai Judo Club",
  },
  {
    id: "sketch-1",
    category: "sketches",
    src: sketchbookArt,
    caption: "Graphite mountain landscapes and botanical studies from my sketchbook.",
    note: "Pencil on paper",
  },
];

export const DEFAULT_WRITINGS: WritingEntry[] = [
  {
    id: "write-1",
    kind: "Original Writing",
    title: "The Magic Happens Before the Doors Open",
    excerpt:
      "Most people remember the applause when an event begins. I remember the quiet 7 AM hallway — taping signs, checking mics, and watching a room slowly come alive.",
    note: "Personal journal note",
  },
  {
    id: "write-2",
    kind: "Favourite Book",
    title: "Stories That Make You Curious",
    excerpt:
      "I keep a running list of books that shift how I look at people, places, and problem-solving — always with pencil underlines in the margins.",
    note: "Reading shelf",
  },
];

export const BEYOND_INTERESTS = [
  { title: "Trekking", note: "Chasing sunrise ridges & muddy trails" },
  { title: "Travelling", note: "New towns, local stories, window seats" },
  { title: "Judo", note: "Balance, grit & showing up every week" },
  { title: "Sketching", note: "Graphite pencils & quiet afternoons" },
  { title: "Writing", note: "Turning half-formed thoughts into words" },
  { title: "Reading", note: "Dog-eared pages & late-night chapters" },
  { title: "Exploring New Opportunities", note: "Saying yes & figuring it out along the way" },
];