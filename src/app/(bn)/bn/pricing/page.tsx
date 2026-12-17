import type { Metadata } from 'next';
import Link from 'next/link';
import { ogImage } from '@/lib/og/image';
import { topicObjectSrc } from '@/data/card-objects';

const title = 'Claude-এর দাম কত? Free, Pro, Max, Ultra | বাংলায়';
const description =
  'Claude ব্যবহার করা যায় ফ্রিতে। বেশি ব্যবহারে Pro $20, Max $100, Ultra $200 প্রতি মাসে। বাংলাদেশ থেকে কীভাবে pay করবেন, আর shared account কেন কিনবেন না।';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: 'https://claudecodeguide.dev/bn/pricing' },
  openGraph: {
    images: [ogImage('bn', 'Claude-এর দাম')],
    title,
    description,
    type: 'article',
    url: 'https://claudecodeguide.dev/bn/pricing',
  },
};

const CHECKED = '2026-12-17';

/** From claude.com/pricing, checked on CHECKED. Prices are in US dollars. */
const PLANS: ReadonlyArray<{ name: string; price: string; who: string; what: string }> = [
  {
    name: 'Free',
    price: '$0',
    who: 'চেষ্টা করে দেখতে, রোজকার ছোট কাজ',
    what: 'web, desktop আর mobile-এ chat, web search, file বানানো, memory, connector, Artifacts, Skills, আর Claude Design, Docs, Slides। Usage সীমিত, প্রতি ৫ ঘণ্টা আর প্রতি সপ্তাহে। Claude Code নেই।',
  },
  {
    name: 'Pro',
    price: '$20/মাস (বছরে একবারে নিলে মাসে $17)',
    who: 'যারা প্রায় প্রতিদিন কাজে ব্যবহার করেন',
    what: 'Free-এর সব, সঙ্গে বেশি usage। Claude Code, Projects, Claude in Chrome আর Microsoft 365, task hand off আর schedule করা। Limit বাড়ে, উঠে যায় না।',
  },
  {
    name: 'Max',
    price: '$100/মাস',
    who: 'সারাদিন Claude দিয়ে কাজ করেন',
    what: 'Pro-এর 5x usage, প্রতি ৫ ঘণ্টা আর প্রতি সপ্তাহে। Fable model, weekly limit-এর অর্ধেক পর্যন্ত। মাসে $100-এর API credit।',
  },
  {
    name: 'Ultra',
    price: '$200/মাস',
    who: 'খুব লম্বা task চালান',
    what: 'Pro-এর 10x weekly usage। Verified account-এ ৫ ঘণ্টার limit নেই। মাসে $200-এর API credit।',
  },
];

const linkClass = 'font-medium text-[var(--acc)] underline underline-offset-4';

