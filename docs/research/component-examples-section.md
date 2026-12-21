# Should every component page get an "Examples" section?

Researched 2026-12-21. Primary sources only. **[Inference]** marks my own reading. **[Unverified]** marks what I could not confirm.

## Short answer

Yes to showing context, no to a stack of live examples on all 68 pages.

1. Add a context switcher to the existing preview: Effect only / Hero / Card / one component-specific scene. One canvas, swappable mock UI, matching copyable code.
2. Add two or three hand-written "Good for" lines per component.
3. Put full compositions (login, 404, loading) in one shared gallery, linked from component pages.

React Bits, the closest peer, already does the first. Fix the 26 components that never pause offscreen before putting several live canvases on any page.

## How comparable libraries do it

| Library | Context on the component page? | How many | Live? | Context code copyable? | Separate gallery |
| --- | --- | --- | --- | --- | --- |
| [React Bits](https://github.com/DavidHDev/react-bits/blob/main/src/components/common/Preview/demoModes.js) | Yes, for backgrounds: Background only, Landing page, Mobile, Card. 68 of 69 background demos use it (counted in source) | 4 modes, 1 canvas | Live | No. The [usage snippet](https://github.com/DavidHDev/react-bits/blob/main/src/constants/code/Backgrounds/auroraCode.js) is the bare effect | Block previews exist [in the repo](https://github.com/DavidHDev/react-bits/tree/main/public/assets/pro/blocks), including 404 and auth |
| [Magic UI](https://github.com/magicuidesign/magicui/tree/main/apps/www/content/docs/components) | Sometimes. 38 of 79 pages have an "Examples" heading, mostly prop variations. Exceptions: [noise-texture](https://github.com/magicuidesign/magicui/blob/main/apps/www/content/docs/components/noise-texture.mdx) (newsletter, button, input) | Median 2 previews, max 14 | Live | Yes, [code tab](https://github.com/magicuidesign/magicui/blob/main/apps/www/components/component-preview.tsx) on previews | [Templates](https://github.com/magicuidesign/magicui/tree/main/apps/www/content/docs/templates), showcase |
| [Aceternity UI](https://ui.aceternity.com/components/aurora-background) | Lightly: headline and button over the effect | 1 on the two pages checked | Live | Yes, Code tab | [Blocks](https://ui.aceternity.com/blocks): heroes, CTAs, empty states; listed as all-access |
| [Paper Shaders](https://shaders.paper.design/mesh-gradient) | No: presets, code, props | 1 | Live | Effect only | None found |
| [Vanta.js](https://www.vantajs.com/) | One page for all effects, behind the site's own hero | 1 | Live | Effect only | Effect picker |
| [tsParticles](https://particles.js.org/demos/recipes/ambient) | No. One line on fit: "Great for soft, continuous backgrounds" | 1 recipe | Manual start/stop | Yes | [Demos](https://particles.js.org/demos/) by preset |
| [shadcn/ui](https://github.com/shadcn-ui/ui/blob/main/apps/v4/content/docs/components/radix/card.mdx) | Card page: composition and variants | Several | Live | Yes | [Blocks](https://ui.shadcn.com/blocks): dashboard, sidebar, login, signup |
| [Motion](https://motion.dev/examples) | Not checked | n/a | n/a | "Copy them into your site" | 559 examples, filterable; 26 Loading, 2 Heros |
| [Unicorn Studio](https://www.unicorn.studio/docs/webgl-backgrounds/) | Use-case guide, not per effect | 1 guide | Live | Yes, full hero HTML/CSS | Remixable templates |

**Pattern:** component pages show the effect with light context; whole pages live elsewhere. I found no peer with several realistic use-case scenes on *every* component page. That is a possible differentiator, or a sign of the upkeep cost **[Inference]**.

## What works

- **One canvas, many contexts.** React Bits had a single on/off "Demo Content" toggle in [July 2025](https://github.com/DavidHDev/react-bits/blob/f4061ebecb6dc2fcd2459889d8410e8476c9da09/src/components/common/Preview/BackgroundContent.jsx) and [April 2026](https://github.com/DavidHDev/react-bits/blob/3ca46cae7fe8a89dfd3fed5dc419e94e25fc7aac/src/components/common/Preview/BackgroundContent.jsx), and now has four modes. They kept investing in it **[Inference]**.
- **A separate place for full layouts.** shadcn launched Blocks because layouts were ["one of the most requested features since launch"](https://github.com/shadcn-ui/ui/blob/main/apps/v4/content/docs/changelog/2024-03-blocks.mdx).
- **Short examples in reference, goals elsewhere.** Diataxis says examples [help readers understand reference](https://diataxis.fr/reference/) without distracting from description, while how-to guides address [real-world goals](https://diataxis.fr/how-to-guides/). Hero and card previews fit the first; "build a login page" fits the second **[Inference]**.

## What fails

- **Prop variations labelled "Examples".** Your playground already covers these.
- **Context without code.** React Bits shows a landing page but its snippet omits it. Copyable context code is an easy way to do better **[Inference]**.
- **The same scene everywhere.** A login form over Confetti teaches nothing **[Inference]**.

## Risks

**Performance.** Vanta warns: ["Don't use more than one or two in a single page!"](https://www.vantajs.com/) MDN lists deciding whether to run animations by visibility as an [IntersectionObserver use](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API).

- **Repo finding:** the README says effects pause offscreen and respect `prefers-reduced-motion`. `src/hooks/useCanvasSetup.ts` does both, but 26 of 68 components do not use it and contain no equivalent check. They run their own animation loop; see `src/components/MatrixRain/useMatrixRain.ts`. Found by source search, not runtime profiling. Browsers mostly [pause such loops in background tabs](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame), but not when merely scrolled away.
- Affected: AntColony, BubbleUniverse, ButterflySwarm, Confetti, CrystalGrowth, DiffusionAggregation, DragonCursor, Eye, FireEffect, Fireworks, FlowField, GalaxySpiral, Kaleidoscope, Lightning, MagneticField, MatrixRain, Metaballs, NeuralWeb, ParticleField, PendulaWave, Rain, SandSimulation, SlimeMold, SpiderWeb, Spirograph, VoronoiCells.
- **WebGL limits do not apply today.** No component uses WebGL. For reference, Unicorn Studio reports [16 live contexts per page, 8 on Android](https://www.unicorn.studio/docs/performance/).

**Accessibility.**

- [WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) requires a way to pause, stop or hide motion that starts automatically, lasts over five seconds and sits beside other content. I saw no exemption for decoration. The playground has no pause button and components have no `paused` prop; React Bits' [Aurora](https://github.com/DavidHDev/react-bits/blob/main/src/demo/Backgrounds/AuroraDemo.jsx) has one.
- Text over an effect must keep contrast; low contrast against a background image is a [documented failure](https://www.w3.org/WAI/WCAG22/Techniques/failures/F83). With moving backgrounds, check the worst frame **[Inference]**. Examples get copied, so build in a scrim.

**Search.** Google's [scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies) policy targets many pages made mainly to manipulate rankings with little user value. Useful examples are not that, but 68 near-identical paragraphs add nothing **[Inference]**.

## Recommendation

1. **Pilot on 5 or 6 varied components**, such as KoiPond, Fireflies, MatrixRain, Confetti, SnowDrift and DragonCursor. Backgrounds, overlays, bursts and cursor effects need different scenes.
2. **Build the switcher once in `PlaygroundShell`.** `DemoSolid`, used on 13 pages, is already a small version of this. Keep "Effect only" as the default and make the code block follow the chosen scene.
3. **Choose scenes by effect type:** backgrounds get hero and card; Confetti gets a success state; overlays get a headline that catches particles.
4. **Store "Good for" as data**, next to `src/docs/moods.json`. `scripts/gen-ai-docs.mjs` could then add it to `llms.txt` and the Markdown pages, so AI assistants see it too.
5. **Add a pause button and move the 26 components to `useCanvasSetup`.** Worth doing regardless of this feature.
6. **Then build a gallery** of about 8 to 12 full scenes, using still images that go live on click.

Roll out to all 68 only if the pilot scenes feel distinct.

## Open gaps

- No source gave usage data showing that context examples increase adoption.
- React Bits Pro and Aceternity paid blocks were not opened **[Unverified]**.
- Interactive pages were read from source or server HTML, not clicked through.
- Motion's per-feature docs and Storybook guidance on use-case examples were not assessed.
- The WebGL figure is vendor-reported. [Chromium source](https://github.com/chromium/chromium/blob/main/third_party/blink/renderer/modules/webgl/webgl_rendering_context_base.cc) confirms the oldest context is dropped past a limit, but I did not confirm the number.
- The cost of several canvases on this site was not measured.
