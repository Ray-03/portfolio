"use client";

import { Camera, Dumbbell, MapPin, Music } from "lucide-react";
import type { Interest } from "@/lib/portfolio/types";

const ICONS: Record<string, typeof Camera> = {
  camera: Camera,
  music: Music,
  "map-pin": MapPin,
  dumbbell: Dumbbell,
};

export function InterestsSection({
  interests,
}: {
  interests: Interest[];
}) {
  return (
    <section aria-labelledby="interests-heading" className="mt-20">
      <h2
        id="interests-heading"
        className="font-heading text-3xl font-medium tracking-[0.035em] text-foreground"
      >
        Interests
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Outside of code.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {interests.map((interest) => {
          const Icon = ICONS[interest.icon ?? ""] ?? Camera;
          return (
            <div
              key={interest.label}
              className="rounded-xl border border-border bg-card p-5 flex flex-col items-center text-center"
            >
              <div className="mb-3 rounded-full bg-muted p-2 text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-medium text-foreground">
                {interest.label}
              </h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                {interest.summary}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}