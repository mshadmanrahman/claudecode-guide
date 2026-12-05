/**
 * How a semantic search answers a question: the question is turned into
 * numbers, Pinecone finds the passages whose numbers sit closest, and Claude
 * answers from them. Colors come from the site's CSS variables so the figure
 * follows the light/dark toggle. Wide layout from md up, stacked below it.
 */

const ink = { fill: 'var(--ink)' };
const muted = { fill: 'var(--muted)' };
const line = { stroke: 'var(--muted)', strokeWidth: 1.25, fill: 'none' };

interface NodeProps {
  x: number;
  y: number;
  w: number;
  h: number;
  name: string;
  sub: string;
  kind: 'input' | 'step' | 'store' | 'focal';
}

const BOX: Record<NodeProps['kind'], React.CSSProperties> = {
  input: { fill: 'var(--surface2)', stroke: 'var(--muted)' },
  step: { fill: 'var(--surface)', stroke: 'var(--ink)' },
  store: { fill: 'var(--surface2)', stroke: 'var(--muted)', strokeDasharray: '4 3' },
  focal: { fill: 'var(--chip)', stroke: 'var(--acc)' },
};

function Node({ x, y, w, h, name, sub, kind }: NodeProps) {
  const cx = x + w / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} style={{ ...BOX[kind], strokeWidth: 1.25 }} />
      <text x={cx} y={y + h / 2 - 2} textAnchor="middle" fontSize={12} fontWeight={600} style={ink}>
        {name}
      </text>
      <text x={cx} y={y + h / 2 + 14} textAnchor="middle" fontSize={9} className="font-mono" style={muted}>
        {sub}
      </text>
    </g>
  );
}

/** A label on a connector, with a mask so the line never shows through it. */
function Label({ x, y, text, anchor = 'middle' }: { x: number; y: number; text: string; anchor?: 'middle' | 'start' }) {
  const w = text.length * 5.6 + 8;
  const left = anchor === 'middle' ? x - w / 2 : x - 4;
  return (
    <g>
      <rect x={left} y={y - 9} width={w} height={12} style={{ fill: 'var(--bg)' }} />
      <text x={x} y={y} textAnchor={anchor} fontSize={9} className="font-mono" style={muted}>
        {text}
      </text>
    </g>
  );
}

function Markers({ id }: { id: string }) {
  return (
    <defs>
      <marker id={`${id}-arrow`} markerWidth={8} markerHeight={6} refX={7} refY={3} orient="auto">
        <polygon points="0 0, 8 3, 0 6" style={{ fill: 'var(--muted)' }} />
      </marker>
    </defs>
  );
}

const TITLE = 'How a semantic search answers a question';
const DESC =
  'Your question is turned into 1024 numbers. Pinecone compares them with the numbers stored for every passage of your docs, which were indexed once, and returns the three closest passages. Claude reads those passages and answers with the file paths they came from.';

export function SemanticSearchFlow() {
  return (
    <figure className="m-0 mb-5 rounded-lg border border-[var(--line)] bg-[var(--bg)] p-3">
      {/* Wide: one row, docs feeding Pinecone from above. */}
      <svg
        viewBox="0 0 776 248"
        role="img"
        aria-labelledby="ssf-wide-title ssf-wide-desc"
        className="hidden h-auto w-full md:block"
      >
        <title id="ssf-wide-title">{TITLE}</title>
        <desc id="ssf-wide-desc">{DESC}</desc>
        <Markers id="ssf-wide" />
        {/* Arrows first, so boxes paint over their ends. */}
        <path d="M136 196 H222" style={line} markerEnd="url(#ssf-wide-arrow)" />
        <path d="M344 196 H430" style={line} markerEnd="url(#ssf-wide-arrow)" />
        <path d="M552 196 H638" style={line} markerEnd="url(#ssf-wide-arrow)" />
        <path d="M492 80 V162" style={line} markerEnd="url(#ssf-wide-arrow)" />
        <Label x={180} y={184} text="your words" />
        <Label x={388} y={184} text="1024 numbers" />
        <Label x={596} y={184} text="top 3 passages" />
        <Label x={502} y={124} text="same model, once" anchor="start" />
        <Node x={16} y={164} w={120} h={64} name="Your question" sub="plain words" kind="input" />
        <Node x={224} y={164} w={120} h={64} name="Into numbers" sub="embedding model" kind="step" />
        <Node x={432} y={164} w={120} h={64} name="Pinecone index" sub="nearest match" kind="focal" />
        <Node x={640} y={164} w={120} h={64} name="Claude answers" sub="with file paths" kind="step" />
        <Node x={432} y={16} w={120} h={64} name="Your docs" sub="split into passages" kind="store" />
      </svg>

      {/* Narrow: stacked, docs beside Pinecone. */}
      <svg
        viewBox="0 0 360 424"
        role="img"
        aria-labelledby="ssf-tall-title ssf-tall-desc"
        className="h-auto w-full md:hidden"
      >
        <title id="ssf-tall-title">{TITLE}</title>
        <desc id="ssf-tall-desc">{DESC}</desc>
        <Markers id="ssf-tall" />
        <path d="M112 72 V126" style={line} markerEnd="url(#ssf-tall-arrow)" />
        <path d="M112 184 V238" style={line} markerEnd="url(#ssf-tall-arrow)" />
        <path d="M112 296 V350" style={line} markerEnd="url(#ssf-tall-arrow)" />
        <path d="M232 268 H202" style={line} markerEnd="url(#ssf-tall-arrow)" />
        <Label x={124} y={104} text="your words" anchor="start" />
        <Label x={124} y={216} text="1024 numbers" anchor="start" />
        <Label x={124} y={328} text="top 3 passages" anchor="start" />
        <Node x={24} y={16} w={176} h={56} name="Your question" sub="plain words" kind="input" />
        <Node x={24} y={128} w={176} h={56} name="Into numbers" sub="embedding model" kind="step" />
        <Node x={24} y={240} w={176} h={56} name="Pinecone index" sub="nearest match" kind="focal" />
        <Node x={24} y={352} w={176} h={56} name="Claude answers" sub="with file paths" kind="step" />
        <Node x={232} y={240} w={112} h={56} name="Your docs" sub="indexed once" kind="store" />
      </svg>
    </figure>
  );
}
