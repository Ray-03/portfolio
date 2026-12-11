import Image from "next/image";
import { techStackGroups } from "@/lib/portfolio/tech-stack";
import type { HomeContent } from "@/lib/portfolio/types";

type GroupLabels = HomeContent["techStackGroups"];
export function TechStack({ title, labels }: { title: string; labels: GroupLabels }) {
  return (
    <section aria-labelledby="tech-stack-heading" className="mt-8">
      <h2
        id="tech-stack-heading"
        className="font-heading text-3xl font-medium tracking-[0.035em] text-foreground"
      >
        {title}
      </h2>
      <div className="mt-4 divide-y divide-border/75 rounded-sm border border-border/75 bg-card/50 px-3 sm:px-4">
        {techStackGroups.map(({ id, technologies }) => (
          <div
            key={id}
            className="grid gap-1.5 py-2 sm:py-3 lg:grid-cols-[7rem_minmax(0,1fr)] lg:items-center lg:gap-3"
          >
            <h3 id={`tech-stack-${id}`} className="text-sm font-medium text-foreground">
              {labels[id]}
            </h3>
            <ul
              role="list"
              aria-labelledby={`tech-stack-${id}`}
              className="grid min-w-0 grid-cols-[repeat(auto-fill,minmax(min(100%,4.25rem),1fr))] gap-x-2 gap-y-3"
            >
              {technologies.map(({ icon, name, iconClass }) => (
                <li
                  key={name}
                  className="flex min-w-0 flex-col items-center gap-1.5 text-center text-xs font-medium text-foreground"
                >
                  {icon && (
                    <Image
                      src={`/tech-stack/${icon}`}
                      alt=""
                      width={28}
                      height={28}
                      unoptimized
                      className={`size-7 object-contain ${iconClass ?? ""}`}
                    />
                  )}
                  <span className="wrap-anywhere">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
