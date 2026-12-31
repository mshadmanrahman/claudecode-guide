/**
 * Turns the site's three kinds of source into plain Markdown, for /llms-full.txt and the
 * Markdown copy of each page (src/app/md): MDX docs, guide records and blog HTML.
 */
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";
import type { CliStep } from "@/components/claude-code-mock";

const SITE = "https://claudecodeguide.dev";

/** A code fence longer than any run of backticks inside it. */
function fence(text: string, language = ""): string {
  const longest = Math.max(2, ...[...text.matchAll(/`+/g)].map((m) => m[0].length));
  const ticks = "`".repeat(longest + 1);
  return `${ticks}${language}\n${text.trim()}\n${ticks}`;
}

const quote = (text: string) => text.split("\n").map((l) => (l ? `> ${l}` : ">")).join("\n");
const join = (parts: (string | false | undefined | null)[]) => parts.filter(Boolean).join("\n\n");

function session(steps: CliStep[]): string {
  const lines = steps.flatMap((s) => {
    switch (s.kind) {
      case "prompt":
        return [`> ${s.text}`];
      case "say":
        return [s.text];
      case "tool":
        return [`${s.name}(${s.arg})`, `  ${s.result}`, ...(s.lines ?? []).map((l) => `  ${l}`)];
      case "output":
        return [`  ${s.text}`];
      default:
        return [];
    }
  });
  return `Example session:\n\n${fence(lines.join("\n"), "text")}`;
}

function chat(steps: Array<{ role: "user" | "claude"; text: string }>): string {
  return `Example chat:\n\n${steps.map((s) => quote(`**${s.role === "user" ? "You" : "Claude"}:** ${s.text}`)).join("\n\n")}`;
}

/* ------------------------------------------------------------------ */
/*  MDX                                                                */
/* ------------------------------------------------------------------ */

// eslint-disable-next-line @typescript-eslint/no-explicit-any: mdast and estree nodes, walked by type
type Node = any;

const UNREADABLE = Symbol("not a literal");

/** Value of a literal JSX attribute expression. JSX and function calls give UNREADABLE. */
function literal(node: Node): unknown {
  switch (node?.type) {
    case "Literal":
      return node.value;
    case "TemplateLiteral":
      return node.expressions.length ? UNREADABLE : node.quasis[0].value.cooked;
    case "ArrayExpression":
      return node.elements.map(literal);
    case "ObjectExpression":
      return Object.fromEntries(
        node.properties
          .filter((p: Node) => p.type === "Property")
          .map((p: Node) => [p.key.name ?? p.key.value, literal(p.value)])
          .filter(([, v]: [string, unknown]) => v !== UNREADABLE),
      );
    default:
      return UNREADABLE;
  }
}

function props(node: Node): Record<string, Node> {
  const out: Record<string, Node> = {};
  for (const a of node.attributes ?? []) {
    if (a.type !== "mdxJsxAttribute") continue;
    const value =
      a.value && typeof a.value === "object" ? literal(a.value.data?.estree?.body?.[0]?.expression) : (a.value ?? true);
    if (value !== UNREADABLE) out[a.name] = value;
  }
  return out;
}

const parser = remark().use(remarkGfm).use(remarkMdx);
const md = (text: string): Node[] => (remark().use(remarkGfm).parse(text) as Node).children;

/** Markdown for one component. Anything not listed keeps its children, or goes if it has none (pictures). */
function component(node: Node): Node[] {
  const p = props(node);
  const children = expand(node.children ?? []);
  const text = (...parts: (string | false | undefined)[]) => [...md(join(parts)), ...children];
  switch (node.name) {
    case "PromptCard":
      return p.prompt ? text(`${p.kicker ?? "Prompt to copy"}:`, fence(p.prompt)) : children;
    case "ClaudeCodeMock":
    case "TerminalMock":
      return Array.isArray(p.steps) ? text(session(p.steps)) : children;
    case "Callout":
    case "FromClaude": {
      const label = node.name === "FromClaude" ? (p.label ?? "From Claude") : (p.title ?? "Note");
      return [{ type: "blockquote", children: [...md(`**${label}**`), ...children] }];
    }
    case "VocabBridge":
      return text(`**${p.term}**: ${p.explanation}`);
    case "MentalShift":
    case "CaveatCard":
      return text(`**${p.headline}**`);
    case "JobBlock":
      return text(`**${p.question}** ${p.pickLabel ? `Pick: ${p.pickLabel}.` : ""}`);
    case "UseCaseMeta":
      return text(join([p.time && `Time: ${p.time}`, Array.isArray(p.tools) && `Tools: ${p.tools.join(", ")}`]));
    case "UseCaseWalkthrough":
      return Array.isArray(p.steps)
        ? text(p.steps.map((s: Node, i: number) => `${i + 1}. ${s.headline}${s.caption ? ` ${s.caption}` : ""}`).join("\n"))
        : children;
    case "SkillExample":
      return text(`Before: ${p.before}`, `After: ${p.after}`, p.prompt && fence(p.prompt), Array.isArray(p.output) && fence(p.output.join("\n")));
    case "YouTubeEmbed":
      return text(`[Watch the video on YouTube](https://www.youtube.com/watch?v=${p.id})`);
    case "GitHubCta":
    case "AuthorBio":
      return [];
    default:
      return children;
  }
}

function expand(nodes: Node[]): Node[] {
  return nodes.flatMap((node) => {
    if (node.type === "mdxjsEsm" || node.type === "mdxFlowExpression" || node.type === "mdxTextExpression") return [];
    if (node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement") return component(node);
    if ((node.type === "link" || node.type === "image") && node.url?.startsWith("/")) node.url = SITE + node.url;
    if (node.children) node.children = expand(node.children);
    return [node];
  });
}

export function mdxToMarkdown(source: string): string {
  const tree: Node = parser.parse(source.replace(/^---\n[\s\S]*?\n---\n/, ""));
  tree.children = expand(tree.children);
  return remark().use(remarkGfm).data("settings", { bullet: "-", rule: "-" }).stringify(tree).trim();
}

/* ------------------------------------------------------------------ */
/*  Guide and tutorial records                                         */
/* ------------------------------------------------------------------ */

/** The fields every guide type and the tutorials share. */
export interface GuideRecord {
  title: string;
  slug: string;
  duration: string;
  description: string;
  intro: string;
  situation?: { scene: string; outcome: string };
  outcomes?: string[];
  promptContrast?: { bad: string; good: string; why?: string };
  steps: Array<{
    title: string;
    description: string;
    list?: string[];
    code?: { snippet: string; language?: string };
    demo?: { steps: Array<{ type: string; text: string }> };
    appDemo?: { steps: Array<{ role: "user" | "claude"; text: string }> };
    cliDemo?: { steps: CliStep[] };
    session?: { steps: CliStep[] };
  }>;
}

export function guideToMarkdown(guide: GuideRecord): string {
  return join([
    guide.intro,
    guide.situation && `${guide.situation.scene}\n\n${guide.situation.outcome}`,
    !!guide.outcomes?.length && `What you get:\n\n${guide.outcomes.map((o) => `- ${o}`).join("\n")}`,
    guide.promptContrast &&
      join([
        "## A vague prompt and a clear one",
        "Vague:",
        fence(guide.promptContrast.bad),
        "Clear:",
        fence(guide.promptContrast.good),
        guide.promptContrast.why,
      ]),
    ...guide.steps.map((step, i) => {
      const cli = step.cliDemo?.steps ?? step.session?.steps;
      return join([
        `## ${i + 1}. ${step.title}`,
        step.description,
        step.list?.map((l) => `- ${l}`).join("\n"),
        step.code && fence(step.code.snippet, step.code.language),
        cli
          ? session(cli)
          : step.appDemo
            ? chat(step.appDemo.steps)
            : step.demo && fence(step.demo.steps.map((s) => (s.type === "cmd" ? `$ ${s.text}` : s.text)).join("\n"), "text"),
      ]);
    }),
  ]);
}

/* ------------------------------------------------------------------ */
/*  Blog HTML                                                          */
/* ------------------------------------------------------------------ */

const unescape = (s: string) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&rsquo;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");

/** Posts are written by hand in a small set of tags (p, h2, h3, lists, tables, pre, quotes, links). */
export function htmlToMarkdown(html: string): string {
  const inline = (s: string) =>
    s
      .replace(/<img[^>]*>/g, "")
      .replace(/<br\s*\/?>/g, "\n")
      .replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, "**$2**")
      .replace(/<(em|i)>([\s\S]*?)<\/\1>/g, "*$2*")
      .replace(/<code[^>]*>([\s\S]*?)<\/code>/g, "`$1`")
      .replace(/<a [^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, href, text) => `[${text}](${href.startsWith("/") ? SITE + href : href})`)
      .replace(/<\/?[a-z][^>]*>/g, "");
  const kept: string[] = [];
  const keep = (block: string) => `\n\n\u0000${kept.push(block) - 1}\u0000\n\n`;
  const out = html
    .replace(/<pre[^>]*>([\s\S]*?)<\/pre>/g, (_, code) => keep(fence(unescape(code.replace(/<[^>]*>/g, "")))))
    .replace(/<table[^>]*>([\s\S]*?)<\/table>/g, (_, table) => {
      const rows = [...table.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map((r) =>
        [...r[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => unescape(inline(c[1])).replace(/\|/g, "\\|").trim()),
      );
      const row = (cells: string[]) => `| ${cells.join(" | ")} |`;
      return keep([row(rows[0]), row(rows[0].map(() => "---")), ...rows.slice(1).map(row)].join("\n"));
    })
    .replace(/<(ul|ol)[^>]*>([\s\S]*?)<\/\1>/g, (_, tag, list) =>
      keep(
        [...list.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)]
          .map((m, i) => `${tag === "ol" ? `${i + 1}.` : "-"} ${unescape(inline(m[1])).trim()}`)
          .join("\n"),
      ),
    )
    .replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/g, (_, q) => keep(quote(unescape(inline(q)).trim())))
    .replace(/<h([23])[^>]*>([\s\S]*?)<\/h\1>/g, (_, level, text) => `\n\n${"#".repeat(Number(level))} ${text}\n\n`)
    .replace(/<\/p>/g, "\n\n");
  return unescape(inline(out))
    .replace(/\u0000(\d+)\u0000/g, (_, i) => kept[Number(i)])
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
