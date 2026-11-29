import profilePortrait from "@/assets/profile-portrait.jpg";
import trekkingMountains from "@/assets/trekking-mountains.jpg";
import hackathonEvent from "@/assets/hackathon-event.jpg";
import sketchbookArt from "@/assets/sketchbook-art.jpg";
import judoBeltPresentation from "@/assets/judo-belt-presentation.jpg";
import kalsubaiTempleTrek from "@/assets/kalsubai-temple-trek.jpg";
import lakeBoatsSunset from "@/assets/lake-boats-sunset.jpg";
import mountainOverlookTrek from "@/assets/mountain-overlook-trek.jpg";
import peacockSketchArt from "@/assets/peacock-sketch-art.jpg";
import scienceExhibitionStage from "@/assets/science-exhibition-stage.jpg";
import scienceExhibitionProject from "@/assets/science-exhibition-project.jpg";
import scienceExhibitionTrophy from "@/assets/science-exhibition-trophy.jpg";
import zentangleSunflowers from "@/assets/zentangle-sunflowers.jpg";
import doodleJournalBox from "@/assets/doodle-journal-box.jpg";
import watercolorPinkBlossom from "@/assets/watercolor-pink-blossom.jpg";

export const ASSETS = {
  profilePortrait,
  trekkingMountains,
  hackathonEvent,
  sketchbookArt,
  judoBeltPresentation,
  kalsubaiTempleTrek,
  lakeBoatsSunset,
  mountainOverlookTrek,
  peacockSketchArt,
  scienceExhibitionStage,
  scienceExhibitionProject,
  scienceExhibitionTrophy,
  zentangleSunflowers,
  doodleJournalBox,
  watercolorPinkBlossom,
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
  {
    name: "Getting everyone on the same page",
    detail: "Connecting people and keeping everyone in the loop.",
  },
  {
    name: "Public Speaking",
    detail: "Clear announcements and confident stage presence.",
  },
  {
    name: "Communication",
    detail: "Bridging students, faculty, and participants effortlessly.",
  },
  {
    name: "Boots on the ground",
    detail: "Calm, hands-on coordination when the room gets busy.",
  },
  {
    name: "Creative Thinking",
    detail: "Fresh angles for themes, layouts, and experiences.",
  },
  {
    name: "Turning thoughts into ink",
    detail: "Clear copy, reflections, and storytelling.",
  },
];

export const ACHIEVEMENTS = [
  {
    number: "01",
    title: "First Place — Senior Project Category",
    subtitle: "Inter-School H-Ward Science Exhibition 2023–24",
  },
  {
    number: "02",
    title: "House Captain",
    subtitle: "St. Teresa's Convent High School",
  },
  {
    number: "03",
    title: "Inter-school H-Ward Competition",
    subtitle: "Organising Team",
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
    src: kalsubaiTempleTrek,
    caption:
      "At the summit of Kalsubai Peak beside the Kalsubai temple shrine — standing at Maharashtra's highest point.",
    note: "Kalsubai Summit",
  },
  {
    id: "trek-2",
    category: "trekking",
    src: lakeBoatsSunset,
    caption:
      "Shikaras and boats drifting across the water as the golden sunset lit up the evening sky.",
    note: "Sunset Waters",
  },
  {
    id: "trek-3",
    category: "trekking",
    src: mountainOverlookTrek,
    caption:
      "Sunrise trek overlooking the valley and distant lake — cold morning breeze and the warmth of reaching the top.",
    note: "Valley Ridge",
  },
  {
    id: "school-1",
    category: "school",
    src: scienceExhibitionTrophy,
    caption:
      "First Place trophy for our Senior Science Project at the Inter-School H-Ward Science Exhibition 2023–24.",
    note: "1st Prize Trophy",
  },
  {
    id: "school-2",
    category: "school",
    src: scienceExhibitionProject,
    caption:
      "Our 'Green Bharat Hub' model (bus stop with solar panels & liquid tree) presented to the exhibition judges.",
    note: "Green Bharat Hub",
  },
  {
    id: "school-3",
    category: "school",
    src: scienceExhibitionStage,
    caption:
      "Receiving our award on stage at the H-Ward Science Exhibition 2023–24 ceremony with our team and dignitaries.",
    note: "Award Ceremony",
  },
  {
    id: "judo-1",
    category: "judo",
    src: judoBeltPresentation,
    caption:
      "The day my yellow belt was tied on — the handshake, the mats, and every fall that got me here.",
    note: "Shiai Judo Club",
  },
  {
    id: "sketch-1",
    category: "sketches",
    src: zentangleSunflowers,
    caption:
      "Detailed black-and-white Zentangle patterns filled page by page until my hands slowed down and my head went quiet.",
    note: "Ink on notebook",
  },
  {
    id: "sketch-2",
    category: "sketches",
    src: watercolorPinkBlossom,
    caption:
      "One pink blossom in watercolour and ink — painted one petal at a time under the afternoon sun.",
    note: "Watercolour & ink",
  },
  {
    id: "sketch-3",
    category: "sketches",
    src: doodleJournalBox,
    caption:
      "A page of doodles spilling out of a box — tiny whimsical characters, silly sounds, and signed 'Aish :)'.",
    note: "Pen doodles",
  },
  {
    id: "sketch-4",
    category: "sketches",
    src: peacockSketchArt,
    caption:
      "Vibrant ornamental peacock artwork — blending vivid colors, traditional motifs, and geometric patterns.",
    note: "Traditional art",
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
    title: "The Diary of a Young Girl",
    excerpt:
      "I can shake off everything as I write, my sorrows disappear, my courage is reborn.",
    note: "Anne Frank · Margin note",
  },
  {
    id: "write-3",
    kind: "Favourite Book",
    title: "Atomic Habits",
    excerpt:
      "You do not rise to the level of your goals. You fall to the level of your systems. Getting 1% better every day counts.",
    note: "James Clear",
  },
  {
    id: "write-4",
    kind: "Favourite Book",
    title: "India 2020: A Vision for the New Millennium",
    excerpt:
      "A developed India by 2020 or even earlier is not a dream. It is a mission that can be accomplished.",
    note: "Dr. A.P.J. Abdul Kalam",
  },
  {
    id: "write-5",
    kind: "Favourite Book",
    title: "One by One",
    excerpt:
      "Six friends go into the woods. They don't all come out. A gripping psychological rollercoaster from start to finish.",
    note: "Freida McFadden",
  },
  {
    id: "write-6",
    kind: "Favourite Book",
    title: "The Wonderful Wizard of Oz",
    excerpt:
      "There is no place like home. The journey to the Emerald City taught me that what we seek is often inside us all along.",
    note: "L. Frank Baum",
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
