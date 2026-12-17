# Megaminx Studio

> [!IMPORTANT]
> **Megaminx Studio has moved to [Cube Image Studio](https://apps.ricky-hu.com/cube-image-studio/)** ([source](https://github.com/ricky9667/cube-image-studio)), which adds the 3x3 and Pyraminx. Your saved Megaminx colors carry over the first time you open its Megaminx page. This repository is no longer developed.

Megaminx PNG & SVG image editor built with React, Vite, Tailwind CSS, and shadcn/ui. No backend or account is required.

## Feature

Open the local URL printed by Vite. Select a sticker in the preview or search its label, then choose a preset or custom color. The editor saves colors in browser storage. Undo keeps the last 100 changes, including resets.

Export SVG downloads `megaminx.svg`; Export PNG downloads `megaminx.png`. Both have a transparent background at 1225 × 913. Preview labels and selection outlines are excluded.

![demo](./demo.png)

The original SVGs are kept at the project root. `src/geometry.json` contains their shared polygon geometry and label positions. The image shows 66 stickers across the six visible faces of a Megaminx.

## Development

### Run locally

```sh
bun install --frozen-lockfile
bun run dev
```

### Deployment

```sh
bun test
bun run build
bun run preview
```
