"use client";

import type { Certification } from "@/lib/portfolio/types";

const ISSUER_ORDER = [
  "Amazon Web Services (AWS)",
  "Google",
  "Kaggle",
  "IBM",
  "HackerRank",
  "Dicoding Indonesia",
  "Udemy",
  "DataCamp",
] as const;

export function CertificationsSection({
  certifications,
}: {
  certifications: Certification[];
}) {
  // Group by issuer, preserving a sensible display order.
  const byIssuer = new Map<string, Certification[]>();
  for (const cert of certifications) {
    const group = byIssuer.get(cert.issuer) ?? [];
    group.push(cert);
    byIssuer.set(cert.issuer, group);
  }

  const orderedIssuers = ISSUER_ORDER.filter((issuer) => byIssuer.has(issuer));
  const remainingIssuers = [...byIssuer.keys()].filter(
    (issuer) => !ISSUER_ORDER.includes(issuer as (typeof ISSUER_ORDER)[number])
  );
  const issuers = [...orderedIssuers, ...remainingIssuers];

  return (
    <section aria-labelledby="certifications-heading" className="mt-16">
      <h2
        id="certifications-heading"
        className="font-heading text-3xl font-medium tracking-[0.035em] text-foreground"
      >
        Certifications
      </h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {issuers.map((issuer) => {
          const certs = byIssuer.get(issuer) ?? [];
          return (
            <div
              key={issuer}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="text-sm font-semibold text-foreground mb-3">
                {issuer}
              </h3>
              <ul className="space-y-3">
                {certs.map((cert) => (
                  <li key={cert.name} className="text-sm leading-relaxed">
                    <p className="font-medium text-foreground">{cert.name}</p>
                    {cert.date && (
                      <p className="text-muted-foreground">
                        {cert.date}{cert.expires ? ` · ${cert.expires}` : ""}
                      </p>
                    )}
                      {!!cert.skills?.length && (
                      <p className="text-xs text-muted-foreground">
                        {cert.skills.join(" · ")}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
