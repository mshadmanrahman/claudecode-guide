import { MarketerHero } from '@/components/for-marketers/hero';
import { MarketerGuideCards, type MarketerCardGuide } from '@/components/for-marketers/guide-cards';
import { MarketerGettingStarted } from '@/components/for-marketers/getting-started';
import { PersonaWorkflowStrip } from '@/components/persona-workflow-strip';
import { StaleNotice } from '@/components/stale-notice';
import { MARKETERS_HUB } from '@/lib/hubs/marketers';
import { BN_MARKETERS_HUB } from '@/lib/i18n/bn/hubs/marketers';
import { BN_MARKETER_GUIDES } from '@/lib/i18n/bn/marketer-guides';
import { sourceHash } from '@/lib/i18n/source-hash';
import { CollectionSchema } from '@/components/breadcrumb-schema';

const guides: Record<string, MarketerCardGuide> = Object.fromEntries(
  Object.entries(BN_MARKETER_GUIDES).flatMap(([slug, t]) =>
    t ? [[slug, { slug, title: t.content.title, description: t.content.description, duration: t.content.duration, difficulty: t.content.difficulty }]] : [],
  ),
);

export default function BnForMarketersPage() {
  const copy = BN_MARKETERS_HUB.content;
  const stale = BN_MARKETERS_HUB.sourceHash !== sourceHash(MARKETERS_HUB);
  return (
    <main lang="bn" className="overflow-x-clip">
      <CollectionSchema
        name="মার্কেটারদের জন্য Claude: Post, blog, email আর ad copy-র guide"
        description="মার্কেটারদের জন্য Claude-এর practical guide: social media post, blog post, email campaign আর ad copy আরও তাড়াতাড়ি লিখুন। Brand voice setup-ও আছে।"
        path="/bn/for-marketers"
        items={Object.values(guides).map((g) => ({ name: g.title, path: `/bn/for-marketers/${g.slug}` }))}
      />
      {stale && <StaleNotice englishHref="/for-marketers" />}
      <MarketerHero locale="bn" copy={copy} />
      <PersonaWorkflowStrip persona="marketers" locale="bn" copy={copy.strip} />
      <div id="guides">
        <MarketerGuideCards locale="bn" copy={copy.cards} guides={guides} />
      </div>
      <MarketerGettingStarted copy={copy.gettingStarted} />
    </main>
  );
}
