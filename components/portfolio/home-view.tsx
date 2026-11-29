import Link from "next/link";
import { AskTerminal } from "@/components/portfolio/ask-terminal";
import { HeroDecree } from "@/components/portfolio/hero-decree";
import { PhoneScroll } from "@/components/portfolio/phone-scroll";
import { isChatEnabled } from "@/lib/chat";
import type { HomeContent } from "@/lib/portfolio/types";

export function HomeView({ content }: { content: HomeContent }) {
  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      <div className="grid items-start gap-y-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:grid-rows-[auto_1fr] md:gap-x-8 lg:gap-x-16">
        <HeroDecree
          name={content.name}
          role={content.role}
          hireKicker={content.hireKicker}
          lead={content.lead}
          links={content.links}
        />
        <PhoneScroll achievements={content.achievements} />

        <section id="proof-heading" aria-labelledby="work-heading" className="scroll-mt-8 md:col-start-1 md:row-start-2 md:mt-4">
          <h2
            id="work-heading"
            className="scroll-mt-8 font-heading text-4xl font-medium tracking-[0.035em] text-foreground sm:text-5xl"
          >
            {content.workTitle}
          </h2>
          <ul className="mt-5 divide-y divide-border border-y border-border">
            {content.works.map((work) => (
              <li key={work.href} className="py-5 sm:py-6">
                <p className="font-mono text-xs text-muted-foreground">{work.company}</p>
                <h3 className="mt-2 font-heading text-2xl leading-tight font-medium text-foreground sm:text-3xl">
                  <Link
                    href={work.href}
                    className="underline decoration-primary/40 underline-offset-4 hover:text-primary hover:decoration-primary"
                  >
                    {work.name}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/85">{work.summary}</p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-primary">{work.impact}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="skills-heading">
        <h2
          id="skills-heading"
          className="font-heading text-4xl font-medium tracking-[0.035em] text-foreground"
        >
          {content.skillsLabel}
        </h2>
        <dl className="mt-5 grid gap-x-10 gap-y-4 sm:grid-cols-2">
          {content.skills.map((skill) => (
            <div key={skill.id}>
              <dt className="text-sm font-medium text-foreground">{skill.label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{skill.detail}</dd>
            </div>
          ))}
        </dl>
        <dl className="mt-6 grid gap-x-10 gap-y-4 border-t border-border pt-5 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-medium text-foreground">{content.educationLabel}</dt>
            <dd className="mt-1 text-sm text-muted-foreground">{content.education}</dd>
          </div>
          {content.credentials.map((item) => (
            <div key={item.label}>
              <dt className="text-sm font-medium text-foreground">{item.label}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {isChatEnabled() && <AskTerminal />}
    </div>
  );
}
