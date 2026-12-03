import { AskTerminal } from "@/components/portfolio/ask-terminal";
import { CertificationsSection } from "@/components/portfolio/certifications-section";
import { InterestsSection } from "@/components/portfolio/interests-section";
import { PhoneScroll } from "@/components/portfolio/phone-scroll";
import { SelectedWork } from "@/components/portfolio/selected-work";
import { TechStack } from "@/components/portfolio/tech-stack";
import { TestimonialsSection } from "@/components/portfolio/testimonials-section";
import { isChatEnabled } from "@/lib/chat";
import type { HomeContent } from "@/lib/portfolio/types";

export function HomeView({ content }: { content: HomeContent }) {
  const [featuredCertification, ...otherCertifications] = content.certifications;

  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      <PhoneScroll
        selectedWork={
          <SelectedWork
            title={content.selectedWorkTitle}
            works={content.works}
            openProjectLabel={content.openProjectLabel}
            caseStudyLabel={content.caseStudyLabel}
          />
        }
        techStack={<TechStack title={content.techStackLabel} labels={content.techStackGroups} />}
        after={isChatEnabled() ? <AskTerminal /> : null}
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
            {content.skillsLabel}
          </h2>
          <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {content.skills.map((skill) => (
              <div key={skill.id}>
                <dt className="text-sm font-medium text-foreground">{skill.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{skill.detail}</dd>
              </div>
            ))}
          </dl>
          <dl className="mt-6 grid gap-x-6 gap-y-4 border-t border-border pt-5 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-foreground">{content.educationLabel}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{content.education}</dd>
            </div>
            {featuredCertification && (
              <div>
                <dt className="text-sm font-medium text-foreground">{content.certificationLabels.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  <p>{featuredCertification.name}</p>
                  <p>
                    {[
                      featuredCertification.date,
                      featuredCertification.expires && `${content.certificationLabels.validUntil} ${featuredCertification.expires}`,
                    ].filter(Boolean).join(" · ")}
                  </p>
                </dd>
              </div>
            )}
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
            label={content.certificationLabels.more}
            certifications={otherCertifications}
          />
        </section>
      </PhoneScroll>
      <TestimonialsSection {...content.testimonials} />
      <InterestsSection interests={content.interests} />
    </div>
  );
}
