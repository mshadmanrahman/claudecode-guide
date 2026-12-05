import type { Metadata } from 'next';
import { AuthorBio } from '@/components/author-bio';

import { KineticText } from '@/components/kinetic-text';
import { ogImage } from '@/lib/og/image';
import { SAME_AS, SOCIAL } from "@/lib/site";
export const metadata: Metadata = {
  title: { absolute: 'About Shadman Rahman' },
  description:
    'Shadman Rahman writes the Claude Code Guide. Principal PM at Keystone Education Group in Stockholm, designer by training, daily Claude Code user.',
  alternates: { canonical: 'https://claudecodeguide.dev/about' },
  openGraph: { images: [ogImage('about', 'About Shadman Rahman')] },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Shadman Rahman',
  jobTitle: 'Principal Product Manager',
  url: 'https://claudecodeguide.dev/about',
  sameAs: SAME_AS,
};

interface Tool {
  name: string;
  href: string;
  hrefDirect?: string;
  use: string;
}

const TOOLS: Tool[] = [
  {
    name: 'Wispr Flow',
    href: 'https://ref.wisprflow.ai/shadman-rahman',
    use: 'he speaks most of his prompts instead of typing them. Talking is faster for long context, so Claude gets more to work with.',
  },
  {
    name: 'ElevenLabs',
    href: 'https://try.elevenlabs.io/5e4998p94k6q',
    use: 'AI voice generation and text to speech, useful for voiceovers and narration in projects you build with Claude Code. He uses it for his own video voiceovers in English and Bengali.',
  },
  {
    name: 'Granola',
    href: 'https://www.granola.ai?via=shadman-rahman',
    use: 'meeting notes that Claude Code can read through MCP and turn into tickets and follow-ups.',
  },
  {
    name: 'Pinecone',
    href: 'https://try.pinecone.io/yqs5xk836ri4',
    hrefDirect: 'https://www.pinecone.io',
    use: 'a managed vector database with an official Claude Code plugin, so you can give Claude semantic search over a folder of docs. Plain files and grep are enough until meaning-based search starts to matter. I tested it on a real project for both free-text and vector search, and it was much better than Elasticsearch on the vector side.',
  },
];

export default function AboutPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <section className="px-6 pt-16 pb-8 sm:pt-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-display-article leading-[1.1] font-semibold tracking-[-0.035em] text-fd-foreground">
            <KineticText>About Shadman Rahman</KineticText>
          </h1>
          <p className="hm-rise mt-5 text-lead text-fd-muted-foreground leading-relaxed">
            Principal Product Manager at Keystone Education Group, based in Stockholm. Designer by
            training, product manager for more than a decade, and he builds at night.
          </p>
        </div>
      </section>

      <section className="px-6 py-6">
        <div className="glass mx-auto max-w-3xl space-y-4 rounded-xl p-6 text-fd-muted-foreground leading-relaxed sm:p-8">
          <p>
            Before product, there was music. In 2008 he founded the band Old School with his
            original bandmates and played tabla, one of the first tabla players in the Bangladesh
            band scene.
          </p>
          <p>
            In 2013 he was a UX designer at Cellbazaar, and the request he heard most went
            something like this: &ldquo;Oh, you&apos;re the UX designer, can you make my website
            look pretty?&rdquo; People pictured the job as decoration. He wanted a say in what got
            built and why. When Cellbazaar became Ekhanei, he moved from UX design into product
            management, and he has stayed in product since.
          </p>
          <p>
            He also mentors on ADPList, where he is a Top 50 Global Mentor and has coached more
            than 250 product managers on discovery, stakeholder management and career moves. If
            you&apos;re trying to make the same jump from design into product,{' '}
            <a
              href="https://adplist.org/mentors/shadman-rahman"
              className="underline underline-offset-4 hover:text-fd-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
              target="_blank"
              rel="noopener noreferrer"
            >
              book a session with him on ADPList
            </a>
            .
          </p>
          <p>
            He runs Claude Code every day across a large personal workspace: memory systems, agent
            crons, and dozens of small tools built to keep it all working. This site writes down
            what actually holds up once the novelty wears off, not what looks good in a demo.
          </p>
          <p>
            The Claude Code Guide is open source. Every page on this site, including this one, is
            on{' '}
            <a
              href={SOCIAL.repo}
              className="underline underline-offset-4 hover:text-fd-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            .
          </p>
          <p className="text-fd-foreground">
            The fastest way to reach him is{' '}
            <a
              href={SOCIAL.linkedin}
              className="underline underline-offset-4 hover:text-fd-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>{' '}
            or{' '}
            <a
              href={SOCIAL.x}
              className="underline underline-offset-4 hover:text-fd-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
              target="_blank"
              rel="noopener noreferrer"
            >
              X
            </a>
            . He also writes{' '}
            <a
              href={SOCIAL.substack}
              className="underline underline-offset-4 hover:text-fd-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
              target="_blank"
              rel="noopener noreferrer"
            >
              Product Field Notes
            </a>{' '}
            on Substack and posts code on{' '}
            <a
              href={SOCIAL.github}
              className="underline underline-offset-4 hover:text-fd-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            .
          </p>
          <p>
            He explains Claude and AI tools on video too. His{' '}
            <a
              href={SOCIAL.youtube}
              className="underline underline-offset-4 hover:text-fd-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube channel
            </a>{' '}
            has the full episodes, including the{' '}
            <a
              href={SOCIAL.youtubePlaylist}
              className="underline underline-offset-4 hover:text-fd-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
              target="_blank"
              rel="noopener noreferrer"
            >
              When AI Gets It Wrong
            </a>{' '}
            series. The <a href="/videos" className="underline underline-offset-4 hover:text-fd-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]">videos page</a> on this site lists them all.
          </p>
        </div>
      </section>

      <section className="px-6 py-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-fd-foreground">
            Tools he uses next to Claude Code
          </h2>
          <ul className="mt-4 space-y-3 text-fd-muted-foreground leading-relaxed">
            {TOOLS.map((tool) => (
              <li key={tool.name}>
                <a
                  href={tool.href}
                  className="font-medium text-fd-foreground underline underline-offset-4 hover:text-fd-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
                  target="_blank"
                  rel="sponsored noopener"
                >
                  {tool.name}
                </a>
                {tool.hrefDirect && (
                  <>
                    {' '}
                    <span className="text-sm">
                      (
                      <a
                        href={tool.hrefDirect}
                        className="underline underline-offset-4 hover:text-fd-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
                        target="_blank"
                        rel="noopener"
                      >
                        or direct
                      </a>
                      )
                    </span>
                  </>
                )}
                : {tool.use}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-fd-muted-foreground">
            Affiliate links: he may earn a commission if you sign up, at no extra cost to you.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-6 pt-14 [&>aside]:mb-4">
        <AuthorBio />
      </div>
    </main>
  );
}
