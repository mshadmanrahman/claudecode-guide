import type { MarketerGuide } from "@/lib/marketer-guides";
import type { Translation } from "@/lib/i18n/bn/tutorials";

export const BN_MARKETER_GUIDES_M1: Partial<Record<string, Translation<MarketerGuide>>> = {
  "give-claude-your-brand-voice": {
    sourceHash: "0a44b62f077773a1",
    translatedAt: "2026-12-25",
    content: {
      title: "Claude-কে আপনার brand voice শেখান",
      slug: "give-claude-your-brand-voice",
      duration: "১০ মিনিট",
      difficulty: "beginner",
      description:
        "Claude-কে আপনার brand-এর tone-এ লিখতে শেখান, যাতে প্রতিটা লেখা আপনাদের মতো শোনায়, chatbot-এর মতো না।",
      intro:
        "নিজের voice না দেখানো পর্যন্ত Claude তার default voice-এই লেখে। এই guide-এ আপনি একটা brand voice prompt বানাবেন, যেটা যেকোনো chat-এর শুরুতে paste করা যায়। তাতে প্রতিটা draft-এ edit কম লাগবে।",
      situation: {
        scene:
          "Claude যা-ই লেখে, সব একই রকম শোনায়। Generic, পরিপাটি, কিন্তু পড়ার পর কিছু মনে থাকে না। আর আপনাদের মতো তো একেবারেই না।",
        outcome:
          "এই guide শেষ করলে Claude আপনার brand voice-এ লিখবে, আর যা লিখবে তাতে edit লাগবে অনেক কম।",
      },
      outcomes: [
        "একটা brand voice prompt, যেটা Claude-এর যেকোনো chat-এ paste করতে পারবেন",
        "এমন লেখা, যেটা আপনার brand-এর মতো শোনায়, template-এর মতো না",
        "Claude আপনার জন্য যা লিখবে, তার প্রতিটাতে কম edit",
      ],
      promptContrast: {
        bad: "আমাদের নতুন product launch নিয়ে একটা LinkedIn post লিখে দিন",
        good: "এটা আমাদের brand voice guide: [voice guide paste করুন]। আর এই তিনটা আমাদের সবচেয়ে ভালো চলা LinkedIn post: [উদাহরণ paste করুন]। এবার আমাদের নতুন product launch নিয়ে ইংরেজিতে একটা LinkedIn post লিখে দিন। মূল কথা: [launch-টা কী, লিখুন]। Audience: [কারা পড়বে, লিখুন]। 200 word-এর মধ্যে রাখুন, আর voice যেন উদাহরণগুলোর সাথে হুবহু মেলে।",
        why: "Claude আপনার voice শেখে উদাহরণ দেখে, \"professional কিন্তু friendly\" ধরনের বিশেষণ শুনে না। বর্ণনার চেয়ে আসল লেখার নমুনা সব সময় ভালো কাজ করে।",
      },
      steps: [
        {
          title: "আপনাদের সবচেয়ে ভালো ৩ থেকে ৫টা লেখা জোগাড় করুন",
          description:
            "যে লেখাগুলো পড়লে সবচেয়ে বেশি আপনাদের brand মনে হয়, সেগুলো নিন: ভালো engagement পাওয়া একটা LinkedIn post, team যে email নিয়ে খুশি ছিল, product page-এর যে অংশে tone একদম ঠিক আছে। এগুলো দেখেই Claude শিখবে। কয়টা দিলেন তার চেয়ে কেমন দিলেন সেটা বেশি জরুরি। দশটা মাঝারি লেখার চেয়ে তিনটা দারুণ লেখা ভালো।",
        },
        {
          title: "কোন জিনিসগুলোর জন্য আপনাদের মতো শোনায়, বের করুন",
          description:
            "লেখাগুলো পরপর পড়ুন আর ভাবুন: এগুলোর মধ্যে মিল কোথায়? দেখুন বাক্য কত বড় (ছোট আর সোজা, নাকি লম্বা আর গোছানো?), কতটা formal (contraction আছে? slang আছে?), মজা করা হয় কি না (সূক্ষ্ম, খোলামেলা, নাকি একদমই না?), আর কোনো দাবি কীভাবে করা হয় (সরাসরি, নাকি শর্ত দিয়ে?)। ৪ থেকে ৬টা নির্দিষ্ট জিনিস লিখে রাখুন।",
        },
        {
          title: "Voice নিয়ে ছোট একটা summary লিখুন",
          description:
            "যা খেয়াল করলেন, সেটা ৩ থেকে ৪টা বাক্যে লিখুন। কী কী করা যাবে না, সেটাও রাখুন। যেমন: \"আমাদের voice সোজাসাপ্টা আর confident, কিন্তু অহংকারী না। আমরা ছোট বাক্য লিখি, corporate jargon এড়িয়ে চলি। মাঝে মাঝে হালকা মজা করি, তবে কথাটা যেন পরিষ্কার থাকে। Exclamation mark ব্যবহার করি না।\" কী রাখবেন সেটা যত জরুরি, কী বাদ দেবেন সেই লাইনটাও ততটাই জরুরি।",
        },
        {
          title: "Brand voice prompt-এর template বানান",
          description:
            "Voice summary, নমুনা লেখা আর কাজটা একটা prompt-এ একসাথে দিন। সাজাবেন এভাবে: আগে voice guide, তারপর উদাহরণ, শেষে ঠিক কী চান। তিনটাই লাগবে। না হলে Claude আপনার voice ছেড়ে নিজের default-এ ফিরে যায়।",
          appDemo: {
            steps: [
              {
                role: "user",
                text: "এটা আমাদের brand voice guide: আমাদের voice সোজাসাপ্টা আর confident, কিন্তু অহংকারী না। আমরা ছোট বাক্য লিখি, corporate jargon এড়িয়ে চলি। মাঝে মাঝে হালকা মজা করি, তবে কথাটা যেন পরিষ্কার থাকে। Exclamation mark ব্যবহার করি না।\n\nআমাদের সবচেয়ে ভালো দুটো LinkedIn post:\n[উদাহরণ 1: \"Most project management software is designed for the tool, not the team. We built Notion differently.\"]\n[উদাহরণ 2: \"We shipped 47 updates last quarter. Your team noticed 3 of them. That's by design.\"]\n\nএবার আমাদের নতুন AI-powered reporting feature নিয়ে ইংরেজিতে একটা LinkedIn post লিখে দিন। মূল কথা: এক click-এ board-ready report। Audience: mid-market B2B company-র Operations Manager। 180 word-এর মধ্যে।",
              },
              {
                role: "claude",
                text: "আপনাদের voice মিলিয়ে একটা draft:\n\nBoard reports used to take half a day.\n\nNot because the data was hard to find. Because formatting it was a full-time job.\n\nWe changed that. Our new reporting feature turns your raw data into board-ready slides in one click. No Excel gymnastics. No manual formatting. No Saturday night dread.\n\nOperations teams at companies like [yours] are running their first board report in under 10 minutes.\n\nThe feature is live. If you want to see it in action, the link is in the comments.\n\nআরও সোজাসাপ্টা বা আরও data-নির্ভর কিছু চাইলে বলুন, দুটো আলাদা angle দিতে পারি।",
                delay: 800,
              },
            ],
          },
        },
        {
          title: "Template-টা save করে রাখুন, বারবার কাজে লাগবে",
          description:
            "একটা Claude Project বানান আর Project Instructions-এ আপনার brand voice prompt-টা paste করুন। এরপর ওই project-এ নতুন যে chat-ই খুলুন, Claude শুরু থেকেই আপনার voice জানবে। চাইলে prompt-টা কোনো notes app বা doc-এও রাখতে পারেন, chat শুরুর সময় copy করে নেবেন। এই setup একবার করলেই লাভটা থেকে যায়: বাড়তি কষ্ট ছাড়াই Claude-এর প্রতিটা লেখা আরও ভালো হয়।",
        },
      ],
      nextLink: {
        label: "Claude দিয়ে social media post লিখুন",
        href: "/bn/for-marketers/write-social-media-posts-with-claude",
      },
    },
  },

  "write-social-media-posts-with-claude": {
    sourceHash: "1e74738292035394",
    translatedAt: "2026-12-25",
    content: {
      title: "Claude দিয়ে social media post লিখুন",
      slug: "write-social-media-posts-with-claude",
      duration: "৫ মিনিট",
      difficulty: "beginner",
      description:
        "Social media-র কাজে Claude কীভাবে ব্যবহার করবেন: LinkedIn, X আর Instagram-এর জন্য এমন post draft করুন যেটা মানুষের লেখা মনে হয়। তারপর brief-টা skill হিসেবে save করুন, যাতে প্রতিটা post শুরু থেকেই brand-এর সাথে মেলে।",
      intro:
        "একটা social post draft করতে ৫ মিনিট লাগার কথা, ৪৫ মিনিট না। Claude সেটা পারে, যদি আপনি শুধু topic না দিয়ে নিজের angle-টাও বলে দেন।",
      situation: {
        scene: "Content calendar-এ এই সপ্তাহে ১৫টা post বাকি। মাথায় idea আছে, কিন্তু লেখা আসছে না।",
        outcome:
          "এই guide শেষ করলে আপনার হাতে থাকবে social post draft করার একটা নিয়ম, যেটা শূন্য থেকে লেখার চেয়ে তাড়াতাড়ি হয় আর first draft-ও ভালো আসে।",
      },
      outcomes: [
        "যেকোনো social platform-এর জন্য ২ মিনিটের কম সময়ে draft করার একটা নিয়ম",
        "এমন post, যেটা edit করলেই চলে, নতুন করে লিখতে হয় না",
        "নিয়মিত post, যাতে calendar ভরা থাকে",
      ],
      promptContrast: {
        bad: "Marketing-এ AI নিয়ে একটা LinkedIn post লিখে দিন",
        good: "Marketing-এ AI নিয়ে আমার একটা insight share করে ইংরেজিতে একটা LinkedIn post লিখে দিন। আমার কথা হলো: বেশিরভাগ মার্কেটার AI ভুলভাবে ব্যবহার করছেন, কারণ তারা quality বাদ দিয়ে volume-এর পেছনে ছুটছেন। Audience: B2B SaaS company-র marketing manager আর director। Tone: সোজাসাপ্টা, একটু উল্টো কথা বলার ঢং, যেন কাজ করতে গিয়ে ঠেকে শেখা একজন মানুষ বলছেন। শেষে এমন একটা প্রশ্ন রাখুন যাতে মানুষ comment করে। 180 word-এর মধ্যে। Hashtag না। \"In today's world...\" ধরনের generic শুরু না।",
        why: "Platform, audience, আপনার নিজের angle, tone, format-এর সীমা আর কী বাদ দিতে হবে, এগুলো পেলে Claude এমন post লিখতে পারে যেটা দেখেই আপনি delete করে দেবেন না।",
      },
      steps: [
        {
          title: "Topic না, angle দিয়ে শুরু করুন",
          description:
            "Topic হলো \"marketing-এ AI\"। Angle হলো \"বেশিরভাগ মার্কেটার volume-এর পেছনে ছুটে ভুল করছেন\"। Angle আছে বলেই post-টা পড়ার মতো হয়। Claude খোলার আগে একটা বাক্য লিখুন: \"এটা নিয়ে আমার নিজের কথা হলো: [...]\"। এটা ভরতে না পারলে post-টা লেখার সময় এখনও হয়নি।",
        },
        {
          title: "Platform আর format-এর সীমা বলে দিন",
          description:
            "Claude-কে বলুন কোন platform, কত character বা word, hashtag চান কি না, আর post-টা কীভাবে সাজানো হবে। LinkedIn-এ line break দিয়ে একটু লম্বা post চলে। Twitter/X-এ অকাজের একটা বাক্যও রাখা যায় না। Instagram-এ আগে hook, তারপর caption। একেক platform-এর নিয়ম একেক রকম, তাই কোনটার জন্য লিখছে সেটা Claude-এর জানা দরকার।",
        },
        {
          title: "৩টা variation চান",
          description:
            "সব সময় ১টা না, ৩টা option চান। শুধু শব্দ বদলানো না, structure বা tone-এ আলাদা variation চাইবেন। একটা ছোট আর ধারালো, একটা একটু ভেবেচিন্তে লেখা, একটা প্রশ্ন দিয়ে শুরু। যেটা সবচেয়ে স্বাভাবিক লাগে সেটা নিন। অনেক সময় এমন একটা দিকও পেয়ে যাবেন, যেটা আপনার মাথায় আসেনি।",
          appDemo: {
            steps: [
              {
                role: "user",
                text: "ইংরেজিতে LinkedIn post-এর 3টা variation লিখে দিন। বিষয়: বেশিরভাগ মার্কেটার quality বাদ দিয়ে volume-এর পেছনে ছুটে AI ভুলভাবে ব্যবহার করছেন। আমার audience হলো B2B SaaS company-র marketing director আর manager। Tone: সোজাসাপ্টা, একটু উল্টো কথা বলার ঢং। প্রতিটার শেষে একটা প্রশ্ন রাখুন যাতে মানুষ comment করে। প্রতিটা 180 word-এর মধ্যে। Hashtag না। Generic শুরু না।",
              },
              {
                role: "claude",
                text: "এই নিন তিনটা variation:\n\n**Variation 1 (সরাসরি দাবি দিয়ে)**\nAI didn't make content marketing harder. Marketers did.\n\nThe tools got faster, so the output tripled. The strategy didn't. Now most teams are producing three times the content to get the same results, because reach without relevance is just noise at scale.\n\nThe marketers winning with AI aren't publishing more. They're publishing better. One piece that actually answers a buyer question beats ten that fill the calendar.\n\nWhat's your ratio looking like right now?\n\n**Variation 2 (গল্প দিয়ে)**\n...\n\n**Variation 3 (প্রশ্ন দিয়ে)**\n...",
                delay: 600,
              },
            ],
          },
        },
        {
          title: "Publish করার আগে hook-টা test করুন",
          description:
            "যে post-টা বেছে নিলেন, তার শুধু প্রথম লাইনটা Claude-এর নতুন একটা chat-এ paste করে জিজ্ঞেস করুন: \"এটা দেখে আপনি কি scroll থামাতেন?\" শুরুটা দুর্বল হলে Claude সোজাসুজি বলে দেবে। আর কোনো review step-এ এত খারাপ post ধরা পড়ে না। Hook দুর্বল হলে ভেতরের কথা পর্যন্ত কেউ যায়ই না।",
        },
        {
          title: "Brief-টা skill হিসেবে save করুন",
          description:
            "একটা brief ভালো কাজ করলে সেটা প্রতিবার paste করা বন্ধ করুন। Skill হলো save করে রাখা কিছু instruction, কাজের সাথে মিললে Claude নিজেই সেটা load করে। তখন শুধু \"আমাদের launch নিয়ে একটা LinkedIn post লিখে দিন\" বললেই Claude আপনার angle, platform-এর নিয়ম আর নিষেধ করা শুরুর লাইনগুলো মাথায় রেখে লেখে। Skill Claude-এর সব plan-এ চলে, Free-তেও। Settings > Capabilities-এ গিয়ে code execution চালু করুন, তারপর Customize > Skills-এ skill-টা add করুন।",
        },
      ],
      nextLink: {
        label: "Claude দিয়ে blog post লিখুন",
        href: "/bn/for-marketers/write-blog-posts-with-claude",
      },
      relatedTutorials: [
        { href: "/bn/tutorials/your-first-skill", title: "আপনার post-এর brief-কে একটা reusable skill বানান" },
      ],
    },
  },

  "write-blog-posts-with-claude": {
    sourceHash: "d5ffec37abe53605",
    translatedAt: "2026-12-25",
    content: {
      title: "Claude দিয়ে blog post লিখুন",
      slug: "write-blog-posts-with-claude",
      duration: "১৫ মিনিট",
      difficulty: "intermediate",
      description:
        "Topic আর brief থেকে পুরো একটা first draft। Claude হবে আপনার সহলেখক, ভাবার কাজটা আপনারই থাকবে।",
      intro:
        "শুধু একটা topic দিলে Claude পড়ার মতো blog post লিখতে পারে না। তার একটা brief লাগে। এই guide দেখাবে brief-টা কীভাবে লিখলে first draft দেখে লজ্জা পাবেন না, বরং খুশি মনে edit করতে বসবেন।",
      situation: {
        scene:
          "Brief approve হয়ে গেছে। Keyword-ও ঠিক। Draft জমা দিতে হবে বৃহস্পতিবার, অথচ page এখনও খালি।",
        outcome:
          "এই guide শেষ করলে আপনার হাতে থাকবে এমন একটা নিয়ম, যেটা brief থেকে এমন draft বানায় যা দেখে লজ্জা পাবেন না, খুশি মনে edit করবেন।",
      },
      outcomes: [
        "Brief থেকে ২০ মিনিটের কম সময়ে পুরো একটা first draft",
        "Blog post-এর একটা structure, যেটা যেকোনো topic-এ কাজ করে",
        "Claude-এর সাথে মিলে লেখার একটা workflow, যেটা প্রতিটা article-এ ব্যবহার করবেন",
      ],
      promptContrast: {
        bad: "Content marketing trend নিয়ে একটা blog post লিখে দিন",
        good: "আমাদের B2B marketing blog-এর জন্য ইংরেজিতে একটা blog post-এর first draft লিখে দিন। Topic: বেশিরভাগ content marketing থেকে lead আসে না কেন। Target keyword: \"B2B content strategy\"। পাঠক: 50-500 জনের company-র Marketing Director, যাদের content team আছে কিন্তু ROI দেখছেন না। Angle: সমস্যা content-এর পরিমাণে না, সমস্যা হলো buyer কী খুঁজছে তার সাথে content-এর মিল নেই। Structure: চমকে দেওয়ার মতো একটা stat বা দাবি দিয়ে intro, subheading-সহ 3টা মূল section, প্রতিটা section-এ বাস্তব উদাহরণ, শেষে কী করতে হবে তার step। Tone: সোজাসাপ্টা, buzzword না, পাঠককে \"you\" বলে লেখা। 1,200 word।",
        why: "Brief পুরো হলে (audience, angle, structure, tone, word count, keyword) এমন draft আসে, যেটা edit করলেই চলে, নতুন করে লিখতে হয় না।",
      },
      steps: [
        {
          title: "Claude খোলার আগে brief-টা লিখুন",
          description:
            "Brief লেখা বাড়তি কোনো প্রস্তুতি না, এটাই আসল কাজ। Claude-এ কিছু লেখার আগে এগুলো লিখে ফেলুন: topic, সেটা নিয়ে আপনার নিজের angle, পাঠক কে (role, company কত বড়, কী নিয়ে ভুগছেন), মূল keyword, কেমন structure চান, tone, আর কত word। এর কোনোটা অস্পষ্ট হলে draft-ও অস্পষ্ট হবে। Brief-এ ১০ মিনিট দিলে নতুন করে লেখার ৪০ মিনিট বাঁচে।",
        },
        {
          title: "আগে Claude-এর কাছে ৫টা angle চান",
          description:
            "নিজের angle পাকা করার আগে Claude-কে বলুন: \"এই আমার topic আর audience। এই article-টা কোন কোন দিক থেকে লেখা যায়, 5টা আলাদা angle দিন। প্রতিটা কেন interesting, এক বাক্যে বলুন।\" যেটা দিয়ে শুরু করেছিলেন তার চেয়ে ভালো একটা angle পেয়ে যেতে পারেন। সবচেয়ে বেশি চমক দেয় যেটা, সেটা না নিয়ে আপনি নিজে যেটা সত্যিই বিশ্বাস করেন সেটা নিন।",
        },
        {
          title: "পুরো draft-এর আগে outline চান",
          description:
            "Claude-কে পুরো brief দিয়ে একটা outline চান: প্রতিটা section-এর heading, সেখানে কী থাকবে তা এক বাক্যে, আর শুরুর hook। Draft চাওয়ার আগে outline-টা দেখে নিন। কোনো heading দুর্বল হলে বা structure ঠিক না থাকলে এখানেই ঠিক করুন, পরে 1,200 word ধরে edit করার চেয়ে সহজ।",
        },
        {
          title: "ভালো লেখা চাইলে এক section এক section করে লিখুন",
          description:
            "Claude-কে একবারে পুরো 1,200 word লিখতে বলবেন না। আগে intro আর প্রথম section চান, দেখে নিন, তারপর এগোন। তাতে tone সরে গেলে শুরুতেই ধরতে পারবেন, যুক্তি অন্যদিকে গেলে ফেরাতে পারবেন। আর Claude নিজে থেকে উদাহরণ বা data বানিয়ে ফেলার আগেই আপনি নিজেরটা দিয়ে দিতে পারবেন, পরে মুছতে হবে না। এই বাড়তি ১০ মিনিটে draft চোখে পড়ার মতো ভালো হয়।",
          appDemo: {
            steps: [
              {
                role: "user",
                text: "এই article-এর intro আর প্রথম section ইংরেজিতে লিখে দিন। Approve করা outline:\n\n- Hook: content ROI নিয়ে একটা stat বা জোরালো দাবি\n- Intro: content অনেক, কিন্তু lead আসছে না, এই ফাঁকটা\n- Section 1: বেশিরভাগ content কেন search engine-এর জন্য লেখা, buyer-এর জন্য না\n- [এরপর আরও 2টা section]\n\nTone: সোজাসাপ্টা, buzzword না, পাঠককে \"you\" বলে লেখা। Target keyword: B2B content strategy। Intro + section 1 মিলে 350 word।",
              },
              {
                role: "claude",
                text: "এই নিন intro আর প্রথম section:\n\n**Why Most B2B Content Doesn't Generate Leads (And What to Do Instead)**\n\n70% of B2B buyers consume 3 to 5 pieces of content before talking to a salesperson. Most of them never find yours.\n\nNot because you're not publishing. Most marketing teams are publishing more than ever. The problem is that the content is optimized for search rankings, not buyer decisions.\n\n**Section 1: The Search Engine Trap**\n\nHere's what happens in most B2B content teams...",
                delay: 700,
              },
            ],
          },
        },
        {
          title: "Claude-এর কাছে ৫টা title চান",
          description:
            "যে title দিয়ে শুরু করেছিলেন, সেটাই রেখে দেবেন না। Draft শেষ হলে সেটা আবার Claude-কে দিয়ে বলুন: \"এই article-এর জন্য ইংরেজিতে 5টা title দিন। চালাকির চেয়ে search intent আর স্পষ্টতাকে বেশি priority দিন। 5টার মধ্যে অন্তত 3টায় target keyword রাখুন।\" Article-এ আসলে যা আছে আর পাঠক Google-এ যা লিখে খুঁজবে, এই দুটোর সাথে যেটা সবচেয়ে ভালো মেলে সেটা নিন।",
        },
      ],
      nextLink: {
        label: "Claude দিয়ে email campaign লিখুন",
        href: "/bn/for-marketers/write-email-campaigns-with-claude",
      },
    },
  },

  "write-email-campaigns-with-claude": {
    sourceHash: "ef9f54190289d88c",
    translatedAt: "2026-12-25",
    content: {
      title: "Claude দিয়ে email campaign লিখুন",
      slug: "write-email-campaigns-with-claude",
      duration: "১০ মিনিট",
      difficulty: "beginner",
      description:
        "যেকোনো campaign-এর subject line, preview text আর email-এর body draft করুন। Nurture sequence থেকে product launch, সবকিছুর জন্য।",
      intro:
        "সব একসাথে লিখতে গেলে email copy আটকে যায়। Claude-কে campaign-এর brief দিয়ে প্রতিটা অংশ আলাদা করে চাইলে কাজটা অনেক ভালো হয়।",
      situation: {
        scene: "Email campaign যাবে আগামী সপ্তাহে। হাতে campaign-এর brief আছে, কিন্তু copy নেই।",
        outcome:
          "এই guide শেষ করলে আপনার হাতে থাকবে পুরো campaign-এর draft: subject line, body copy আর CTA, সরাসরি আপনার email tool-এ বসানোর মতো।",
      },
      outcomes: [
        "Subject line নিয়ে ঘণ্টার পর ঘণ্টা ভাবা না, test করে দেখা",
        "Brief থেকে আপনার brand voice-এ লেখা email-এর body",
        "এক বসায় কয়েকটা email-এর পুরো একটা sequence",
      ],
      promptContrast: {
        bad: "আমাদের নতুন feature নিয়ে একটা marketing email লিখে দিন",
        good: "আমাদের নতুন AI-powered reporting feature নিয়ে ইংরেজিতে একটা promotional email লিখে দিন। Audience: আমাদের পুরোনো customer, যারা Pro plan-এ আছেন আর নিয়মিত analytics dashboard ব্যবহার করেন। Goal: 7 দিনের মধ্যে তারা যেন নতুন feature-টা try করেন। মূল কথা: Excel-এ 2 ঘণ্টা না দিয়ে এখন এক click-এ board-ready report বানানো যায়। Structure: subject line + preview text (প্রতিটার 5টা option), তাদের এখনকার ঝামেলার কথা দিয়ে শুরু, 3টা bullet-এ feature-এর সুবিধা, একটাই CTA button-এর লেখা আর তার আশেপাশের বাক্য, শেষে sign-off। Tone: আন্তরিক আর উৎসাহী, তবে বাড়াবাড়ি না। Body সর্বোচ্চ 300 word।",
        why: "Audience-এর কোন অংশ, তারা এখন কী করে, goal, মূল কথা, structure আর CTA। এমন একটা campaign brief পেলে Claude সত্যিই কাজ করতে পারে।",
      },
      steps: [
        {
          title: "আগে campaign-এর brief লিখুন",
          description:
            "Claude-কে কিছু লিখতে বলার আগে চারটা প্রশ্নের উত্তর দিন। Email-টা কে পাচ্ছে (\"আমাদের customer\" না, \"Pro plan-এর customer, যারা প্রতি সপ্তাহে analytics দেখেন\")? Offer বা message-টা কী? তারা কী করুক, আপনি চান? এই মুহূর্তে এই audience-এর কাছে কোন একটা সুবিধা সবচেয়ে জরুরি? এই চারটা উত্তরই আপনার brief। Claude brief দেখে লেখে, আপনার মনের কথা সে জানে না।",
        },
        {
          title: "সব সময় ৫টা subject line চান",
          description:
            "প্রথম subject line-টাই নিয়ে নেবেন না। পাঁচভাবে লেখা ৫টা option চান: একটা কৌতূহল জাগায়, একটা সরাসরি সুবিধা বলে, একটা নির্দিষ্ট কোনো ঝামেলার কথা তোলে, একটায় সংখ্যা থাকে, একটা audience-কে সরাসরি ডাকে। শুনতে ভালো লাগলেই হবে না, আপনার list-এ আগে কী কাজ করেছে সেটা দেখে বেছে নিন। Platform-এ সুযোগ থাকলে দুটো test করুন।",
          appDemo: {
            steps: [
              {
                role: "user",
                text: "এই email-এর জন্য ইংরেজিতে 5টা subject line আর 5টা preview text লিখে দিন। Audience: Pro plan-এর পুরোনো customer, যারা আমাদের analytics dashboard ব্যবহার করেন। Goal: তারা যেন নতুন one-click reporting feature-টা try করেন। মূল কথা: এক click-এ board-ready report, Excel আর লাগবে না। Subject line 50 character-এর কম রাখুন। Preview text 90 character-এর কম।",
              },
              {
                role: "claude",
                text: "Subject line:\n1. Your board report just got shorter\n2. One click. Board-ready report. No Excel.\n3. Stop spending weekends in spreadsheets\n4. New: reports your board will actually read\n5. Your analytics just got an upgrade\n\nPreview text:\n1. Generate a complete board report from your dashboard in under 60 seconds.\n2. The 2-hour Excel job is now a one-click export. Here's how to try it.\n3. New reporting feature is live. Your next board meeting just got easier.\n4. Turn your analytics data into a board presentation. One click.\n5. Pro plan perk: board-ready reports, no formatting required.",
                delay: 500,
              },
            ],
          },
        },
        {
          title: "একটা email না, পুরো sequence চান",
          description:
            "Campaign মানে সাধারণত একটা email না। Claude-কে একবারেই পুরো sequence লিখতে বলুন: email 1 (ঘোষণা), email 2 (৩ দিন পর, যারা খোলেননি তাদের আবার সুবিধাটা মনে করিয়ে দেওয়া), email 3 (৫ দিন পর, শেষ সুযোগ বা অন্য customer-দের কথা)। তিনটার brief একসাথে দিলে গল্পটা এক থাকে, আর তিনবার আলাদা করে বসতে হয় না।",
        },
        {
          title: "শুরুর লাইনটা A/B test করুন",
          description:
            "Claude-কে বলুন email-এর প্রথম দুটো বাক্য দুভাবে লিখতে। একটা শুরু হবে ঝামেলার কথা দিয়ে, আরেকটা result দিয়ে। Email কতজন খুলবে, সেটা ঠিক করে subject line। কতজন click করবে, সেটা ঠিক করে প্রথম 20টা word। Click-through rate বাড়াতে আর কোনো edit এই একটা step-এর মতো কাজ করে না।",
        },
      ],
      nextLink: {
        label: "Claude দিয়ে ad copy লিখুন",
        href: "/bn/for-marketers/write-ad-copy-with-claude",
      },
    },
  },
};
