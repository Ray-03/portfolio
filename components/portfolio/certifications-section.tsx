import type { Certification } from "@/lib/portfolio/types";

const masonryStyle: React.CSSProperties = {
  columnGap: "1rem",
};

const masonryItemStyle: React.CSSProperties = {
  breakInside: "avoid",
  marginBottom: "1rem",
};

function renderCertCard(cert: Certification) {
  return (
    <div key={cert.name} style={masonryItemStyle}>
      <div className="rounded-md border border-border bg-card p-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
          {cert.issuer}
        </p>
        <p className="font-medium text-foreground">{cert.name}</p>
        {cert.date && (
          <p className="text-muted-foreground text-sm">
            {cert.date}{cert.expires ? ` · ${cert.expires}` : ""}
          </p>
        )}
        {!!cert.skills?.length && (
          <p className="text-xs text-muted-foreground mt-1">
            {cert.skills.join(" · ")}
          </p>
        )}
      </div>
    </div>
  );
}

export function CertificationsSection({
  label,
  certifications,
  visibleCount = 0,
}: {
  label: string;
  certifications: Certification[];
  visibleCount?: number;
}) {
  if (certifications.length === 0) return null;

  const visible = certifications.slice(0, visibleCount);
  const hidden = certifications.slice(visibleCount);

  return (
    <div className="mt-4">
      <style>{`
        .cert-masonry {
          column-count: 3;
          column-gap: 1rem;
        }
        @media (max-width: 1024px) {
          .cert-masonry {
            column-count: 2;
          }
        }
        @media (max-width: 640px) {
          .cert-masonry {
            column-count: 1;
          }
        }
      `}</style>
      {visible.length > 0 && (
        <div className="cert-masonry" style={masonryStyle}>
          {visible.map(renderCertCard)}
        </div>
      )}
      {hidden.length > 0 && (
        <details className="mt-6">
          <summary
            id="certifications-heading"
            className="w-fit cursor-pointer rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {label}
          </summary>
          <div className="mt-4 cert-masonry" style={masonryStyle}>
            {hidden.map(renderCertCard)}
          </div>
        </details>
      )}
    </div>
  );
}
