import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { HeroAndAbout } from "@/components/HeroAndAbout";
import { SkillsSection } from "@/components/SkillsSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { HobbiesSection } from "@/components/HobbiesSection";
import { BookshelfSection } from "@/components/BookshelfSection";
import { GallerySection } from "@/components/GallerySection";
import { ContactSection } from "@/components/ContactSection";
import { DoodleBackground } from "@/components/DoodleBackground";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aishwarya Todkar — Scrapbook Stories" },
      {
        name: "description",
        content:
          "Personal portfolio of Aishwarya Todkar — First-year Electronics & Computer Science Engineering student at FR.CRCE, event organiser, judoka, trekker, and storyteller.",
      },
      { property: "og:title", content: "Aishwarya Todkar — Scrapbook Stories" },
      {
        property: "og:description",
        content: "Ideas are easy. Making them happen? That's my thing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <DoodleBackground />
      <Navbar />
      <main>
        <HeroAndAbout />
        <SkillsSection />
        <AchievementsSection />
        <HobbiesSection />
        <BookshelfSection />
        <GallerySection />
      </main>
      <ContactSection />
    </div>
  );
}
