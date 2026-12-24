/**
 * English copy for the /for-marketers hub. Plain data, no functions or JSX, so
 * `npm run check:bn` can hash it and flag the Bangla hub when this drifts.
 * `{n}` is replaced at render time.
 */
export const MARKETERS_HUB = {
  hero: {
    headline: ["You have more to write", "than hours to write it."],
    headlineMuted: "Claude doesn't replace your thinking. It removes the blank page.",
    lead: "Yes, Claude can draft social posts, blogs, email campaigns and ad copy in your brand voice. Open claude.ai, paste five of your own posts and a prompt from a guide below, then edit what comes back. It works on the Free plan with nothing to install; you keep the strategy and the final call.",
    journeys: [
      {
        id: "content",
        label: "Content & copy",
        tagline: "From brief to draft",
        note: "Blog posts, social media, emails, and ad copy. Brief Claude properly and get a first draft worth editing.",
      },
      {
        id: "campaigns",
        label: "Campaigns",
        tagline: "Launch to results",
        note: "Campaign copy, email sequences, ad variations, and landing page headlines for any campaign.",
      },
      {
        id: "strategy",
        label: "Research & strategy",
        tagline: "Before you write",
        note: "Competitive analysis, customer persona research, and positioning angles.",
      },
    ],
    ctaPrimary: "Start with brand voice",
    ctaSecondary: "Browse all guides",
  },
  demo: {
    folder: "Autumn launch",
    prompt: "Turn this product update into a LinkedIn post and a newsletter blurb",
    reply:
      "**LinkedIn:** 120 words, opens on the customer problem, one link.\n**Newsletter:** 60 words, same claim, softer close.\nBoth saved to launch-copy.md, in your brand voice from voice.md.",
  },
  strip: {
    heading: "A marketer's day with Claude",
    slots: [
      { time: "08:00", label: "Strategy", title: "Decide what content is worth making this week" },
      { time: "10:00", label: "Creation", title: "Generate 3 content angles and pick the best one" },
      { time: "12:00", label: "Analysis", title: "Make last week's data tell a clear story" },
      { time: "14:00", label: "Copy", title: "Sharpen headlines, subject lines, and CTAs" },
      { time: "17:00", label: "Planning", title: "Build next week's content calendar in 5 minutes" },
    ],
  },
  cards: {
    heading: "Pick your focus",
    introBefore: "Three ways to use Claude for marketing work. Select a focus below to see the",
    introCount: "{n} guides",
    introAfter: "for that area.",
    open: "Open",
    difficulty: { beginner: "beginner", intermediate: "intermediate" },
    journeys: [
      {
        id: "content",
        label: "Content & copy",
        tagline: "Social, blog, email",
        note: "Brief Claude with your brand voice, audience, and angle. Get a first draft that needs editing, not a rewrite.",
        cluster: "Content creation",
      },
      {
        id: "campaigns",
        label: "Campaigns",
        tagline: "Email, ads, landing pages",
        note: "Campaign copy from a brief. Subject lines, ad variations, and email sequences.",
        cluster: "Campaign copy",
      },
      {
        id: "strategy",
        label: "Research & strategy",
        tagline: "Before you write",
        note: "Competitive landscape, customer language, and positioning angles. A first-pass to validate with primary research.",
        cluster: "Research",
      },
    ],
  },
  gettingStarted: {
    heading: "Getting started",
    lead: "No setup required. You need a browser, a Claude account, and your existing content.",
    needHeading: "What you need",
    need: [
      "A Claude account (free tier works)",
      "A browser",
      "Your brand voice examples: 3 to 5 pieces of existing content that sound most like you",
    ],
    howHeading: "The basic workflow",
    how: [
      "Open Claude.ai in your browser.",
      "Paste your brand voice prompt (Guide 1 shows you how).",
      "Brief Claude with your task.",
      "Edit the draft.",
      "Publish.",
    ],
    tierNote:
      "The free tier is enough to follow all guides here. Pro ($20/month) raises the usage limits (it doesn't remove them) if you're writing a lot.",
  },
};

export type MarketersHubCopy = typeof MARKETERS_HUB;
