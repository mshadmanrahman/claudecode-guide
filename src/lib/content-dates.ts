import dates from "@/data/content-dates.json";

export interface ContentDates {
  /** First day the page was on the site, YYYY-MM-DD. */
  published: string;
  /** Last day its words changed, YYYY-MM-DD. */
  modified: string;
}

/**
 * Dates for a site path such as "/docs/patterns/hooks", from git history. Refreshed by
 * scripts/content-dates.ts. Undefined for a page too new to be in the file: say nothing
 * rather than guess.
 */
export function contentDates(path: string): ContentDates | undefined {
  return (dates as Record<string, ContentDates | undefined>)[path];
}
