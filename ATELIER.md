# BECOMING · Ivory and Obsidian Atelier

[Latest motion and Featured review](MOTION_REVIEW.md) · 12 zoomable previews, Datathon first, 37/42 scoped checks and a 93.69/100 mixed estimate. Production remains unchanged.

## Previous Atelier review

Review candidate built on [265dbe3](https://github.com/Dhureen-07/becoming/commit/265dbe32474c328c11361aedc4a25c1de5363bde) in [review/tactile-studio](https://github.com/Dhureen-07/becoming/tree/review/tactile-studio). The [loopback preview](http://127.0.0.1:8198/) runs on this workstation. [Production](https://dhureen-p.workspace-068979.chatgpt.site/) remains on its existing release.

## Experience

Choose the circle beside search for **System**, **Ivory Atelier** or **Obsidian Atelier**. The pre-paint script resolves the OS preference and reads a local preference when available. System follows color-scheme changes. Switching does not recreate the scene, change scroll position or discard an inspection. The study uses the original chrome shader and fallback turns with theme-specific grading. The four tour models receive moving key, fill and hemisphere lights plus reflected strip lights computed from the view direction, normal, roughness and metalness. Reduced motion retains flat, directly accessible controls.

Follow **Archive** or press **Ctrl/⌘ K** and search by title, issuer, project, chapter or topic. Up and down move through matches. Enter opens a result and Escape closes the panel. In the archive, pick a subject and record type, switch to a list or open the full collection. The projected frames settle during inspection. Zoom into the nine approved previews, scroll the enlarged print, follow a verification URL when present or open related work and return. Three text records deliberately have no preview. Topic labels and suggested connections are editorial, and do not certify that a course supplied a project or that coursework was employment. Discovery badges reflect visits to related cases. No new document or verification URL was inferred.

## Actual browser captures

[Watch the certificate inspection and theme change](docs/atelier/interaction.webp) · [Earlier desktop gallery](docs/evidence/after/1440-archive.webp) · [Earlier phone gallery](docs/evidence/after/390-archive.webp). The animation is a sampled Chrome screencast and is not a performance trace.

|State|Ivory desktop|Obsidian desktop|Ivory phone|Obsidian phone|
|---|---|---|---|---|
|entry|[1440 light](docs/atelier/1440-light-entry.webp)|[1440 dark](docs/atelier/1440-dark-entry.webp)|[390 light](docs/atelier/390-light-entry.webp)|[390 dark](docs/atelier/390-dark-entry.webp)|
|gallery|[1440 light](docs/atelier/1440-light-gallery.webp)|[1440 dark](docs/atelier/1440-dark-gallery.webp)|[390 light](docs/atelier/390-light-gallery.webp)|[390 dark](docs/atelier/390-dark-gallery.webp)|
|inspect|[1440 light](docs/atelier/1440-light-inspect.webp)|[1440 dark](docs/atelier/1440-dark-inspect.webp)|[390 light](docs/atelier/390-light-inspect.webp)|[390 dark](docs/atelier/390-dark-inspect.webp)|
|ask|[1440 light](docs/atelier/1440-light-ask.webp)|[1440 dark](docs/atelier/1440-dark-ask.webp)|[390 light](docs/atelier/390-light-ask.webp)|[390 dark](docs/atelier/390-dark-ask.webp)|

## Reference review

- In the rendered [Vanta](https://www.aura.build/templates/vanta-digital-atelier) preview a warm strip light frames the passage, the headline clears as the camera approaches, and a numbered indicator remains. BECOMING uses a luminous lip, a short clipped type reveal, pointer-dependent light and the existing reversible iris. There is no mandatory loader.
- [Pocket Quest](https://www.aura.build/templates/pocket-quest) moves from staggered objects in depth into a centered editorial chapter. The archive instead uses a shallow three-part curve, angled edge frames, a central axis, pointer reflections and a zoomable reading plane. Each frame leads to related engineering work.
- [David Chipperfield Architects](https://davidchipperfield.com/) displayed a centered gallery photograph with broad margins. [Pentagram](https://www.pentagram.com/) paired full-width imagery and a short caption. [Porsche](https://www.porsche.com/) placed a single direct action alongside its subject. These informed the warm neutral walls, uncluttered caption hierarchy and direct project links. [Awwwards](https://www.awwwards.com/) and [CSS Design Awards](https://www.cssdesignawards.com/) supplied additional light editorial examples.
- [Tracewood](https://www.aura.build/templates/tracewood), [Veloce Privé](https://www.aura.build/templates/veloce-prive), [ITom](https://itomdev.com/), [Lusion](https://lusion.co/), [Bruno Simon](https://bruno-simon.com/) and [Active Theory](https://activetheory.net/) yielded partial opening or loading states in this pass. [Hauser & Wirth](https://www.hauserwirth.com/) showed a verification screen. No full walkthrough or speed comparison is claimed for those sites. All portfolio visuals are original or pre-existing approved assets.

## Acceptance checks for this iteration

The priority percentages allocate effort. Counts below give equal credit to each listed check, with outstanding checks counted in the denominator. They assess the new scope independently of the prior 92-check release matrix.

|Area|Passed|Completion|Evidence and next gate|
|---|---:|---:|---|
|Credential gallery|8/9|89%|Wall, subject, type, empty reset, list, zoom, related case return, text-only fallback. Independent issuer URL validation pending.|
|Lighting|6/7|86%|Ivory, Obsidian, live OS change, persistence, scene state and themed surfaces. Verify cold start on real devices.|
|Motion|4/5|80%|Opening, native forward and reverse, pointer response, reduced motion. Sustained 60 FPS pending.|
|3D|4/5|80%|Theme illumination, reflective shader, three inspections, fallback images. Physical GPU profiling pending.|
|Discovery and navigation|5/6|83%|Keyboard search, click search, project route, credential route and recruiter path. Full assistive technology traversal pending.|
|Ask BECOMING|4/5|80%|Fixture set, source navigation, themed panel, mock recovery. Live model evaluation blocked.|
|Verification|4/5|80%|Viewport suite, Axe samples, Lighthouse and export. Physical devices pending.|

**35/42 scoped checks, 83.3%.** This does not imply production readiness. The prior release gates still apply.

## Verification

The baseline passed structural checks and six Chrome viewport runs. The [before chapters](docs/atelier/1440-atelierBefore-chapters.webp), [Ivory chapters](docs/atelier/1440-ivory-chapters.webp) and [Obsidian chapters](docs/atelier/1440-dark-chapters.webp) cover the three stops and index. [Phone baseline](docs/atelier/390-atelierBefore-chapters.webp), [phone light](docs/atelier/390-ivory-chapters.webp) and [phone dark](docs/atelier/390-dark-chapters.webp) show the narrow layout. Entry, each stop, index, remaining sections and return were captured. Night motion captures include an initial knot turn.

Use Node 24, Chrome 159 and the README's optional QA packages. Run `node tools/preview.mjs`, then the following from the checkout. Default mode is local retrieval.

|Test|Result and scope|
|---|---|
|tools/check.mjs, tools/public-export.mjs|Passed structural link, anchor, asset and hygiene checks. Fresh export matched dist. No separate production bundle is required.|
|tools/smoke.mjs|6/6 viewport runs passed at 320, 390, 768, 844 landscape, 1440 and 1920 CSS pixels. Entry and stops, recruiter return, nine cases, reset, city switches, skills, twelve credential dialogs, nine decodes, filters, finishes, reduced motion, storage denial and WebGL fallback. Sampled Axe checks passed on entry and a project.|
|tools/atelier.mjs|3/3 widths passed. System changes, persistence, active scene retention, Ctrl+K, result selection, subject filtering, empty results, list mode, pointer or touch, zoom, project return, Escape and focus. Zero sampled Axe violations on dark entry, inspection and assistant at 390 and 1440. All scene backgrounds and study checked in dark mode.|
|tools/inspect.mjs|3/3 sizes exercised all part toggles. 25/25 source actions at each of 390 and 1440. No console errors observed. A 2.6 second synthetic pointer sweep on the board counted approximately 51 main framebuffer draws/s at both widths, 50 at 320. These headless WebGL submissions fall below 60 and do not establish physical device FPS.|
|tools/limits.cjs|Passed simulated 150 ms latency, 200 KB/s down, 80 KB/s up, opt-in audio and study context restoration.|
|tools/evaluate.mjs|70/70 development fixtures per width, 57/57 expected source matches and 13 refusals. Zero transport or empty errors. Local median 2.8 ms on both, p95 5.4 ms desktop and 5.5 ms mobile. DOM timing excludes paint and is mostly warm. Other QA ran concurrently.|
|tools/server-test.mjs, tools/recovery.mjs|Mocked shape, throttling, citation rejection, privacy input, timeout-style service failure, retry, cancellation and clear passed. No live provider requests.|

The offline fixture score is a retrieval proxy. Live accuracy, hallucination, actual cost, prompt resistance and hosted latency are unknown. Follow [the server setup](AI_ARCHITECTURE.md) for OpenAI gpt-5.4-mini, OPENAI_API_KEY, BECOMING_MODEL and BECOMING_ORIGIN. No live key was available. Do not publish a key, include private documents or enable a public API without shared limits.

### Navigation measurements

Lighthouse 13.9.1 on Windows, Chrome 159, gzip loopback preview. One simulated initial navigation per profile. Both scored **100 performance, 100 accessibility, 100 best practices and 100 SEO**. [Mobile settings and metrics](docs/atelier/mobile.json) and [desktop settings and metrics](docs/atelier/desktop.json) are included.

|Profile|Simulated network and CPU|LCP|CLS|Total blocking time|
|---|---|---:|---:|---:|
|412×823 DPR 1.75|150 ms RTT, 1,638 Kbps, 4× slowdown|1.66 s|0.0065|38 ms|
|1350×940 DPR 1|40 ms RTT, 10,240 Kbps, 1×|0.63 s|0.0013|0 ms|

Field INP, hardware FPS and production navigation remain unknown. Navigation results exclude subsequent WebGL interaction. Remote security and issuer availability were outside this audit.

### Weighted assessment

Multiply scores by the original weights and divide by 100. The lower navigation audit supplies performance, accessibility and SEO. The assistant proxy uses the development fixtures only. All other scores are subjective review judgments with several points of uncertainty.

|Dimension|Weight %|Prior|Now|Goal|Reason|
|---|---:|---:|---:|---:|---|
|Visual fidelity|12|90|93|98|Two complementary palettes and a consistent wall. Lighting remains stylized.|
|Originality|10|91|92|98|The thread and project links connect different kinds of evidence.|
|Spatial depth|12|89|91|98|Angled frames with real 3D tour objects. Wall is CSS.|
|Cinematic movement|10|85|89|98|Reversible entry and velocity response, with pacing still below goal.|
|Typography|7|90|92|98|Preserved Bricolage and Manrope. Some metadata remains small.|
|Materials|7|85|89|97|Theme-dependent lighting, glints and frosted controls. No physical glass.|
|Interaction|8|92|95|95|Search, inspection and related work links passed.|
|Assistant proxy|8|100|100|95|70/70 local outcomes. Model intelligence unknown.|
|Reliability|7|92|93|100|Additional regression coverage. Hosted paths unverified.|
|Performance|6|98|100|95|Lower of two navigation runs.|
|Mobile|5|90|92|95|Phone controls passed emulation. No physical touch test.|
|Accessibility|3|100|100|95|Automated navigation score only.|
|SEO|2|100|100|98|Automated navigation score only.|
|Security|3|82|82|100|Public allowlist intact. Hosted limits and independent audit pending.|
|Overall|100|90.97|93.02|97+|Target unmet.|

The interactive credential and dual-theme experience are judged **94/100 and 93/100** respectively against targets of 98. The frame depth and project routes help, but text-only items have less visual evidence. The palettes share the room successfully, though offline lighting is a graded still. These are separate design judgments without added weights. Live model quality remains unknown. With zero credit for that proxy the composite would be 85.02.

## Failures and limitations

|Area|Problem and cause|Change and retest|Still open|
|---|---|---|---|
|Theme · high|The second and third scene rules overrode the new palette. A legacy study overlay made text disappear.|Scoped gallery backgrounds and replaced the pale overlay. Inspected both directions and added dark computed-style assertions.|Real display and forced-color testing.|
|Accessibility · medium|The new lighting selector was outside a named landmark.|Grouped the controls in a labeled region. Axe rerun passed.|Manual screen-reader traversal.|
|Navigation · medium|The controls touched the logo at tablet width and the assistant covered a desktop caption.|Adjusted tablet spacing and moved the wide-screen reading action into the header. Ten-width bounding-box scan and screenshots repeated.|Browser zoom and device chrome.|
|QA harness · low|First tests retried hidden suggestions after reopening a retained conversation, read OS changes too soon and used a page without the isolated context Axe needs.|Retained the conversation, waited for the media event and created explicit browser contexts. Reruns passed.|Tests use Chromium.|
|Rendering · medium|Glass and panel depth are approximations. Shader strips represent long lamps, and mobile rendering is capped.|Retained idle suspension, regenerated compressed posters and measured interactive drawing.|No ray-traced refraction, volumetric room, guaranteed frame rate or literal 8K assets.|
|Release · high|Live assistant and private hosted actions require separate infrastructure. Main has previously identified document uploads.|Reviewed public export and retained the isolated branch. Production unchanged.|Resolve main privacy, test live routes, review browser and device evidence and obtain explicit approval.|

The dark gallery now has strong focal contrast. Repetition of the arched niche remains conspicuous across the three tour stops. The most useful next improvement is hardware profiling and a real-device reading test at large text sizes. Preserve the static directory and recruiter shortcut. See [deployment and rollback](DEPLOYMENT.md).
