import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import type { HomeContent } from "@/lib/portfolio/types";

export function TestimonialsSection({
  title,
  description,
  pauseLabel,
  playLabel,
  recommendations,
}: HomeContent["testimonials"]) {
  if (recommendations.length === 0) return null;

  const items = recommendations.map((rec) => ({
    quote: rec.quote,
    name: rec.name,
    title: `${rec.role} · ${rec.company}`,
    date: rec.date,
  }));

  return (
    <section aria-labelledby="testimonials-heading" className="border-t border-border pt-8 sm:pt-10">
      <h2
        id="testimonials-heading"
        className="font-heading text-4xl font-medium tracking-[0.035em] text-foreground sm:text-5xl"
      >
        {title}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      <div className="mt-5 md:mt-2">
        <InfiniteMovingCards
          items={items}
          direction="right"
          speed="slow"
          pauseOnHover={false}
          labelledBy="testimonials-heading"
          pauseLabel={pauseLabel}
          playLabel={playLabel}
        />
      </div>
    </section>
  );
}
