"use client";

import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useI18n } from "@/components/i18n/i18n-provider";
import type { WorkMedia } from "@/lib/portfolio/types";

export function WorkScreenshotPreview({ media, className, children }: {
  media: WorkMedia;
  className?: string;
  children: ReactNode;
}) {
  const { dict } = useI18n();
  const [openedMedia, setOpenedMedia] = useState<WorkMedia | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (openedMedia && dialog && !dialog.open) dialog.showModal();
  }, [openedMedia]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-label={`${dict.portfolio.originalImageLabel} (${media.label ?? media.alt})`}
        onClick={() => setOpenedMedia(media)}
        className={`relative block cursor-zoom-in rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className ?? ""}`}
      >
        {children}
        <span aria-hidden className="pointer-events-none absolute top-2 right-2 grid size-7 place-items-center rounded-sm border border-border bg-card text-primary">
          <Maximize2 className="size-4" />
        </span>
      </button>
      {openedMedia && createPortal(
        <dialog
          ref={dialogRef}
          data-work-screenshot-dialog
          aria-labelledby={titleId}
          onClose={() => {
            setOpenedMedia(null);
            triggerRef.current?.focus({ preventScroll: true });
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          className="m-auto w-fit max-w-[calc(100%-1rem)] max-h-[calc(100dvh-1rem)] overflow-hidden rounded-lg border border-border bg-card text-foreground shadow-xl backdrop:bg-black/80 sm:max-w-[calc(100%-3rem)]"
        >
          <div className="min-w-0">
            <div className="flex min-w-0 items-center justify-between gap-3 px-3">
              <h2 id={titleId} className="truncate font-sans text-sm font-semibold tracking-normal">
                {openedMedia.label ?? openedMedia.alt}
              </h2>
              <button
                type="button"
                aria-label={dict.portfolio.closeScreenshotLabel}
                onClick={() => dialogRef.current?.close()}
                className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-sm text-primary hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>
            <Image
              src={openedMedia.src}
              alt={openedMedia.alt}
              width={openedMedia.width}
              height={openedMedia.height}
              unoptimized
              className="mx-auto block h-auto max-h-[calc(100dvh-5rem)] w-auto max-w-full object-contain"
            />
          </div>
        </dialog>,
        document.body,
      )}
    </>
  );
}
