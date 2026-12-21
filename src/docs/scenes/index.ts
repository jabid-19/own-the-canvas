import { SCENES } from "./catalog";
import type { Copy, Scene } from "./types";

export { SCENES };
export type { Scene };
export type SceneSet = keyof typeof SCENES;

const FIRE = `  const [trigger, setTrigger] = useState(false);

  function fire() {
    setTrigger(false);
    setTimeout(() => setTrigger(true), 50);
  }

`;

/**
 * Turns a layout's own source file into a paste-ready snippet.
 * `effectCode` is the playground's current code; its `<Name ... />` element replaces `{children}`.
 */
export function sceneCode(scene: Scene, name: string, effectCode: string, { solid = false, action = false } = {}) {
  const el = effectCode.match(new RegExp(`^( *)<${name}\\n[\\s\\S]*?^\\1/>`, "m"));
  if (!el) throw new Error(`sceneCode: no <${name}> element in the playground code`);
  const effect = el[0].split("\n").map((l) => l.slice(el[1].length));

  // Function replacers throughout: a "$" in copy or props must not be read as a replacement pattern.
  const body = scene.source
    .replace(/^import .*\n+/gm, "")
    .replace(/^(export function \w+)\(.*\) \{\n/m, (_, head) => `${head}() {\n${action ? FIRE : ""}`)
    .replace(/^( *)\{children\}/m, (_, pad) => effect.map((l) => pad + l).join("\n"))
    .replace(/ data-otc-solid=\{solid\}/g, () => (solid ? " data-otc-solid" : ""))
    .replace(/^ *onClick=\{onAction\}\n/gm, (line) => (action ? line.replace("onAction", "fire") : ""))
    .replace(/\{(title|text|cta)\}/g, (_, key: keyof Copy) => scene.copy?.[key] ?? "")
    .replace(/`([^`]*)\$\{veil\}`/g, (_, before) => JSON.stringify(before + scene.tone.veil))
    .replace(/: (ink|paper|veil)\b/g, (_, key: keyof Scene["tone"]) => `: ${JSON.stringify(scene.tone[key])}`)
    .trimEnd();

  return [
    `import { ${name} } from 'own-the-canvas';`,
    ...(action ? [`import { useState } from 'react';`] : []),
    ``,
    body,
  ].join("\n");
}
