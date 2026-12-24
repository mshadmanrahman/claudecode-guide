import type { MarketersHubCopy } from "@/lib/hubs/marketers";
import type { Translation } from "@/lib/i18n/bn/tutorials";

/** Bangla copy for /bn/for-marketers. Mirrors `MARKETERS_HUB` key for key. */
export const BN_MARKETERS_HUB: Translation<MarketersHubCopy> = {
  sourceHash: "0e9a4f31a8f06493",
  translatedAt: "2026-12-25",
  content: {
    hero: {
      headline: ["লেখার কাজ অনেক,", "হাতে সময় কম।"],
      headlineMuted: "ভাববেন আপনি। Claude শুধু খালি page-টা ভরে দেবে।",
      lead: "হ্যাঁ, Claude আপনার brand voice-এ social post, blog, email campaign আর ad copy-র draft করে দিতে পারে। claude.ai খুলুন, নিজের পাঁচটা post আর নিচের কোনো guide থেকে একটা prompt paste করুন, তারপর যা আসে সেটা edit করে নিন। Free plan-এই চলে, কিছু install করতে হয় না। Strategy আর শেষ সিদ্ধান্ত আপনার হাতেই থাকে।",
      journeys: [
        {
          id: "content",
          label: "Content আর copy",
          tagline: "Brief থেকে draft",
          note: "Blog post, social media, email আর ad copy। Claude-কে ঠিকমতো brief দিন, এমন একটা first draft পাবেন যেটা edit করার মতো।",
        },
        {
          id: "campaigns",
          label: "Campaign",
          tagline: "Launch থেকে result",
          note: "যেকোনো campaign-এর copy, email sequence, ad variation আর landing page-এর headline।",
        },
        {
          id: "strategy",
          label: "Research আর strategy",
          tagline: "লেখা শুরুর আগে",
          note: "Competitor analysis, customer persona research আর positioning-এর angle।",
        },
      ],
      ctaPrimary: "Brand voice দিয়ে শুরু করুন",
      ctaSecondary: "সব guide দেখুন",
    },
    demo: {
      folder: "Eid launch",
      prompt: "এই product update থেকে ইংরেজিতে একটা LinkedIn post আর newsletter-এর জন্য ছোট একটা লেখা বানিয়ে দিন",
      reply:
        "**LinkedIn:** 120 word, শুরু customer-এর সমস্যা দিয়ে, একটা link।\n**Newsletter:** 60 word, একই কথা, শেষটা একটু নরম।\nদুটোই launch-copy.md-তে save করেছি, voice.md থেকে নেওয়া আপনার brand voice-এ।",
    },
    strip: {
      heading: "Claude-এর সাথে একজন মার্কেটারের দিন",
      slots: [
        { time: "08:00", label: "Strategy", title: "এই সপ্তাহে কোন content বানানোর মতো, সেটা ঠিক করুন" },
        { time: "10:00", label: "Creation", title: "Content-এর তিনটা angle বের করে সবচেয়ে ভালোটা নিন" },
        { time: "12:00", label: "Analysis", title: "গত সপ্তাহের data থেকে পরিষ্কার একটা গল্প বের করুন" },
        { time: "14:00", label: "Copy", title: "Headline, subject line আর CTA আরও ধারালো করুন" },
        { time: "17:00", label: "Planning", title: "৫ মিনিটে আগামী সপ্তাহের content calendar বানান" },
      ],
    },
    cards: {
      heading: "আপনার কাজের জায়গা বেছে নিন",
      introBefore: "Marketing-এর কাজে Claude তিনভাবে ব্যবহার করা যায়। একটা বেছে নিলে সেই কাজের",
      introCount: "{n}টা guide",
      introAfter: "দেখতে পাবেন।",
      open: "খুলুন",
      difficulty: { beginner: "নতুনদের জন্য", intermediate: "মাঝারি" },
      journeys: [
        {
          id: "content",
          label: "Content আর copy",
          tagline: "Social, blog, email",
          note: "Claude-কে আপনার brand voice, audience আর angle দিন। এমন first draft পাবেন, যেটা edit করলেই চলে, নতুন করে লিখতে হয় না।",
          cluster: "Content বানানো",
        },
        {
          id: "campaigns",
          label: "Campaign",
          tagline: "Email, ad, landing page",
          note: "একটা brief থেকে campaign-এর copy: subject line, ad variation আর email sequence।",
          cluster: "Campaign copy",
        },
        {
          id: "strategy",
          label: "Research আর strategy",
          tagline: "লেখা শুরুর আগে",
          note: "Competitor-রা কে কোথায় আছে, customer কোন ভাষায় কথা বলে, আর positioning-এর angle। এটা প্রথম draft, নিজের research দিয়ে মিলিয়ে নেবেন।",
          cluster: "Research",
        },
      ],
    },
    gettingStarted: {
      heading: "শুরু করবেন যেভাবে",
      lead: "কোনো setup লাগবে না। একটা browser, একটা Claude account আর আপনার আগের কিছু content থাকলেই চলবে।",
      needHeading: "যা লাগবে",
      need: [
        "একটা Claude account (free plan হলেই চলবে)",
        "একটা browser",
        "আপনার brand voice-এর উদাহরণ: আগের ৩ থেকে ৫টা লেখা, যেগুলো পড়লে সবচেয়ে বেশি আপনাদের মতো লাগে",
      ],
      howHeading: "কাজটা যেভাবে চলে",
      how: [
        "Browser-এ Claude.ai খুলুন।",
        "আপনার brand voice prompt-টা paste করুন (Guide 1-এ দেখানো আছে কীভাবে)।",
        "Claude-কে কাজটার brief দিন।",
        "Draft-টা edit করুন।",
        "Publish করুন।",
      ],
      tierNote:
        "এখানকার সব guide শেষ করতে free plan-ই যথেষ্ট। অনেক বেশি লেখালেখি করলে Pro ($20/month) নিতে পারেন, তাতে ব্যবহারের সীমা বাড়ে। তবে সীমা পুরোপুরি উঠে যায় না।",
    },
  },
};
