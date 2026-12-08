/**
 * An article's `updatedAt` as people read it: "November 29, 2026".
 *
 * `updatedAt` is a plain date ("2026-11-26"), which JavaScript reads as
 * midnight UTC. Format it in UTC too, or it shows as the day before in any
 * timezone behind UTC.
 */
export function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
