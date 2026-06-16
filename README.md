# Netlify Visual Editor Test Site

A deliberately small Next.js (App Router) site wired up for **Netlify Visual
Editor** using a **Git content source** (Stackbit). It exists only to prove the
content/structure split and the visual-editing annotations work end to end.

## The core idea

- **All client-editable content lives in JSON** under [`/content`](content/pages) —
  one file per page (`home.json`, `about.json`).
- **Components only render that JSON.** They contain layout and structure, never
  copy. The client can change words and images; they cannot break the design.
- **`stackbit.config.ts`** defines a single `page` model (Git content source) and
  a `siteMap` that maps each page document to a URL.

## How the pieces connect

| File | Role |
| --- | --- |
| `content/pages/*.json` | The editable content. One file = one page. |
| `components/PageContent.tsx` | Renders a page from its JSON + adds editor annotations. |
| `components/Header.tsx`, `Footer.tsx` | Structural chrome. **Not** editable. |
| `app/page.tsx`, `app/about/page.tsx` | Load the JSON and pass it to `PageContent`. |
| `stackbit.config.ts` | Models + URL mapping for the Visual Editor. |

## Visual Editor annotations

The editor finds editable regions by two `data-*` attributes:

- `data-sb-object-id="content/pages/home.json"` on the page wrapper — points at
  the content file.
- `data-sb-field-path="heading"` on each editable element — names the field in
  that JSON file.

Nested paths concatenate, so a leading `.` is relative to the parent:
`features` + `.0` + `.title` resolves to `features.0.title`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Import into Netlify Visual Editor

1. Push this repo to GitHub (already done if you're reading it there).
2. In Netlify, create a project from this repo.
3. Open it in **Visual Editor** — it reads `stackbit.config.ts`, loads the two
   pages, and lets you click any annotated element to edit it. Saving writes a
   commit back to the JSON files.

## Add a page

1. Copy `content/pages/about.json` to `content/pages/<slug>.json` and edit it
   (set `"slug"` to match the filename).
2. Add an `app/<slug>/page.tsx` that imports the new JSON and renders
   `<PageContent objectId="content/pages/<slug>.json" content={...} />`.

That's it — same model, same component.
