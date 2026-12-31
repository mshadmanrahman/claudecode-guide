import type { SceneName } from "@/lib/scenes";

/**
 * The home page desk: one prompt per job, shown on that job's engraving.
 * `object` matches an entry in JOBS (src/data/jobs.ts), which owns the label,
 * blurb and link. Text in [square brackets] becomes a field the reader fills in.
 * Each prompt follows "Give Claude a whole task": the goal, the material, the
 * limits and a check.
 */
export interface DeskEntry {
  object: string;
  /** Heading on the prompt card. */
  title: string;
  scene: SceneName;
  /** Where the crop sits when the panel is wider than the art. */
  focus?: string;
  /** What the reader leaves with, after "You leave with". */
  leaveWith: string;
  /** Link text for the job's own page. */
  more: string;
  /** Where the prompt runs. Most run in the normal Claude app. */
  runsIn: string;
  prompt: string;
}

export const DESK: ReadonlyArray<DeskEntry> = [
  {
    object: "teachers",
    title: "A prompt for teachers",
    scene: "room-teachers",
    leaveWith: "a lesson plan you can teach from tomorrow",
    more: "All teacher guides",
    runsIn: "claude.ai",
    prompt:
      "Write a lesson plan for a [45-minute] [Year 7 science] lesson on [the water cycle]. My students already know [the three states of matter]. Learning objective: [students can explain evaporation and condensation]. Give me a starter, direct teaching, guided practice, independent practice and an exit ticket, with minutes for each. Format it as a table. At the end, list anything you assumed about my class.",
  },
  {
    object: "marketers",
    title: "A prompt for marketers",
    scene: "room-marketers",
    leaveWith: "a post in your own voice, ready to edit",
    more: "All marketer guides",
    runsIn: "claude.ai",
    prompt:
      "Here are three of our best posts: [paste three posts]. Write a LinkedIn post announcing [what you are launching] for [who should care]. Match the voice of the examples exactly. Keep it under 180 words, with no hashtags and no generic opener. Then tell me which line sounds least like us, and why.",
  },
  {
    object: "hr",
    title: "A prompt for HR",
    scene: "room-hr",
    leaveWith: "a job description a candidate can judge themselves against",
    more: "All HR guides",
    runsIn: "claude.ai",
    prompt:
      "Write a job description for a [mid-level product manager] at [an 80-person software company]. They report to [the VP of Product] and own [the search product]. Must have: [three must-haves]. Nice to have: [one or two extras]. Use plain words and no corporate jargon. Split requirements into must-have and nice-to-have, and flag any requirement that could screen out good candidates for no reason.",
  },
  {
    object: "designers",
    title: "A prompt for designers",
    scene: "room-designers",
    leaveWith: "the questions to send back before you design anything",
    more: "All designer guides",
    runsIn: "claude.ai",
    prompt:
      "Interrogate this brief as a skeptical product manager. List the undefined terms, the missing data, the unstated assumptions, and the three questions I should send back before I design anything.\n\nThe brief: [paste the brief]",
  },
  {
    object: "product-managers",
    title: "A prompt for product managers",
    scene: "still-pm",
    leaveWith: "a one-page memo with a decision in it",
    more: "The decision memo tutorial",
    runsIn: "claude.ai",
    prompt:
      "Turn these notes into a one-page decision memo for [who decides]. The decision: [what we need to decide]. My notes: [paste your notes]. Give me the recommendation in the first two sentences, then the options with the trade-off of each, then what we still do not know. Do not invent numbers. Mark every claim that my notes do not support.",
  },
  {
    object: "operations",
    title: "A prompt for operations",
    scene: "watermills",
    leaveWith: "this week's status report, from notes you already have",
    more: "The weekly status tutorial",
    runsIn: "claude.ai",
    prompt:
      "Write my weekly status report for [who reads it] from these notes: [paste your notes from the week]. Use three sections: done, in progress, blocked. Lead each line with the outcome, not the activity. Keep it under 200 words. List anything in my notes that you left out, so I can check nothing important is missing.",
  },
  {
    object: "office",
    title: "A prompt for office work",
    scene: "room-microsoft",
    leaveWith: "a summary your manager reads to the end",
    more: "Claude in Word, Excel and PowerPoint",
    runsIn: "claude.ai or Claude in Office",
    prompt:
      "Write a 400-word executive summary of this document for [who reads it]: [paste the document]. Lead with the decision they need to make. Keep the three numbers that matter most and say where each one comes from. Tone: confident, not pushy. End with one clear ask.",
  },
  {
    object: "browser",
    title: "A prompt for reading the web",
    scene: "signposts",
    focus: "left center",
    leaveWith: "a straight answer about a page you have not read yet",
    more: "Claude in Chrome guides",
    runsIn: "claude.ai or Claude in Chrome",
    prompt:
      "Here is an article: [paste the article or its link]. Give me the main argument in one sentence, the three most important supporting points, and any numbers I should remember. Then tell me honestly whether I need to read the whole thing or whether your summary is enough.",
  },
  {
    object: "job-seekers",
    title: "A prompt for job seekers",
    scene: "trailhead",
    leaveWith: "a cover letter that only uses what is true about you",
    more: "The job application tutorial",
    runsIn: "claude.ai",
    prompt:
      "Here is my CV: [paste your CV]. Here is the job post: [paste the job post]. Write a cover letter of under 250 words that connects three things I have really done to what they ask for. Use only facts from my CV. After the letter, list the requirements I do not meet, so I can decide how to handle them.",
  },
  {
    object: "developers",
    title: "A prompt for Claude Code",
    scene: "workshop",
    leaveWith: "a CLAUDE.md that Claude Code reads at the start of every session",
    more: "Start with the docs",
    runsIn: "Claude Code",
    prompt:
      "Read this project and write a CLAUDE.md for it. Include what the project is, the commands to build, test and lint, the conventions you can see in the code, and the folders you should never touch. Keep it under 60 lines. Ask me about anything you could not work out from the code instead of guessing.",
  },
];
