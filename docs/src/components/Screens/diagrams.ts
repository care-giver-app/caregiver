// Turns one area's screen catalogue into mermaid text: the area map, and one diagram per screen.
// The catalogue's fields are described on the product overview page.

export type Exit = {
  action: string;
  to: string;
  as: 'push' | 'sheet' | 'swap' | 'stays' | 'tab' | 'root' | 'out' | 'back' | '???';
  when?: string;
  admin?: boolean;
};

export type Screen = {
  screen: string;
  kind: string;
  scope?: string;
  contains?: string[];
  exits: Exit[];
  empty?: string | string[]; // a list when a screen can be empty in more than one way
  failed?: string;
  open?: string[];
};

// Where an exit lands, once its destination text is matched against every known screen.
type Target =
  | { type: 'here'; name: string; detail: string } // a screen in this area
  | { type: 'other'; name: string; detail: string } // a screen in another area
  | { type: 'outside'; text: string } // outside the app, or "the screen that raised it"
  | { type: 'open'; text: string }; // ??? — nobody has decided

// Destinations outside the app, or outside the catalogue. Checked first, so a screen name can never
// claim one. Keep in step with EXTERNAL in scripts/check-screens.py.
const EXTERNAL = [
  'the phone',
  'the Settings app',
  'the mail app',
  "the iPhone's color picker",
  'the terms',
  'the privacy policy',
  'the screen that raised it',
];

// A destination names a screen if it is that screen, or starts with it followed by "," or " ".
// The longest match wins, so "Sign in" never steals "Sign in?" or a longer name. Same rule as
// scripts/check-screens.py.
export function resolve(to: string, here: Set<string>, other: Set<string>): Target {
  if (to.startsWith('???')) return { type: 'open', text: to };
  if (EXTERNAL.some((e) => to.startsWith(e))) return { type: 'outside', text: to };
  const match = (names: Set<string>) =>
    Array.from(names)
      .filter((n) => to === n || to.startsWith(`${n},`) || to.startsWith(`${n} `))
      .sort((a, b) => b.length - a.length)[0];
  const h = match(here);
  const o = match(other);
  const best = [h, o].filter(Boolean).sort((a, b) => b!.length - a!.length)[0];
  if (!best) return { type: 'outside', text: to };
  const detail = to.slice(best.length).replace(/^,\s*/, '').trim();
  return best === h ? { type: 'here', name: best, detail } : { type: 'other', name: best, detail };
}

// Arrow by how the next screen appears: solid = pushed or switched to, dashed = sheet or left
// the app, thick = replaces the screen with no way back.
const ARROW: Record<string, string> = {
  push: '-->',
  tab: '-->',
  back: '-->',
  sheet: '-.->',
  out: '-.->',
  swap: '==>',
  root: '==>',
  '???': '-.->',
  stays: '-->',
};

const CLASSES = [
  'classDef here fill:#e6f2f2,stroke:#2f6f73,color:#1c1e21',
  'classDef focus fill:#2f6f73,stroke:#214d50,color:#ffffff',
  'classDef other fill:#eeeeee,stroke:#999999,color:#444444',
  'classDef outside fill:#ffffff,stroke:#999999,stroke-dasharray:3 3,color:#444444',
  'classDef stays fill:#fff8e1,stroke:#c9a227,color:#3d3d3d',
  'classDef open fill:#fdecea,stroke:#c0392b,color:#7b241c',
];

// Mermaid label text: quotes and brackets would end the label early.
function text(s: string): string {
  return s.replace(/"/g, '#quot;').replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
}

// On the area map, an arrow says what the caregiver does, or the condition when it is short enough
// to read at a glance. Each screen's own diagram always shows both.
const MAP_LABEL_MAX = 45;

function label(exit: Exit, withAction: boolean): string {
  const admin = exit.admin ? ' (admins)' : '';
  if (withAction)
    return text(exit.when ? `${exit.action}, when ${exit.when}` : exit.action) + admin;
  const short = exit.when && exit.when.length <= MAP_LABEL_MAX ? exit.when : exit.action;
  return text(short) + admin;
}

function ids(names: string[]): Map<string, string> {
  return new Map(names.map((n, i) => [n, `s${i}`]));
}

// The area map: every screen in the area, and every move between screens. Exits that stay on the
// screen are left off; each screen's own diagram shows them.
export function areaMap(screens: Screen[], elsewhere: Set<string>): string {
  const here = new Set(screens.map((s) => s.screen));
  const id = ids(Array.from(here));
  // Full size, not shrunk to the page: the page scrolls sideways instead, so labels stay readable.
  const lines = [
    '---',
    'config:',
    '  layout: elk',
    '  flowchart:',
    '    useMaxWidth: false',
    '---',
    'flowchart TB',
  ];
  for (const s of screens) lines.push(`  ${id.get(s.screen)}["${text(s.screen)}"]:::here`);
  const extra = new Map<string, string>();
  const nodeFor = (t: Target): string | undefined => {
    if (t.type === 'here') return id.get(t.name);
    const key = t.type === 'other' ? t.name : t.type === 'open' ? '???' : undefined;
    if (!key) return undefined; // outside the app: shown on the screen's own diagram only
    if (!extra.has(key)) {
      const n = `x${extra.size}`;
      extra.set(key, n);
      lines.push(`  ${n}["${text(key)}"]:::${t.type}`);
    }
    return extra.get(key);
  };
  const seen = new Map<string, string[]>(); // one arrow per pair and arrow style; labels joined
  for (const s of screens) {
    for (const e of s.exits) {
      if (e.as === 'stays') continue;
      const to = nodeFor(resolve(e.to, here, elsewhere));
      if (!to || to === id.get(s.screen)) continue;
      const key = `${id.get(s.screen)} ${ARROW[e.as] ?? '-->'} ${to}`;
      const l = label(e, false);
      seen.set(
        key,
        [...(seen.get(key) ?? []), l].filter((v, i, a) => a.indexOf(v) === i),
      );
    }
  }
  for (const [key, ls] of seen) {
    const [from, arrow, to] = key.split(' ');
    lines.push(`  ${from} ${arrow}|"${ls.join(' · ')}"| ${to}`);
  }
  lines.push(...CLASSES.map((c) => `  ${c}`));
  return lines.join('\n');
}

// One screen in the middle and every exit around it, including the ones that stay on the screen.
export function screenDiagram(screen: Screen, here: Set<string>, elsewhere: Set<string>): string {
  const lines = ['flowchart LR', `  me["${text(screen.screen)}"]:::focus`];
  screen.exits.forEach((e, i) => {
    const t = resolve(e.to, here, elsewhere);
    const n = `e${i}`;
    if (e.as === 'stays') {
      const said = t.type === 'here' && t.name === screen.screen ? t.detail : e.to;
      lines.push(`  ${n}(["${text(said || 'stays')}"]):::stays`);
    } else if (t.type === 'here' || t.type === 'other') {
      const body = t.detail ? `<b>${text(t.name)}</b><br/>${text(t.detail)}` : text(t.name);
      lines.push(`  ${n}["${body}"]:::${t.type}`);
    } else {
      lines.push(`  ${n}(["${text(t.text)}"]):::${t.type}`);
    }
    lines.push(`  me ${ARROW[e.as] ?? '-->'}|"${label(e, true)}"| ${n}`);
  });
  lines.push(...CLASSES.map((c) => `  ${c}`));
  return lines.join('\n');
}

// Prefixed, so a screen's anchor never collides with a prose heading of the same name.
export function anchor(name: string): string {
  return `screen-${name}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
