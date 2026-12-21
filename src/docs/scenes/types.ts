import type { ReactElement, ReactNode } from "react";

/**
 * Layout files are rendered in the playground AND shown as copyable code (imported with `?raw`).
 * `sceneCode` swaps these props for real values, so use them only as `{title}`, `{text}`, `{cta}`,
 * `{children}`, `data-otc-solid={solid}`, `onClick={onAction}` and, inside styles, `color: ink`,
 * `background: veil` or `${veil}` at the end of a template string. Keep files free of hooks and helpers.
 */
export interface SceneProps extends Partial<Copy>, Tone {
  /** "" marks the element as a surface for DOM-aware effects, undefined leaves it unmarked. */
  solid?: string;
  onAction?: () => void;
  children: ReactNode;
}

export interface Copy {
  title: string;
  text: string;
  cta: string;
}

/** Colors for text that sits straight on the effect. */
export interface Tone {
  ink: string;
  paper: string;
  /** Half-transparent patch behind the text. Keeps 4.5:1 contrast whatever moves behind it. */
  veil: string;
}

export interface Scene {
  id: string;
  label: string;
  /** Path data for the 24x24 stroke icon on the switcher. */
  icon: string;
  /** Called as a plain function, not mounted as a component: see PlaygroundShell. */
  render: (props: SceneProps) => ReactElement;
  source: string;
  copy?: Copy;
  tone: Tone;
}
