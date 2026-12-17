const BN_PREFIX = /^\/bn(?=\/|$)/;

/** Bangla pages with no English page at the same path, and the closest English page for each. */
const ENGLISH_PATH: Readonly<Record<string, string>> = {
  "/bn/pricing": "/docs/comparisons/pro-vs-max",
};

/** The English page for a Bangla path, or null when the path is not Bangla. */
export function englishPathFor(pathname: string): string | null {
  if (!BN_PREFIX.test(pathname)) return null;
  return ENGLISH_PATH[pathname] ?? (pathname.replace(BN_PREFIX, "") || "/");
}
