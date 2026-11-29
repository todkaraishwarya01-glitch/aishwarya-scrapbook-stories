import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { HeroAndAbout } from "@/components/HeroAndAbout";
import { ExperienceAndSkills } from "@/components/ExperienceAndSkills";
import { AchievementsSection, BeyondSection } from "@/components/AchievementsAndBeyond";
import { GallerySection } from "@/components/GallerySection";
import { ContactSection } from "@/components/ContactSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aishwarya Todkar — Portfolio" },
      {
        name: "description",
        content:
          "Personal portfolio of Aishwarya Todkar — First-year Electronics & Computer Science Engineering student at FR.CRCE, event organiser, and operations enthusiast.",
      },
      { property: "og:title", content: "Aishwarya Todkar — Portfolio" },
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
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroAndAbout />
        <ExperienceAndSkills />
        <AchievementsSection />
        <GallerySection />
        <BeyondSection />
      </main>
      <ContactSection />
    </div>
  );
}
