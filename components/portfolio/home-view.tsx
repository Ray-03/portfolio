import Link from "next/link";
import { CertificationsSection } from "@/components/portfolio/certifications-section";
import { InterestsSection } from "@/components/portfolio/interests-section";
import { PhoneScroll } from "@/components/portfolio/phone-scroll";
import { SelectedWork } from "@/components/portfolio/selected-work";
import { TechStack } from "@/components/portfolio/tech-stack";
import { TestimonialsSection } from "@/components/portfolio/testimonials-section";
import type { HomeContent } from "@/lib/portfolio/types";

export function HomeView({ content }: { content: HomeContent }) {
  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      <PhoneScroll
        selectedWork={
          <SelectedWork
            title={content.selectedWorkTitle}
            works={content.works}
            portfolioBuild={content.portfolioBuild}
          />
        }
        techStack={<TechStack title={content.techStackLabel} labels={content.techStackGroups} />}
        intro={{
          name: content.name,
          role: content.role,
          lead: content.lead,
          links: content.links,
        }}
      >
        <section aria-labelledby="skills-heading">
          <h2
            id="skills-heading"
            className="font-heading text-3xl font-medium tracking-[0.035em] text-foreground"
          >
            {content.expertiseLabel}
          </h2>
          <dl className="mt-5 grid gap-x-8 gap-y-6 lg:grid-cols-2">
            {content.expertise.map((item) => (
              <div key={item.id}>
                <dt className="text-base leading-snug font-semibold wrap-break-word text-foreground">
                  {item.label}
                </dt>
                <dd className="mt-1 max-w-prose text-base leading-[1.6] text-foreground">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <Link
              href={content.portfolioBuild.href}
              prefetch={false}
              aria-describedby="portfolio-build-description"
              className="inline-block rounded-sm font-medium text-primary underline decoration-primary/50 underline-offset-4 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {content.portfolioBuild.label}
            </Link>
            <p
              id="portfolio-build-description"
              className="mt-1 max-w-prose text-sm leading-relaxed text-muted-foreground"
            >
              {content.portfolioBuild.description}
            </p>
          </div>
          <dl className="mt-6 grid gap-x-6 gap-y-4 border-t border-border pt-5 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-foreground">{content.educationLabel}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{content.education}</dd>
            </div>
            {content.educationGpa && (
              <div>
                <dt className="text-sm font-medium text-foreground">GPA</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{content.educationGpa}</dd>
              </div>
            )}
            {content.educationActivities && (
              <div>
                <dt className="text-sm font-medium text-foreground">Activities</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{content.educationActivities}</dd>
              </div>
            )}
            {content.credentials.map((item) => (
              <div key={item.label}>
                <dt className="text-sm font-medium text-foreground">{item.label}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>
          <CertificationsSection
            title={content.certificationLabels.title}
            certifications={content.certifications}
            moreLabel={content.certificationLabels.more}
            lessLabel={content.certificationLabels.less}
          />
        </section>
      </PhoneScroll>
      <TestimonialsSection {...content.testimonials} />
      <InterestsSection interests={content.interests} />
    </div>
  );
}
