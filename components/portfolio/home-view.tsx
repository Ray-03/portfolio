import { HeroDecree } from "@/components/portfolio/hero-decree";
import { InterestsSection } from "@/components/portfolio/interests-section";
import { PhoneScroll } from "@/components/portfolio/phone-scroll";
import { SelectedWork } from "@/components/portfolio/selected-work";
import { SkillsSection } from "@/components/portfolio/skills-section";
import { TechStack } from "@/components/portfolio/tech-stack";
import { TestimonialsSection } from "@/components/portfolio/testimonials-section";
import type { HomeContent } from "@/lib/portfolio/types";

export function HomeView({ content }: { content: HomeContent }) {
  return (
    <div className="mx-auto flex w-full max-w-(--site-content-width) flex-col gap-16 sm:gap-20">
      <PhoneScroll
        selectedWork={
          <SelectedWork
            title={content.selectedWorkTitle}
            works={content.works}
            portfolioBuild={content.portfolioBuild}
          />
        }
        techStack={<TechStack title={content.techStackLabel} labels={content.techStackGroups} />}
        labels={content.phoneLabels}
        intro={
          <HeroDecree name={content.name} role={content.role} lead={content.lead} links={content.links} />
        }
      >
        <SkillsSection content={content} />
      </PhoneScroll>
      <TestimonialsSection {...content.testimonials} />
      <InterestsSection interests={content.interests} />
    </div>
  );
}