export default function BnPricingPage() {
  const art = topicObjectSrc('price');
  return (
    <div lang="bn" className="mx-auto w-full max-w-3xl px-4 pt-10 pb-24 text-[var(--ink)] sm:px-6 md:pt-14">
      <p className="m-0 font-mono text-xs text-[var(--muted)]">
        <Link href="/bn" className="hover:text-[var(--acc)]">বাংলা</Link> / দাম
      </p>
      {art ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={art} alt="" aria-hidden="true" width={72} height={72} className="ccg-card-object ccg-card-object--topic mt-6" />
      ) : null}
      <h1 className="mt-4 text-display-article font-semibold leading-[1.1] tracking-[-0.035em]">Claude-এর দাম কত?</h1>
      <p className="mt-5 text-lead leading-relaxed">
        Claude ফ্রিতে ব্যবহার করা যায়: claude.ai-তে account খুললেই Free plan। বেশি ব্যবহার করলে Pro নিন, মাসে $20। Max ($100) আর Ultra ($200) তাদের জন্য, যারা সারাদিন Claude দিয়ে কাজ করেন। দাম ডলারে, card দিয়ে pay করতে হয়।
      </p>
      <p className="mt-3 text-sm text-[var(--muted)]">
        <time dateTime={CHECKED}>১৭ ডিসেম্বর ২০২৬</time> তারিখে{' '}
        <a href="https://claude.com/pricing" lang="en" className="underline hover:text-[var(--ink)]">
          claude.com/pricing
        </a>{' '}
        পেজের সঙ্গে মিলিয়ে দেখা। দাম বদলাতে পারে, কেনার আগে ওই পেজটা দেখে নিন।
      </p>

      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em]">চারটা plan</h2>
      <ul className="mt-5 flex list-none flex-col gap-3 p-0 sm:hidden">
        {PLANS.map((p) => (
          <li key={p.name} className="glass rounded-xl p-4">
            <p className="m-0 flex items-baseline justify-between gap-3">
              <span className="text-lead font-semibold">{p.name}</span>
              <span className="text-sm font-medium">{p.price}</span>
            </p>
            <p className="mt-1 mb-0 text-sm text-[var(--ink)]">{p.who}</p>
            <p className="mt-2 mb-0 text-sm leading-relaxed text-[var(--muted)]">{p.what}</p>
          </li>
        ))}
      </ul>
      <div className="mt-5 hidden overflow-x-auto rounded-xl border border-[var(--line)] sm:block">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-[var(--line)] bg-[var(--code)] text-left">
              <th className="px-4 py-3 font-medium">Plan</th>
              <th className="px-4 py-3 font-medium">দাম</th>
              <th className="px-4 py-3 font-medium">কার জন্য</th>
              <th className="px-4 py-3 font-medium">কী পাবেন</th>
            </tr>
          </thead>
          <tbody className="text-[var(--muted)]">
            {PLANS.map((p) => (
              <tr key={p.name} className="border-b border-[var(--line)] align-top last:border-0">
                <td className="px-4 py-3 font-medium text-[var(--ink)]">{p.name}</td>
                <td className="px-4 py-3">{p.price}</td>
                <td className="px-4 py-3">{p.who}</td>
                <td className="px-4 py-3">{p.what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-[var(--muted)]">
        সব plan-এ limit আছে, প্রতি ৫ ঘণ্টা আর প্রতি সপ্তাহে হিসাব হয় (Ultra-তে verified account-এ ৫ ঘণ্টার limit নেই)। দৈনিক কোনো limit নেই। কতটা ব্যবহার করতে পারবেন তা নির্ভর করে chat কত লম্বা, file কত বড়, আর কোন model ব্যবহার করছেন তার ওপর।
      </p>

      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em]">বাংলাদেশ থেকে কীভাবে pay করবেন</h2>
      <ul className="mt-4 flex list-disc flex-col gap-2.5 pl-5 leading-relaxed">
        <li>
          বাংলাদেশ Anthropic-এর{' '}
          <a href="https://www.anthropic.com/supported-countries" lang="en" className={linkClass}>
            supported country
          </a>{' '}
          তালিকায় আছে।
        </li>
        <li>
          claude.ai-তে sign in করে Settings &gt; Billing থেকে plan নিন। Anthropic credit card আর debit card নেয়। PayPal-এর মতো third-party payment নেয় না।
        </li>
        <li>
          Card-এর billing address যেন card-এর দেশের সঙ্গে মেলে, আর bank-এর কাছে যে address আছে সেটাই হয়। ছোট বানান ভুলেও card decline হতে পারে।
        </li>
        <li>
          Payment-এর সময় bank থেকে OTP (3D Secure) আসতে পারে, সেটা শেষ করুন।
        </li>
        <li>
          Card decline হলে Anthropic-এর পরামর্শ: আরেকটা card দিয়ে চেষ্টা করুন, পরে আবার চেষ্টা করুন, আর কারণ জানতে নিজের bank-এ ফোন করুন। Anthropic decline-এর বিস্তারিত কারণ পায় না।{' '}
          <a href="https://support.claude.com/en/articles/9402418-why-was-my-card-declined" lang="en" className={linkClass}>
            Why was my card declined?
          </a>
        </li>
        <li>
          iPhone বা Android app থেকে subscribe করলে payment হয় App Store বা Google Play-এর মাধ্যমে, তখন সেখান থেকেই manage করবেন।
        </li>
        <li>
          টাকায় ঠিক কত কাটবে তা আপনার bank-এর exchange rate আর charge-এর ওপর নির্ভর করে, তাই এখানে টাকার হিসাব দিচ্ছি না। আপনার bank বলতে পারবে।
        </li>
      </ul>
      <p className="mt-4 text-sm text-[var(--muted)]">
        Source:{' '}
        <a href="https://support.claude.com/en/articles/8325618-paid-plan-billing-faqs" lang="en" className="underline hover:text-[var(--ink)]">
          Paid plan billing FAQs
        </a>
        ,{' '}
        <a href="https://support.claude.com/en/articles/9402418-why-was-my-card-declined" lang="en" className="underline hover:text-[var(--ink)]">
          Why was my card declined?
        </a>
        , ১৭ ডিসেম্বর ২০২৬ তারিখে পড়া।
      </p>

      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em]">Shared account আর reseller থেকে সাবধান</h2>
      <div className="glass mt-4 rounded-xl p-5 leading-relaxed">
        <p className="m-0">
          Facebook group বা অচেনা দোকান থেকে কম দামে &ldquo;shared Claude Pro&rdquo; বা অন্যের account কিনবেন না।
        </p>
        <ul className="mt-3 flex list-disc flex-col gap-2 pl-5">
          <li>
            Anthropic-এর{' '}
            <a href="https://www.anthropic.com/legal/consumer-terms" lang="en" className={linkClass}>
              Consumer Terms
            </a>{' '}
            বলে, account-এর login কারও সঙ্গে share করা যাবে না, আর account অন্য কাউকে ব্যবহার করতে দেওয়া যাবে না। Service resell করাও নিষেধ।
          </li>
          <li>একই account-এ যারা আছে, তারা আপনার chat, file আর memory দেখতে পারে।</li>
          <li>Account বন্ধ হয়ে গেলে reseller-কে দেওয়া টাকা ফেরত পাবেন, এমন কোনো নিশ্চয়তা নেই।</li>
        </ul>
        <p className="mt-3 mb-0">
          নিজের নামে, নিজের card দিয়ে plan নিন। Pro না পারলে Free plan দিয়েই শুরু করুন।
        </p>
      </div>

      <h2 className="mt-12 text-2xl font-semibold tracking-[-0.03em]">এরপর</h2>
      <ul className="mt-4 flex list-disc flex-col gap-2 pl-5">
        <li>
          <Link href="/bn" className={linkClass}>ক্লড (Claude) কী, আর কোন কাজে লাগে</Link>
        </li>
        <li>
          <Link href="/tutorials/what-is-safe-to-paste" hrefLang="en" className={linkClass}>
            Claude-এ কী paste করা নিরাপদ (English)
          </Link>
        </li>
      </ul>
    </div>
  );
}
