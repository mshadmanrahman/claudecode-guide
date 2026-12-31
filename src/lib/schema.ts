/**
 * The site's schema.org entities. Every page's JSON-LD points at the same three `@id`s, so a
 * search engine reads one site, one publisher and one author instead of a new one per page.
 */
import { contentDates } from "@/lib/content-dates";
import { ogImage } from "@/lib/og/image";
import { SAME_AS } from "@/lib/site";

export const SITE_URL = "https://claudecodeguide.dev";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const PERSON_ID = `${SITE_URL}/about#person`;

export const PERSON = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Shadman Rahman",
  jobTitle: "Principal Product Manager",
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/shadman.jpg`,
  sameAs: SAME_AS,
};

const ORGANIZATION = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Claude Code Guide",
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png`, width: 512, height: 512 },
  founder: { "@id": PERSON_ID },
};

/** On every page, from the root layout. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Claude Code Guide",
      description:
        "Claude for the job you already do: plain guides to Claude for teachers, marketers, HR, designers, office work and job seekers, plus Claude Code for developers. Independent, checked against official sources.",
      inLanguage: ["en", "bn"],
      publisher: { "@id": ORGANIZATION_ID },
      author: { "@id": PERSON_ID },
    },
    ORGANIZATION,
    PERSON,
  ],
};

interface ArticleInput {
  headline: string;
  description: string;
  /** Site path such as "/docs/patterns/hooks". */
  path: string;
  /** Overrides the git date, for posts that carry their own. */
  datePublished?: string;
  /** Day the page's facts were last checked against official sources. */
  checkedOn?: string;
}

export function articleJsonLd({ headline, description, path, datePublished, checkedOn }: ArticleInput) {
  const dates = contentDates(path);
  const published = datePublished ?? dates?.published;
  // YYYY-MM-DD strings sort by date.
  const modified = [dates?.modified, checkedOn, published].filter((d) => d !== undefined).sort().at(-1);
  // Bangla pages share the card of their English page.
  const card = ogImage(path.replace(/^\/bn(?=\/)/, ""));
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: `${SITE_URL}${path}`,
    mainEntityOfPage: `${SITE_URL}${path}`,
    inLanguage: path.startsWith("/bn/") ? "bn" : "en",
    image: `${SITE_URL}${card.url}`,
    ...(published ? { datePublished: published } : {}),
    ...(modified ? { dateModified: modified } : {}),
    author: { "@type": "Person", "@id": PERSON_ID, name: PERSON.name, url: PERSON.url },
    publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: ORGANIZATION.name, url: SITE_URL, logo: ORGANIZATION.logo },
  };
}

export interface DatasetInfo {
  name: string;
  description: string;
  /** Site path of the raw file, such as "/data/claude-code-context-overhead.json". */
  file: string;
}

/** The raw data behind a test page, so dataset search and assistants can find and credit it. */
export function datasetJsonLd({ name, description, file }: DatasetInfo, path: string) {
  const dates = contentDates(path);
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name,
    description,
    url: `${SITE_URL}${path}`,
    license: "https://opensource.org/license/mit",
    isAccessibleForFree: true,
    ...(dates ? { datePublished: dates.published, dateModified: dates.modified } : {}),
    creator: { "@type": "Person", "@id": PERSON_ID, name: PERSON.name, url: PERSON.url },
    publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: ORGANIZATION.name, url: SITE_URL },
    distribution: [{ "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${SITE_URL}${file}` }],
  };
}
