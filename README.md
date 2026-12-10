# NameStamper

Deterministic ink stamps & hard-enamel SVG badges for the web. Type any name or pick from postal seals, labyrinth hankos, carved mascot stamps, and beveled enamel pins. Recolor live, export SVG or PNG, or install from npm.

**Site:** [namestamper.vercel.app](https://namestamper.vercel.app) · **npm:** [`@namestamper/react`](https://www.npmjs.com/package/@namestamper/react) / [`@namestamper/core`](https://www.npmjs.com/package/@namestamper/core) · **Portfolio:** [abdulrehman-18.vercel.app](https://abdulrehman-18.vercel.app)

## Install

```bash
npm i @namestamper/react
```

```tsx
import { Stamp } from "@namestamper/react";

<Stamp seed="SMILE!" variety="ring-badge" mascot="smile" ink="indigo" size={96} />
<Stamp seed="WELL DONE" variety="enamel-pin" mascot="heart" finish="enamel" ink="red" size={96} />
```

Use `@namestamper/core` for zero-dependency SVG strings in **Vue**, **Svelte**, or **vanilla JS**:

```ts
import { renderMarkSvg } from "@namestamper/core";

const svg = renderMarkSvg({
  seed: "THANK YOU",
  variety: "postal",
  mascot: "cat",
  ink: "red",
  size: 96,
});
```

## Mark options

| Prop | Values | Notes |
| --- | --- | --- |
| `seed` | `string` | Same seed and options always produce identical SVG |
| `variety` | `auto`, `ring-badge`, `postal`, `mascot`, `hanko-maze`, `postage`, `enamel-pin`, `die-cut`, `carved` | Stamp/badge layout style |
| `mascot` | `auto`, `cat`, `coffee`, `heart`, `sun`, `book`, `smile`, `moon`, `spark` | Central illustrated mascot |
| `shape` | `auto`, `rect`, `round`, `hanko`, `hex`, `arch`, `shield`, `clover` | Outer silhouette |
| `finish` | `ink`, `enamel` | Flat worn stamp or beveled enamel pin |
| `ink` | `red`, `black`, `indigo`, `jade`, `gold`, or any hex | Named palette token or custom hex |
| `wear` | `0 \| 1 \| 2 \| 3` | Paper-grain ink wear intensity |
| `tilt` | `number \| "auto"` | Rotation in degrees |
| `state` | `idle`, `pressed`, `locked`, `earned` | `locked` renders desaturated silver |
| `size` | `"sm" \| "md" \| "lg" \| number` | Pixel size (`40`, `72`, `112`, or custom) |
| `subtitle` | `string` | Optional secondary ring or postal label |

## What's in this repo

| Path | What it is |
| --- | --- |
| `packages/core/` | `@namestamper/core`: deterministic PRNG, SVG Mark generator, and light/dark CSS tokens |
| `packages/react/` | `@namestamper/react`: React 19 `<Stamp />` component built on `@namestamper/core` |
| `apps/site/` | Playground: pannable click-to-stamp paper desk, bottom dock, `⌘K` Library, and Stamp Studio |

## Run locally

Requires Node.js 20+ and pnpm 10+.

```bash
git clone https://github.com/AbdulRehman-18/namestamper.git
cd namestamper
pnpm install
pnpm --filter @namestamper/site dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script | What it does |
| --- | --- |
| `pnpm --filter @namestamper/site dev` | Start the Next.js playground dev server |
| `pnpm build` | Build `@namestamper/core`, `@namestamper/react`, and `@namestamper/site` |
| `pnpm test` | Run Vitest determinism tests in `@namestamper/core` |
| `pnpm typecheck` | Typecheck all workspace packages |

## Stack

Next.js 15, React 19, Tailwind CSS 4, Motion, TypeScript, Vitest, Turborepo.

---

Made by [Abdul Rehman](https://abdulrehman-18.vercel.app) ([@AbdulRehman-18](https://github.com/AbdulRehman-18)).
