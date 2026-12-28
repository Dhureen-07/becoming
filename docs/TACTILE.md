# Tactile studio review

The candidate builds on review/kinetic-atlas at 04906e8. The public runtime is dist. Run Node 24 from the repository root.

```sh
node tools/check.mjs
node tools/preview.mjs
```

Open [the preview](http://127.0.0.1:8198/). Restart the server after adding files because it lists allowed paths at startup. The optional QA installation in README supports `node tools/smoke.mjs`.

## Follow the thread

The new opening uses Bricolage Grotesque from Fontsource 6.0.1 and the existing Manrope body face. Both font licenses are under dist/assets. A small procedural grain tile overlays the lavender, ivory and mint surfaces. The previous artwork remains available. The four new models are original Three.js geometry. The knot follows three helices along the frame of a closed curve. Its shader gives each strand a finer fiber pattern. The paper stack, shelf and amplifier represent project concepts.

The visitor can select a model, use the tour controls, swipe horizontally or follow #tour-kaaval, #tour-library and #tour-lic. Vertical scrolling remains native. The scene uses one on-demand renderer and shadow map. The angle responds to pointer and scroll position. Reduced motion, short screens and unavailable WebGL use the same controls with WebP images. The 1200 px posters and 640 px mobile knot are renders of the scene. The live canvas caps resolution at 820 px or 460 px on smaller displays. No 8K assets ship.

The readable scene source is tools/studio.js. To reproduce the bundle, install three@0.180.0 and esbuild@0.28.2 in a local build environment and run `esbuild ./tools/studio.js --bundle --minify --format=esm --outfile=dist/studio.js` with those modules resolvable. Keep the Three.js MIT license in assets/three.txt. To refresh posters, render each index 0 through 3 using studio(canvas).draw(index,0,0,1200) on a transparent canvas. Export WebP at quality 90, then generate the 640 px version at quality 86.

## Ask BECOMING

Run `node tools/evidence.mjs` after approved public content changes. It reads the public application arrays. Keep the project and certificate ordering stable. Review the generated JSON and editorial text before release.

The static version offers a labeled local finder with linked portfolio records and short explanations of OCR, retrieval, sensors, analog circuits, WebGL and digital twins. The preview server enables AI when both OPENAI_API_KEY and BECOMING_MODEL are available in its process environment. Choose a Chat Completions model that supports JSON mode and max_completion_tokens. Restart the preview after configuration. Keep keys in server secrets. Model calls send the question, previous source name and five retrieved public records to the provider. Conversation text stays in memory in the open page. The server validates returned source IDs and the browser uses text nodes and local links.

For a hosted release, route same-origin POST /api/ask and GET /assistant.json to a server with equivalent behavior to tools/preview.mjs and tools/assistant.mjs. Set BECOMING_ORIGIN to the exact approved site origin and configure provider spending controls. The loopback server allows eight requests per minute and 100 model attempts per process. Use persistent shared limits for a multi-instance deployment. An unavailable endpoint offers retry and local results. The static export alone serves the local finder.

## Review and release

Keep the public hosting export separate from private documents. Use the existing Site bindings for the hosted résumé and contact actions. Review the new filenames in tools/public-export.mjs and follow DEPLOYMENT.md for authorized publication and rollback. The prior review branch and published hash record are available for comparison.


## Verification on 27 December 2026

Local Windows Chrome 159 with the gzip preview server, Lighthouse 13.9.1, default mobile simulation and desktop preset. One repeat navigation per profile after the mobile poster was added. Performance scored 99 on mobile and 100 on desktop. Accessibility, best practices and SEO scored 100 on both. Mobile LCP was 1.55 s with CLS 0.007. Desktop LCP was 0.51 s with CLS 0.001. These measurements cover initial navigation. Sustained physical GPU performance, field INP and screen reader behavior need device testing.

The browser tests covered the assistant to KAAVAL link, forward and reverse stops, actual WebGL canvases and the existing six viewport suite. Mocked model responses exercised response shape, invalid citations, unsupported payload size and rate limiting. The preview uses local search because the hosting environment needs model credentials. Live generation, provider costs and hosted routing require verification before release.
