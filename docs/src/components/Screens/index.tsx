// Draws an area's screens from product/<area>.screens.yaml: the area map, then a section per
// screen with its own diagram. Used on each product area page as <Screens area="getting-in" />.
import React from 'react';
import Mermaid from '@theme/Mermaid';
import { usePluginData } from '@docusaurus/useGlobalData';
import { anchor, areaMap, screenDiagram, type Screen } from './diagrams';
import styles from './styles.module.css';

type Data = { areas: Record<string, Screen[]>; elsewhere: string[] };

function Legend() {
  return (
    <p className={styles.legend}>
      Solid arrow: a new screen opens on top, with a back button. Dashed: a sheet slides up over the
      screen, or the app hands off to another app. Thick: the new screen replaces this one, with no
      way back. Grey boxes are screens in another area. Yellow pills stay on the screen. The area
      map is drawn full size, so scroll sideways to see all of it.
    </p>
  );
}

export default function Screens({ area }: { area: string }) {
  const { areas, elsewhere } = usePluginData('screens') as Data;
  const screens = areas[area];
  if (!screens) throw new Error(`No screen catalogue at product/${area}.screens.yaml`);
  const here = new Set(screens.map((s) => s.screen));
  // Array.concat, not spread: the site's Babel build turns spreading a Set into an empty array.
  const other = new Set(
    Object.entries(areas)
      .filter(([name]) => name !== area)
      .flatMap(([, list]) => list.map((s) => s.screen))
      .concat(elsewhere),
  );

  // One anchor per screen. Names that differ only by punctuation ("Sign out", "Sign out?") get a
  // numbered suffix instead of sharing one.
  const ids = new Map<string, string>();
  const used = new Set<string>();
  for (const s of screens) {
    let id = anchor(s.screen);
    for (let n = 2; used.has(id); n++) id = `${anchor(s.screen)}-${n}`;
    used.add(id);
    ids.set(s.screen, id);
  }

  return (
    <div>
      <Legend />
      <div className={styles.map}>
        <Mermaid value={areaMap(screens, other)} />
      </div>
      {screens.map((s) => (
        <section key={s.screen} className={styles.screen}>
          <h3 id={ids.get(s.screen)}>
            {s.screen} <span className={styles.kind}>{s.kind}</span>
          </h3>
          {s.scope && (
            <p>
              <strong>About:</strong> {s.scope}
            </p>
          )}
          {s.contains && (
            <>
              <p className={styles.head}>
                <strong>On it:</strong>
              </p>
              <ul>
                {s.contains.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </>
          )}
          {typeof s.empty === 'string' && (
            <p>
              <strong>When empty:</strong> {s.empty}
            </p>
          )}
          {Array.isArray(s.empty) && (
            <>
              <p className={styles.head}>
                <strong>When empty:</strong>
              </p>
              <ul>
                {s.empty.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </>
          )}
          {s.failed && (
            <p>
              <strong>When it cannot load:</strong> {s.failed}
            </p>
          )}
          <Mermaid value={screenDiagram(s, here, other)} />
          {s.open?.map((q) => (
            <p key={q} className={styles.open}>
              <strong>Open:</strong> {q} See <a href="#gaps">Gaps</a>.
            </p>
          ))}
        </section>
      ))}
    </div>
  );
}
