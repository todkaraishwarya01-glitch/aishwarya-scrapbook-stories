import profilePortrait from "@/assets/profile-portrait.jpg";
import trekkingMountains from "@/assets/trekking-mountains.jpg";
import hackathonEvent from "@/assets/hackathon-event.jpg";
import judoDojo from "@/assets/judo-dojo.jpg";
import sketchbookArt from "@/assets/sketchbook-art.jpg";
import schoolStage from "@/assets/school-stage.jpg";
import lakeBoatsSunset from "@/assets/lake-boats-sunset.jpg.asset.json";
import mountainOverlookSunset from "@/assets/mountain-overlook-sunset.jpg.asset.json";
import zentangleNotebookSketch from "@/assets/zentangle-notebook-sketch.jpg.asset.json";
import watercolorPinkFlower from "@/assets/watercolor-pink-flower.jpg.asset.json";
import doodleJournalSketch from "@/assets/doodle-journal-sketch.jpg.asset.json";
import scienceExhibitionTrophy from "@/assets/science-exhibition-trophy.jpg.asset.json";
import scienceExhibitionProject from "@/assets/science-exhibition-project.jpg.asset.json";
import judoBeltPresentation from "@/assets/judo-belt-presentation.jpg.asset.json";

export const ASSETS = {
  profilePortrait,
  trekkingMountains,
  hackathonEvent,
  judoDojo,
  sketchbookArt,
  schoolStage,
};

export const CONTACT = {
  email: "todkaraishwarya01@gmail.com",
  phone: "+91 83694 43314",
  linkedin: "https://www.linkedin.com/in/aishwarya-todkar-b51172423/",
};

export const HERO_HIGHLIGHTS = [
  "Event Organisation",
  "Operations & Coordination",
  "Leadership",
  "Creativity",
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
  { name: "Getting everyone on the same page ", detail: "Connecting people and keeping everyone in the loop." },
  { name: "", detail: "Stepping up, taking ownership, and backing the team." },
  { name: "Public Speaking", detail: "Clear announcements and confident stage presence." },
  { name: "Communication", detail: "Bridging students, faculty, and participants effortlessly." },
  { name: "Boots on the ground ", detail: "Calm, hands-on coordination when the room gets busy." },
  { name: "Creative Thinking", detail: "Fresh angles for themes, layouts, and experiences." },
  { name: "Turning thoughts into ink", detail: "Clear copy, reflections, and storytelling." },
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
    title: "Inter-school H-ward competition ",
    subtitle: "Organising team",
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
    src: lakeBoatsSunset.url,
    caption:
      "Boats drifting across the lake as the sky turned orange — the quiet kind of evening you don't forget.",
    note: "Lake sunset",
  },
  {
    id: "trek-2",
    category: "trekking",
    src: mountainOverlookSunset.url,
    caption:
      "Reached the top just in time for sunset. Cold wind, warm light, and a view that made the climb worth it.",
    note: "Summit stop",
  },
  {
    id: "trek-3",
    category: "trekking",
    src: trekkingMountains,
    caption: "Golden hour along a Sahyadri ridge trail — worth every early-morning step.",
    note: "Western Ghats",
  },
  {
    id: "school-1",
    category: "school",
    src: scienceExhibitionTrophy.url,
    caption:
      "First place at the Inter-School H-Ward Science Exhibition 2023–24 — the trophy that still sits on my desk.",
    note: "1st Prize",
  },
  {
    id: "school-2",
    category: "school",
    src: scienceExhibitionProject.url,
    caption:
      "Our 'Green Bharat Hub' model bus stop, presented to the judges at the science exhibition.",
    note: "Science Exhibition",
  },
  {
    id: "school-3",
    category: "school",
    src: schoolStage,
    caption: "Exhibition hall buzzing during the Inter-School H-Ward Science Exhibition.",
    note: "St. Teresa's",
  },
  {
    id: "judo-1",
    category: "judo",
    src: judoBeltPresentation.url,
    caption:
      "The day my yellow belt was tied on — the handshake, the mats, and every fall that got me here.",
    note: "Shiai Judo Club",
  },
  {
    id: "judo-2",
    category: "judo",
    src: judoDojo,
    caption: "Quiet afternoon light on the tatami before inter-club competition prep.",
    note: "Shiai Judo Club",
  },
  {
    id: "sketch-1",
    category: "sketches",
    src: zentangleNotebookSketch.url,
    caption:
      "Zentangle patterns filled page by page until my hands slowed down and my head went quiet.",
    note: "Ink on notebook",
  },
  {
    id: "sketch-2",
    category: "sketches",
    src: watercolorPinkFlower.url,
    caption: "One pink blossom in watercolour and ink — painted one petal at a time.",
    note: "Watercolour & ink",
  },
  {
    id: "sketch-3",
    category: "sketches",
    src: doodleJournalSketch.url,
    caption:
      "A page of doodles that spilled out of a box — tiny characters, silly sounds, and my usual sign-off.",
    note: "Pen doodles",
  },
  {
    id: "sketch-4",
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