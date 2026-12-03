/**
 * Utility to merge class names.
 * Keeps the shadcn `cn` signature without adding new runtime dependencies
 * (clsx / tailwind-merge are not installed in this project).
 */
export function cn(...inputs: (string | undefined | null | boolean | Record<string, boolean>)[]) {
  return inputs
    .filter((input): input is string | Record<string, boolean> => Boolean(input) && typeof input !== "boolean")
    .map((input) => {
      if (typeof input === "string") return input;
      return Object.entries(input)
        .filter(([, v]) => Boolean(v))
        .map(([k]) => k)
        .join(" ");
    })
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}
