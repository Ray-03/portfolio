"use client";

import { useState } from "react";
import type { Certification } from "@/lib/portfolio/types";

type CertificationGroup = {
  key: string;
  issuer: string;
  certifications: Certification[];
};

function getIssuerKey(issuer: string) {
  return issuer.trim().toLocaleLowerCase();
}

function groupByIssuer(certifications: Certification[]): CertificationGroup[] {
  const groups = new Map<string, CertificationGroup>();
  for (const certification of certifications) {
    const key = getIssuerKey(certification.issuer);
    const group = groups.get(key);
    if (group) {
      group.certifications.push(certification);
    } else {
      groups.set(key, {
        key,
        issuer: certification.issuer,
        certifications: [certification],
      });
    }
  }
  return Array.from(groups.values());
}

function renderCertCard(group: CertificationGroup) {
  return (
    <div key={group.key} className="mb-4 break-inside-avoid">
      <article className="rounded-md border border-border bg-card p-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
          {group.issuer}
        </p>
        <ul className="mt-3 space-y-3">
          {group.certifications.map((cert, index) => (
            <li
              key={`${cert.name}-${cert.date}-${cert.credentialId ?? ""}-${index}`}
              className={index > 0 ? "border-t border-border pt-3" : ""}
            >
              <p className="text-base leading-[1.6] font-medium wrap-anywhere text-foreground">
                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline underline-offset-4 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {cert.name}
                  </a>
                ) : (
                  cert.name
                )}
              </p>
              {cert.date && (
                <p className="text-sm text-muted-foreground">
                  {cert.date}{cert.expires ? ` · ${cert.expires}` : ""}
                </p>
              )}
              {!!cert.skills?.length && (
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {cert.skills.join(" · ")}
                </p>
              )}
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}

export function CertificationsSection({
  title,
  certifications,
  moreLabel,
  lessLabel,
}: {
  title: string;
  certifications: Certification[];
  moreLabel: string;
  lessLabel: string;
}) {
  const [showAllGroups, setShowAllGroups] = useState(false);

  if (certifications.length === 0) return null;

  const groups = groupByIssuer(certifications);
  const initialGroupCount = 3;
  const visibleGroups = showAllGroups
    ? groups
    : groups.slice(0, initialGroupCount);

  return (
    <div className="mt-4 @container/certifications">
      <h3
        id="certifications-heading"
        className="mb-4 font-sans text-base font-semibold tracking-normal text-foreground"
      >
        {title}
      </h3>
      <div
        id="certification-list"
        className="columns-1 gap-4 @[34rem]/certifications:columns-2 @[54rem]/certifications:columns-3"
      >
        {visibleGroups.map(renderCertCard)}
      </div>
      {groups.length > initialGroupCount && (
        <button
          type="button"
          aria-expanded={showAllGroups}
          aria-controls="certification-list"
          onClick={() => setShowAllGroups((expanded) => !expanded)}
          className="mt-4 min-h-11 w-fit cursor-pointer rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {showAllGroups ? lessLabel : moreLabel}
        </button>
      )}
    </div>
  );
}
