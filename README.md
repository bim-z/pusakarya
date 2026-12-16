# pusakarya

A personal poetry website built with Vite and React as a static site.

## Setup

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Preview the build:

```bash
npm run preview
```

## Add a new poem

1. Create a new `.txt` file in `src/poems/`.
2. Name it with a number prefix so it stays in order, for example `03-evening-rain.txt`.
3. Write the title on the first line, leave one blank line, then write the poem body.

Example:

```txt
Evening Rain

The rain taps the roof
like an old friend
who remembers the way.
```

4. Commit and push. Redeploy the site.

## Deploy to Netlify

- Build command: `npm run build`
- Publish directory: `dist`

The included `public/_redirects` file handles direct links to poem pages.
