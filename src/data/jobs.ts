/**
 * The jobs a reader can pick on the homepage and on /start.
 * Every entry links to a page that already exists; add a job only when its page does.
 * `object` names the engraved card art (see jobObjectSrc in card-objects.ts).
 */
export interface Job {
  object: string;
  label: string;
  blurb: string;
  href: string;
}

export const JOBS: ReadonlyArray<Job> = [
  { object: "teachers", label: "Teachers", blurb: "Lesson plans, quizzes, rubrics and parent emails.", href: "/for-teachers" },
  { object: "marketers", label: "Marketers", blurb: "Posts, emails and ad copy in your brand voice.", href: "/for-marketers" },
  { object: "hr", label: "HR", blurb: "Job descriptions, interview questions, onboarding.", href: "/for-hr" },
  { object: "designers", label: "Designers", blurb: "Briefs, research synthesis and design reviews.", href: "/for-designers" },
  { object: "product-managers", label: "Product managers", blurb: "Turn a messy decision into a one-page memo.", href: "/tutorials/decision-memo" },
  { object: "operations", label: "Operations", blurb: "A weekly status report from your own notes.", href: "/tutorials/weekly-status" },
  { object: "office", label: "Word, Excel, PowerPoint", blurb: "Claude inside the Office apps you already use.", href: "/for-microsoft" },
  { object: "browser", label: "Browser", blurb: "Claude in Chrome, next to Gmail and Google Docs.", href: "/for-chrome" },
  { object: "job-seekers", label: "Job seekers", blurb: "CV, cover letters and interview prep.", href: "/tutorials/job-application-assistant" },
  { object: "developers", label: "Developers", blurb: "Claude Code in the terminal, IDE, desktop and web.", href: "/docs" },
];
