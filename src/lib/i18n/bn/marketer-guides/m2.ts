import type { MarketerGuide } from "@/lib/marketer-guides";
import type { Translation } from "@/lib/i18n/bn/tutorials";

export const BN_MARKETER_GUIDES_M2: Partial<Record<string, Translation<MarketerGuide>>> = {
  "write-ad-copy-with-claude": {
    sourceHash: "2ba01ab989368c76",
    translatedAt: "2026-12-31",
    content: {
      title: "Claude দিয়ে ad copy লিখুন",
      slug: "write-ad-copy-with-claude",
      duration: "১০ মিনিট",
      difficulty: "intermediate",
      description:
        "Google Ads-এর headline, Facebook ad copy আর landing page-এর header বানান। কম সময়ে বেশি variation test করুন।",
      intro:
        "Audience funnel-এর কোন stage-এ আছে, সেটা না ভেবে লিখলে ad copy কাজ করে না। Stage-টা বলে দিলে Claude সেই জায়গার জন্য ঠিক copy-টাই লিখে দেয়।",
      situation: {
        scene:
          "আগামী সপ্তাহে campaign live হবে। A/B test-এর জন্য ৫টা ad variation লাগবে, আর আপনি একটা খালি doc-এর দিকে তাকিয়ে আছেন।",
        outcome:
          "এই guide শেষ করলে আপনার হাতে থাকবে test করার মতো ad copy variation-এর পুরো একটা set, একটাই brief থেকে লেখা।",
      },
      outcomes: [
        "A/B test-এর জন্য তৈরি কয়েকটা ad variation",
        "Funnel-এর ঠিক stage-এর সাথে মেলানো copy",
        "হাতে না গুনেই Google Ads আর Meta-র character limit-এর মধ্যে লেখা",
      ],
      promptContrast: {
        bad: "আমাদের software-এর জন্য Facebook ad copy লিখে দিন",
        good: "আমাদের project management software-এর জন্য ইংরেজিতে Facebook ad-এর 3টা variation লিখে দিন। Audience: 100-500 জনের company-র Operations Manager। এগুলো cold audience-এর ad (awareness stage)। যে ঝামেলার কথা বলব: tool বেশি হওয়ায় team confuse হয়ে যায় আর deadline miss হয়। প্রতিটা variation-এর format: Primary text (সর্বোচ্চ 125 character), Headline (সর্বোচ্চ 40 character), Description (সর্বোচ্চ 30 character)। Voice: সোজাসাপ্টা আর সহানুভূতিশীল, hype না। \"revolutionary\" বা \"game-changing\" ধরনের শব্দ বাদ দিন।",
        why: "Funnel-এর stage (awareness), platform (Facebook) আর character limit, সাথে কী বাদ দিতে হবে। শুধু এই কয়টা input দিলেই লেখা অনেক ভালো আসে।",
      },
      steps: [
        {
          title: "কিছু লেখার আগে funnel-এর stage ঠিক করুন",
          description:
            "Awareness (cold): audience আপনার product চেনে না। শুরু করুন সমস্যাটা দিয়ে। Consideration (warm): audience সমস্যাটা জানে, এখন option মিলিয়ে দেখছে। শুরু করুন আপনি কোথায় আলাদা সেটা দিয়ে। Conversion (retargeting): audience আপনার site-এ এসেছে বা trial শুরু করেছে। শুরু করুন তাদের নির্দিষ্ট আপত্তি বা offer দিয়ে। Stage বদলালে সব বদলায়। একই product, একই audience, তবু তারা কোথায় আছে তার ওপর ad পুরো আলাদা হয়।",
        },
        {
          title: "Platform-এর character limit Claude-কে বলে দিন",
          description:
            "Google Ads: প্রতিটা headline 30 character, প্রতিটা description 90 character। Meta (Facebook/Instagram): primary text 125 character, headline 40 character, description 30 character। LinkedIn: introductory text 150 character, headline 70 character। Limit-গুলো prompt-এ paste করে দিন। Claude সেটা মেনে লিখবে, আপনাকে গুনতে হবে না।",
          appDemo: {
            steps: [
              {
                role: "user",
                text: "আমাদের project management tool-এর জন্য ইংরেজিতে Google Ads-এর 5টা headline আর 3টা description লিখে দিন। Audience: mid-market B2B company-র Operations Manager। Funnel stage: consideration (তারা এখন tool মিলিয়ে দেখছেন)। আমরা যেখানে আলাদা: 3টা tool-এর কাজ একটায় হয়। Character limit: headline সর্বোচ্চ 30, description সর্বোচ্চ 90। \"all-in-one\" কথাটা ব্যবহার করবেন না।",
              },
              {
                role: "claude",
                text: "Headline (30 character-এর মধ্যে):\n1. Replace 3 Tools With One\n2. One Tool. Zero Chaos.\n3. Simplify Your Stack Today\n4. Operations Without the Overlap\n5. Cut the Tool Sprawl Now\n\nDescription (90 character-এর মধ্যে):\n1. Stop switching apps. Manage projects, comms, and reporting in one place. Free trial.\n2. Operations teams at 200+ companies dropped 3 tools after switching. See why.\n3. One platform for projects, tasks, and reporting. 14-day free trial, no credit card needed.",
                delay: 500,
              },
            ],
          },
        },
        {
          title: "সব সময় ৩ থেকে ৫টা variation চান",
          description:
            "একটা version নিয়ে live যাবেন না। কয়েকটা variation চান, আর যেটা কাজ করবে বলে মনে হয়নি সেটাও test করুন। যে ad খুব বেশি সোজাসাপ্টা বা সাদামাটা লাগে, অনেক সময় সেটাই চালাক ad-টার চেয়ে ভালো করে। Claude কয়েক সেকেন্ডে ৫টা variation লিখে দেয়। Ad-এ যখন টাকা খরচ করছেনই, ১টা না, ৫টা option নিয়ে নামুন।",
        },
        {
          title: "Claude-কে দিয়েই তার লেখা যাচাই করান",
          description:
            "Variation-গুলো পাওয়ার পর জিজ্ঞেস করুন: \"এর মধ্যে আপনি কোনটায় click করতেন, কেন? সবচেয়ে দুর্বল কোনটা, কেন?\" দুর্বল hook বা যে দাবিটা মনে ধরে না, Claude প্রায়ই সেটা ধরে ফেলে। এতে লাগে বাড়তি একটা prompt, আর আসল সমস্যাটা ad account-এ যাওয়ার আগেই বের হয়ে আসতে পারে।",
        },
      ],
      nextLink: {
        label: "Claude দিয়ে content repurpose করুন",
        href: "/bn/for-marketers/repurpose-content-with-claude",
      },
    },
  },

  "repurpose-content-with-claude": {
    sourceHash: "ac679b6649f2b869",
    translatedAt: "2026-12-25",
    content: {
      title: "Claude দিয়ে content repurpose করুন",
      slug: "repurpose-content-with-claude",
      duration: "১০ মিনিট",
      difficulty: "beginner",
      description:
        "একটা content থেকে পাঁচটা বানান। Blog থেকে LinkedIn, email, Twitter thread আর video script। প্রতিটা format-এর জন্য একটা prompt।",
      intro:
        "বেশিরভাগ content একবার publish হয়, তারপর সবাই ভুলে যায়। ভালো একটা লেখা থেকে Claude এক বসাতেই আলাদা আলাদা channel-এর জন্য পুরো সপ্তাহের content বানিয়ে দিতে পারে।",
      situation: {
        scene:
          "এইমাত্র ভালো একটা blog post publish করলেন। ৪ ঘণ্টা লেগেছে। ২০০ জন পড়বে, তারপর ওটা আর কারও চোখে পড়বে না।",
        outcome: "এই guide শেষ করলে একটা blog post থেকেই সব channel-এর জন্য এক সপ্তাহের content পাবেন।",
      },
      outcomes: [
        "একটা content থেকে আলাদা channel-এর জন্য ৫ থেকে ৬টা format",
        "বানাতে কম সময়, publish আরও নিয়মিত",
        "Repurpose করার একটা workflow, যেটা প্রতিটা বড় লেখার পর চালাবেন",
      ],
      promptContrast: {
        bad: "এই blog post থেকে social media post বানিয়ে দিন",
        good: "এটা আমার লেখা একটা blog post: [post paste করুন]। এটা থেকে ইংরেজিতে এগুলো বানিয়ে দিন: 1) একটা LinkedIn article (600 word, মূল যুক্তিগুলো থাকবে, তবে LinkedIn-এ মানুষ যেভাবে চোখ বুলিয়ে পড়ে সেভাবে সাজানো), 2) article-টার দিকে টানার জন্য একটা LinkedIn post (150 word, আগ্রহ জাগাবে কিন্তু শেষ কথাটা বলে দেবে না), 3) একটা Twitter/X thread (8টা tweet, প্রতিটা একাই একটা পুরো insight), 4) newsletter-এর পাঠকদের কাছে article-টা নিয়ে একটা email (200 word, আন্তরিক tone, যেন একজনের সাথেই কথা বলছি), 5) short-form video-র জন্য মূল কথাটা নিয়ে 90 সেকেন্ডের একটা script।",
        why: "কোন format-এর জন্য লেখা, সেটা জরুরি। LinkedIn আর Twitter এক রকম পড়া হয় না, email আর blog-ও না। Format বলে দিলে তবেই Claude সেই জায়গার নিয়ম মেনে লিখতে পারে।",
      },
      steps: [
        {
          title: "Repurpose করার মতো ভালো একটা লেখা দিয়ে শুরু করুন",
          description:
            "মূল লেখায় জিনিস থাকলে তবেই repurpose কাজ করে: পরিষ্কার যুক্তি আছে এমন লম্বা blog post, আসল insight আছে এমন podcast-এর transcript, data আছে এমন বিস্তারিত report। 400 word-এর হালকা একটা post থেকে হালকা social content-ই আসবে। কাজ শুরুর আগে দেখে নিন, মূল লেখায় বের করে আনার মতো ৫-৬টা idea আছে কি না। না থাকলে আগে সেটাকেই ভালো করুন।",
        },
        {
          title: "একবারেই পুরো repurpose prompt চালান",
          description:
            "মূল লেখাটা paste করুন আর সব format এক message-এই চান। প্রতিটার platform, কত word বা character, আর লেখাটার কাজ কী, বলে দিন। Claude এক উত্তরেই ৫টা format দিয়ে দেবে। আলাদা করে একটা একটা বানাতে হবে না, একসাথে দেখে edit করে নিতে পারবেন।",
          appDemo: {
            steps: [
              {
                role: "user",
                text: "এটা আমার লেখা একটা blog post: [B2B content থেকে lead আসে না কেন, তা নিয়ে 1,200 word-এর post]।\n\nএটা থেকে ইংরেজিতে এগুলো বানিয়ে দিন:\n1. LinkedIn article (600 word, subheading-সহ, চোখ বুলিয়ে পড়া যায়, LinkedIn-এর পাঠকের মতো করে)\n2. Article-টার দিকে টানার জন্য LinkedIn post (150 word, hook থাকবে, শেষ কথাটা বলে দেবে না)\n3. Twitter/X thread (8টা tweet, প্রতিটা post থেকে নেওয়া একটা আলাদা insight)\n4. Newsletter-এর পাঠকদের কাছে article-টা নিয়ে email (200 word, আন্তরিক tone, first person)\n5. 90 সেকেন্ডের video script (শুধু মূল কথা, কথা বলার মতো করে, jargon না)",
              },
              {
                role: "claude",
                text: "**1. LinkedIn article (600 word)**\n\nWhy Your Content Team Is Busy and Your Pipeline Is Empty\n\nMost B2B marketing teams are publishing more content than ever. Most of them are seeing less pipeline from it than two years ago...\n\n**2. LinkedIn post (150 word)**\n\nWe spent a year publishing 3 articles a week.\n\nOrganic traffic went up. Pipeline stayed flat.\n\nThe problem wasn't the content. It was where in the funnel it sat...\n\n**3. Twitter/X thread (8টা tweet)**\n\nTweet 1: Most B2B content fails at the same point. Not at distribution. Not at SEO. At buyer intent.\n\nTweet 2: Here's the pattern I see over and over...",
                delay: 800,
              },
            ],
          },
        },
        {
          title: "কোন channel-এ tone সরে গেছে, দেখে নিন",
          description:
            "৫টা format পরপর পড়ুন। Twitter thread যদি blog post-এর মতো শোনায়, বা email যদি press release-এর মতো লাগে, Claude-কে tone ঠিক করতে বলুন: \"Twitter thread-টা বেশি formal লাগছে। আরও casual আর সোজাসাপ্টা করে লিখুন, যেন কাজ করা একজন মানুষ চট করে একটা কথা share করছেন।\" একেক channel-এ কথা বলার ধরন একেক রকম। Repurpose করতে গিয়ে সবচেয়ে বেশি ভুল হয় এই tone-এই।",
        },
        {
          title: "প্রতি সপ্তাহে একবারে সেরে ফেলুন",
          description:
            "প্রতি সপ্তাহের publishing-এর নিয়মে repurpose করাটা ঢুকিয়ে নিন। সোমবার মূল লেখাটা publish করুন। মঙ্গলবার repurpose করুন। বাকি format-গুলো সপ্তাহের বাকি দিনের জন্য schedule করে দিন। এক বসাতেই পুরো সপ্তাহের content হয়ে যায়। না হলে শূন্য থেকে একই পরিমাণ content বানাতে পুরো সপ্তাহ চলে যায়।",
        },
      ],
      nextLink: {
        label: "Claude দিয়ে market research করুন",
        href: "/bn/for-marketers/do-market-research-with-claude",
      },
    },
  },

  "do-market-research-with-claude": {
    sourceHash: "dd4304d917d8945e",
    translatedAt: "2026-12-31",
    content: {
      title: "Claude দিয়ে market research করুন",
      slug: "do-market-research-with-claude",
      duration: "১৫ মিনিট",
      difficulty: "intermediate",
      description:
        "Competitor analysis, customer persona research আর market-এর summary-র জন্য Claude ব্যবহার করুন। মূল source-এ যাওয়ার আগে প্রথম ধাপের research তাড়াতাড়ি সেরে নিন।",
      intro:
        "Research শুরু করার জন্য Claude ভালো, শেষ করার জন্য না। এই guide দেখাবে কীভাবে Claude দিয়ে তাড়াতাড়ি hypothesis আর framework বানাবেন, তারপর এখনকার মূল source দিয়ে সেগুলো মিলিয়ে নেবেন।",
      situation: {
        scene:
          "নতুন campaign-এর জন্য competitor-দের একটা summary লাগবে। হাতে সময় ২ ঘণ্টা, ২ সপ্তাহ না।",
        outcome:
          "এই guide শেষ করলে আপনার হাতে থাকবে market research-এর একটা workflow। একদম শূন্য থেকে শুরু করতে হবে না, যাচাই করার মতো ভালো একটা first draft পেয়ে যাবেন।",
      },
      outcomes: [
        "Competitor-দের পুরো ছবির একটা summary, যা মিলিয়ে দেখে তার ওপর কাজ এগোনো যায়",
        "Customer persona-র draft, যেটা আসল data দিয়ে মিলিয়ে নেবেন",
        "শুধু খোলা প্রশ্ন না, test করার মতো research hypothesis",
      ],
      promptContrast: {
        bad: "Project management software-এর market নিয়ে research করে দিন",
        good: "আমি একটা project management tool-এর campaign launch করছি, audience হলো mid-market B2B company-র Operations team। আমাকে দিন: 1) এই জায়গার সেরা 5টা competitor, তাদের positioning আর marketing-এ তারা কীসের ওপর জোর দেয়। 2) Project management tool বাছার সময় Operations team-রা সবচেয়ে বেশি যে তিনটা সমস্যার কথা বলে (public review আর forum থেকে আপনি যা জানেন তার ভিত্তিতে)। 3) এই সমস্যাগুলো বোঝাতে Operations Manager-রা সাধারণত যে শব্দ আর কথা ব্যবহার করেন, ইংরেজিতে হুবহু। 4) আমাদের campaign-এর জন্য positioning-এর তিনটা angle, যেগুলো market-এ এখনও সবাই বলে ফেলেনি।",
        why: "নির্দিষ্ট একটা segment (Operations team, mid-market B2B) আর ঠিক কী চান (শুধু \"information\" না, positioning-এর angle) বলে দিলে Claude এলোমেলো লম্বা উত্তর না দিয়ে কাজে লাগার মতো একটা শুরু দেয়।",
      },
      steps: [
        {
          title: "আগে market-এর overview চান",
          description:
            "শুরু করুন পুরো ছবিটা দিয়ে: বড় player কারা, আর তারা নিজেদের কীভাবে দেখায়? Claude-কে বলুন প্রতিটা competitor-এর মূল positioning এক বাক্যে দিতে, আর marketing-এ তারা কীসে জোর দেয় সেটাও বলতে (দাম, সহজ ব্যবহার, integration, enterprise feature ইত্যাদি)। এতে বুঝবেন কোথায় ভিড় বেশি আর কোথায় জায়গা ফাঁকা।",
        },
        {
          title: "Customer-রা কোন ভাষায় বলে, সরাসরি জিজ্ঞেস করুন",
          description:
            "একজন মার্কেটারকে Claude সবচেয়ে কাজের যে জিনিসটা দিতে পারে, সেটা হলো আসল customer-দের ভাষা। জিজ্ঞেস করুন: \"এই সমস্যার কথা বলতে গিয়ে [audience] review আর forum post-এ সাধারণত কোন কোন শব্দ আর কথা ব্যবহার করে?\" এই ভাষাই সরাসরি যাবে আপনার copy, landing page আর ad creative-এ। মানুষ সেই ad-এই click করে, যেখানে নিজের মুখের কথা দেখতে পায়।",
          appDemo: {
            steps: [
              {
                role: "user",
                text: "Project management tool নিয়ে বিরক্তির কথা বলতে গিয়ে mid-market B2B company-র Operations Manager-রা review আর forum-এ সাধারণত কোন কোন শব্দ আর কথা ব্যবহার করেন? Summary না, ইংরেজিতে ঠিক সেই শব্দ আর কথাগুলোই দিন।",
              },
              {
                role: "claude",
                text: "Public review site আর forum-এর pattern থেকে দেখা যায়, এই segment-এর Operations Manager-রা সাধারণত এগুলো বলেন:\n\nTool বেশি হয়ে গেলে: \"too many tabs open,\" \"tool sprawl,\" \"living in 4 different apps,\" \"nothing talks to each other\"\n\nকাজের অবস্থা বোঝা না গেলে: \"I never know what's actually done,\" \"status updates are always wrong,\" \"nobody updates the project board\"\n\nTeam tool ব্যবহার না করলে: \"the team stops using it after week 2,\" \"too complicated for the ops team,\" \"IT loves it, ops hates it\"\n\nকার দায়িত্ব সেটা স্পষ্ট না হলে: \"things fall through the cracks,\" \"unclear who owns what,\" \"no single source of truth\"\n\nএই কথাগুলো 2022-2024 সালের G2 আর Capterra review-তে বেশি দেখা যায়। Copy-তে ব্যবহার করার আগে এখনকার review দেখে মিলিয়ে নিন।",
                delay: 700,
              },
            ],
          },
        },
        {
          title: "ফাঁকা জায়গা আর positioning-এর সুযোগ জিজ্ঞেস করুন",
          description:
            "Market-এর ছবি আর customer-এর ভাষা হাতে এলে জিজ্ঞেস করুন: \"সেরা competitor-রা নিজেদের যেভাবে দেখায়, তাতে customer-এর কোন সমস্যাগুলোর কথা তাদের marketing-এ নেই? এই market-এর সাথে যেভাবে কথা বলা হচ্ছে, তাতে ফাঁক কোথায়?\" এতে positioning-এর এমন angle পাবেন যেটা আপনার campaign নিজের করে নিতে পারে, ভিড়ের মধ্যে লড়তে হবে না।",
        },
        {
          title: "সবকিছু এখনকার মূল source দিয়ে মিলিয়ে নিন",
          description:
            "Claude-এর জানার একটা শেষ তারিখ আছে। তাই এই উত্তরগুলোকে fact না ধরে hypothesis ধরুন। Campaign brief-এ কিছু বসানোর আগে মিলিয়ে নিন এখনকার G2 বা Capterra review, আপনার audience-এর সাম্প্রতিক Reddit বা LinkedIn thread, আর যে কয়টা customer interview করতে পারেন তার সাথে। Claude তাড়াতাড়ি শুরু করার একটা framework দেয়। সেটা এখনও সত্যি কি না, বলবে আপনার নিজের research।",
        },
      ],
      nextLink: {
        label: "সব marketer guide-এ ফিরে যান",
        href: "/bn/for-marketers",
      },
      relatedTutorials: [
        { href: "/bn/tutorials/ship-a-landing-page", title: "Positioning test করতে একটা landing page live করুন" },
      ],
    },
  },
};
