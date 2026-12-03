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
  label,
  certifications,
}: {
  label: string;
  certifications: Certification[];
}) {
  if (certifications.length === 0) return null;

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
    <details className="mt-4">
      <summary
        id="certifications-heading"
        className="w-fit cursor-pointer rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        {label}
      </summary>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {issuers.map((issuer) => {
          const certs = byIssuer.get(issuer) ?? [];
          return (
            <div
              key={issuer}
              className="min-w-0 rounded-md border border-border bg-card p-4"
            >
              <h3 className="mb-3 text-sm font-semibold text-foreground">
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
    </details>
  );
}
