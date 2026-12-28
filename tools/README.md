# BECOMING · Developer guide

[Live preview](https://dhureen-07.github.io/becoming/) · [Exhibition guide](../docs/README.md) · [Current checks](../MOTION_REVIEW.md)

## Start from the preview source

Run commands from the repository root on `review/tactile-studio`. Use Node.js 20 or newer. The local server defaults to public portfolio retrieval.

```sh
node tools/check.mjs
node tools/preview.mjs
```

Visit [the local preview](http://127.0.0.1:8198/). Keep the server running while using a second terminal for browser tests.

## Source map

| Change | Start here | Preserve |
| --- | --- | --- |
| Homepage, landmarks and navigation | [index.html](../dist/index.html) | One primary heading and stable section anchors |
| Projects, skills and credentials | [app.js](../dist/app.js) | Stable record indices, featured ordering and return paths |
| Themes and responsive layout | [theme.js](../dist/theme.js), [style.css](../dist/style.css), [paper.css](../dist/paper.css), [atelier.css](../dist/atelier.css) | System preference, stored choice and compact layouts |
| Camera and interaction | [exhibit.js](../dist/exhibit.js) | Native scrolling, reversible inspections, reduced motion and idle suspension |
| Exhibition geometry | [studio.js](studio.js) and [poster generator](posters.cjs) | Rebuild the browser bundle and matching fallback images together |
| Standalone sculpture | [form.js](../dist/form.js) and [render.py](render.py) | Keep shader order in sync with offline rendering |
| Assistant | [guide.js](../dist/guide.js), [retrieve.js](../dist/retrieve.js), [evidence.json](../dist/evidence.json) | Public sources, correct citations and local fallback |

GitHub Pages serves the static files. The optional [server adapter](assistant.mjs) runs separately. Keep credentials outside the browser bundle. Read the [assistant guide](../AI_ARCHITECTURE.md) before enabling a paid service.

## Browser checks

Install Chrome and the optional test dependencies for these checks. The recorded review used Node 24.

```sh
npm install --prefix .qa --no-save playwright-core@1.66.1 @axe-core/playwright@4.14.1 sharp@0.35.6 lighthouse@13.9.1
```

| Command | What it exercises |
| --- | --- |
| `node tools/smoke.mjs` | Six viewport layouts, project navigation, credentials and interactive studies |
| `node tools/intro.cjs` | Clearance between the homepage actions and the 3D frame across 13 portrait sizes |
| `node tools/atelier.mjs` | Themes, gallery filtering, inspection, project return and focus |
| `node tools/inspect.mjs` | 3D inspection controls and assistant destinations |
| `node tools/access.cjs` | Keyboard traversal and Chrome’s accessibility tree |
| `node tools/cold.cjs --mobile` | Emulated phone startup with system and saved lighting choices |
| `node tools/profile.cjs 12000` | Twelve seconds of pointer motion per scene and idle rendering checks |
| `node tools/limits.cjs` | Slow network and WebGL context recovery |
| `node tools/evaluate.mjs` | Local answers and citations against the question set |
| `node tools/recovery.mjs` | Simulated service outage, retry, cancellation and focus restoration |
| `node tools/server-test.mjs` | Mocked server validation and throttling |
| `node tools/issuer.cjs` | Online comparison of public issuer records with course titles and names |

Run GPU profiling alone. Record the graphics adapter, resolution and sample duration alongside results. Emulated touch, automated accessibility checks and local answer fixtures each cover only part of real-world behavior.

## Compare the live snapshot

```sh
git fetch origin gh-pages
git diff --stat HEAD:dist origin/gh-pages^{tree}
```

In PowerShell quote the final argument as `'origin/gh-pages^{tree}'`. An empty diff means the two file trees match. For changes, inspect the export and follow the [release guide](../DEPLOYMENT.md). Keep private documents, raw certificates, contact records and secrets outside the published tree.
