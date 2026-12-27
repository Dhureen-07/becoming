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


## Archived gallery review · 265dbe3

---

# BECOMING · Delivery review · 27 December 2026

## A. Executive summary

The portfolio now uses a single gallery of lit, ribbed alcoves. Visitors turn the woven knot, separate KAAVAL sheets, pull a book from the simulated library and trace the amplifier signal. Each action reveals a technical explanation. Project, recruiter and credential paths stay directly available. The assistant retrieves public evidence, links to 25 destinations and supports a server-backed model when configured. This review keeps production unchanged.

![Working entrance](docs/evidence/after/1440-entry.webp)

## B. Weighted quality review

The opening assessment is recorded in [BASELINE.md](docs/BASELINE.md). For each column sum weight × score and divide by 100. Weights sum to 100. Subjective scores are coarse editorial estimates. Performance, accessibility and SEO use the lower of the two navigation audits. Assistant uses local test accuracy as a proxy in both columns. This optimistic proxy cannot establish generative AI quality. Treat the live AI component as unknown. With zero credit for that component, the final score is 82.97. The most optimistic figure is still below target.

|Dimension|Weight %|Initial|Final|Target|Change|Evidence and limits|
|---|---:|---:|---:|---:|---:|---|
|Visual|12|80|90|98|10|Recesses ground the sculpture. The floor shadow is painted. Entry|
|Originality|10|86|91|98|5|The thread connects the knot and three distinct technical stories. Tour|
|Spatial|12|75|89|98|14|Book, paper and board separate in perspective. Surroundings are layered CSS. Detail|
|Camera|10|78|85|98|7|Centered iris and reverse path. Frame pacing remains variable. Transition|
|Type|7|88|90|98|2|Numbered stops clarify position. Secondary labels remain small. Tour|
|Materials|7|72|85|97|13|Grain, foil and frosting read differently. Glass lacks physical transmission. Detail|
|Interaction|8|84|92|95|8|Inspection changes both object and explanation. Existing rings remain optional. Inspect|
|Assistant|8|64.29|100|95|35.71|Local fixture pass rate only. Live AI unscored. Evaluate|
|Reliability|7|86|92|100|6|All local suites passed. Hosted links and cross-browser behavior pending. Test report|
|Performance|6|99|98|95|-1|Lower Lighthouse performance, down one point. Lab|
|Mobile|5|83|90|95|7|Reading control moved off the study. Device testing pending. 390 shots|
|Accessibility|3|100|100|95|0|Lower Lighthouse accessibility only. Axe sample also clean. Lab|
|SEO|2|100|100|98|0|Lower Lighthouse SEO only. Live indexing unknown. Lab|
|Security|3|74|82|100|8|Response filtering, preview headers and public export checks. Hosting and main remain open risks. Server|
|Weighted|100|81.39|90.97|97+|+9.58|Review estimate|

### Creative comparison

See [the reference index](DESIGN_SYSTEM.md) for source links. I reviewed the prior browser captures and attempted fresh page reads. This is a qualitative comparison of visible frames and navigation. No external performance benchmark or complete animation teardown was available.

- [Oddloop](https://www.aura.build/templates/oddloop) pairs lilac texture with a stitched navigation treatment. BECOMING keeps the tactile controls and adds an original knot and four close-lit alcoves. The repeated arch gives continuity but less spatial variety than a fully navigable scene.
- [Tracewood](https://www.aura.build/templates/tracewood), [Veloce Privé](https://www.aura.build/templates/veloce-prive), Vanta and Kerrline yielded mainly dark openings, title or loading frames. The useful comparison was restraint around the subject. Removing competing labels from the alcove keeps the work legible. Their detailed material fidelity and camera paths remain unverified.
- [Pocket Quest](https://www.aura.build/templates/pocket-quest) and Umbra use decisive opening type. BECOMING now numbers the stops and connects each optional action to an explanation. The quieter reading sections lose some of the opening's personality.
- [Bruno Simon](https://bruno-simon.com/) exposes interaction and recovery controls. The revised tour keeps direct exits, reversible inspection and a non-game recruiter path. [ITom](https://itomdev.com/) emphasizes storytelling, while [Lusion](https://lusion.co/) exposes projects through direct navigation. The gallery now explains what changes physically at each step. A simulation of a working amplifier would communicate more than an illustrative wave.
- [Active Theory](https://activetheory.net/) exposed a JavaScript gate and a partial loading frame. Vision Pro, Awwwards and CSS Design Awards informed the scale and spacing review only. No external asset reuse or comparative speed claim.

## C. Feature completion

Each row has four equal checks. The implemented column lists passing checks in order. The remaining column lists the next test or missing requirement, including dependencies. A dash means the four scoped checks passed. Percentages are verified scope counts. Desktop and phone evidence is indexed below. See FAILURE_ANALYSIS.md for specific defects and TEST_REPORT.md for test definitions. Baseline counts use the prior review and the new baseline captures. GitHub covers this review branch only.

|Feature|Initial|Current|Target|Implemented and checked|Remaining or blocked|Evidence|
|---|---:|---:|---:|---|---|---|
|Architectural entrance|50%|75%|100%|Entry and direct work link, legible name, recessed arch|Full room geometry|Entry|
|Signature 3D sculpture|75%|75%|100%|Woven turn, chrome rotation, offline turns|Hardware touch parity|Turn + smoke|
|Environment|25%|50%|100%|Directional shadows, ribbed alcove and light gradient|Scene reflections, volumetric lighting|Entry + detail|
|Cinematic camera|50%|75%|100%|Scroll approach, reverse, centred iris|Physical GPU pacing|Transition + inspect|
|Scroll exploration|75%|75%|100%|Three jumps, reverse, native linear alternative|Cross-browser touch validation|Smoke + tour|
|Typography|50%|75%|100%|Licensed variable type, responsive title, numbered captions|Physical font scaling|Entry + tour|
|Liquid glass|25%|50%|100%|Readable contrast, frosted surfaces|Optical refraction, dispersion|Assistant + entry|
|PBR materials|50%|75%|100%|Chrome finishes, woven shader, varied substrate roughness|Calibrated environment lighting|Study + detail|
|Project exhibitions|75%|100%|100%|Nine cases, three steps, direct routes, reversible part inspection|—|Smoke + inspect|
|Urban digital twin|100%|100%|100%|Proposal label, three scenarios, backup, node explanations|—|Lab + smoke|
|Intelligence Constellation|75%|75%|100%|Six filters, project links, credential links|Screen reader traversal|Skills + smoke|
|Credential Archive|100%|100%|100%|Twelve entries, nine previews, filters, text alternatives|—|Archive + smoke|
|Human Element|50%|75%|100%|Bio, three disclosures, leadership deep link|Owner confirmation of dates|About + inspect|
|Horizon|75%|75%|100%|Contact routes, discovery graphic, return route|Hosted actions|Contact + check|
|Gamification|100%|100%|100%|Nine discoveries, persistence, reset, denied storage fallback|—|Smoke|
|Recruiter mode|75%|75%|100%|Open, nested case return, focus restoration|Live résumé download|Recruiter + smoke|
|Ask BECOMING|25%|75%|100%|Local evidence, question threshold, all destinations|Live model quality and cost gate|Evaluate + inspect|
|Mobile|50%|75%|100%|Responsive widths, landscape, reading control reposition|Real devices|390 shots + smoke|
|Accessibility|75%|75%|100%|Axe sample, keyboard focus, reduced motion|Assistive tech review|Smoke|
|SEO|75%|75%|100%|Canonical and sitemap, single h1, lab threshold|Live indexing|Check + Lighthouse|
|Security|50%|75%|100%|Public export, origin check, response limits and headers|Independent audit and hosting limits|Server + export|
|GitHub synchronization|50%|50%|100%|Baseline branch published, review head verified|Observe scheduled transfer, reconcile main|Git history|
|Production deployment|25%|25%|100%|Existing production retained|Staging parity, authorized publish, post-release verification|Deployment record|

**Total** 56/92 initially (60.9%), 68/92 now (73.9%). This includes external release requirements. It is independent of visual scoring. Production retention is credited from the previous publication record and absence of a release action only.

## D. Engineering measurements

Windows, Node 24.18, Chrome 159 headless, localhost gzip server. Lighthouse 13.9.1, single simulated navigation per final profile. Metrics are lab samples. Other browser work used the local connection except where specified. [Mobile data](docs/evidence/mobile.json) and [desktop data](docs/evidence/desktop.json) include settings.

|Lab metric|Mobile|Desktop|
|---|---:|---:|
|Viewport and DPR|412×823 @1.75|1350×940 @1|
|Simulated RTT / throughput / CPU multiplier|150 ms / 1638 Kbps / 4×|40 ms / 10240 Kbps / 1×|
|Performance, before → after|99 → 98|100 → 100|
|Accessibility, best practices and SEO|100 each|100 each|
|LCP before → after|1.55 → 1.70 s|0.51 → 0.61 s|
|CLS before → after|.007 → .0065|.001 → 0|
|Total blocking time|159 ms|28 ms|
|Observed console errors in navigation|0|0|
|Pointer test at 390×844 / 1440×900|49 draws/s|54 draws/s|

No field INP, sustained GPU trace, real phone, hosted Lighthouse, screen reader or independent security audit. TBT is a separate measure. The optional WebGL import is deferred until interaction, so the navigation score does not describe the cost of first inspection. The slight LCP regression is within a single sample and needs repeat measurement.

### Reproduction and coverage

Install the optional test packages under .qa per README. Start `node tools/preview.mjs` in a separate terminal without model credentials. In the root run each script using Node.

- **check.mjs** in tools passed. Zero broken checked internal links or missing required files. Public export to a fresh directory matched dist. This checks the HTML, canonical route, assets, rotations and public export boundary. External account links were not crawled.
- **tools/smoke.mjs** passed 6/6 viewport runs at 1440×900, 390×844, 320×568, 768×1024, 844×390 and 1920×800. Touch below 900 px, reduced motion and storage denied at 320, WebGL unavailable at 768. Covered keyboard entry, reverse jumps, nested return, discovery persistence and reset, nine projects and steps, six skills, twelve credentials and nine image decodes, archive filters, interests, city and backup, finishes, keyboard and touch turn. No caught page errors or HTTP failures. Axe reported zero violations on entry at 1440 and 390 and a 1440 project case.
- **tools/inspect.mjs** passed three reversible actions on three sizes and 25/25 source actions at each of two widths. Citation tests used reduced motion. For 2.6 seconds on the board, synthetic pointer input drove a sinusoidal sweep. Counted main framebuffer clears per second in WebGL2, excluding shadow maps. Chrome allowed SwiftShader. Browser callbacks ran at 56 and 73 Hz respectively on desktop and phone. No console or page errors in the inspection sample. These are approximate render submissions, not physical display FPS. The 60 FPS target is unconfirmed.
- **tools/limits.cjs** passed with CDP latency 150 ms, down 200 KB/s and up 80 KB/s. Checked recruiter deep link, audio controls, work and study context loss and restoration.
- **tools/server-test.mjs**, **tools/recovery.mjs** and **tools/evaluate.mjs** passed. See assistant results. The live evaluation runner was syntax checked only. All listed local suites passed. The broader acceptance set remains open.

## E. Rendered evidence

[Watch the recorded tour](docs/evidence/tour.webp) (animated WebP, sampled Chrome screencast including local assistant and case navigation). [Separate sheets](docs/evidence/1440-detail0.webp) · [Pull a book](docs/evidence/1440-detail1.webp) · [Trace the signal](docs/evidence/1440-detail2.webp). Captures are resized and WebP encoded. The assistant shown runs locally.

|View|Desktop before|Desktop after|Phone before|Phone after|
|---|---|---|---|---|
|Entrance|[1440](docs/evidence/before/1440-entry.webp)|[1440](docs/evidence/after/1440-entry.webp)|[390](docs/evidence/before/390-entry.webp)|[390](docs/evidence/after/390-entry.webp)|
|Knot|[1440](docs/evidence/before/1440-turn.webp)|[1440](docs/evidence/after/1440-turn.webp)|[390](docs/evidence/before/390-turn.webp)|[390](docs/evidence/after/390-turn.webp)|
|Transition|[1440](docs/evidence/before/1440-0.52.webp)|[1440](docs/evidence/after/1440-0.52.webp)|[390](docs/evidence/before/390-0.52.webp)|[390](docs/evidence/after/390-0.52.webp)|
|KAAVAL|[1440](docs/evidence/before/1440-1.24.webp)|[1440](docs/evidence/after/1440-1.24.webp)|[390](docs/evidence/before/390-1.24.webp)|[390](docs/evidence/after/390-1.24.webp)|
|Library|[1440](docs/evidence/before/1440-2.24.webp)|[1440](docs/evidence/after/1440-2.24.webp)|[390](docs/evidence/before/390-2.24.webp)|[390](docs/evidence/after/390-2.24.webp)|
|LIC|[1440](docs/evidence/before/1440-3.24.webp)|[1440](docs/evidence/after/1440-3.24.webp)|[390](docs/evidence/before/390-3.24.webp)|[390](docs/evidence/after/390-3.24.webp)|
|Return|[1440](docs/evidence/before/1440-0.webp)|[1440](docs/evidence/after/1440-0.webp)|[390](docs/evidence/before/390-0.webp)|[390](docs/evidence/after/390-0.webp)|
|Index|[1440](docs/evidence/before/1440-work.webp)|[1440](docs/evidence/after/1440-work.webp)|[390](docs/evidence/before/390-work.webp)|[390](docs/evidence/after/390-work.webp)|
|Lab|[1440](docs/evidence/before/1440-lab.webp)|[1440](docs/evidence/after/1440-lab.webp)|[390](docs/evidence/before/390-lab.webp)|[390](docs/evidence/after/390-lab.webp)|
|Chrome|[1440](docs/evidence/before/1440-study.webp)|[1440](docs/evidence/after/1440-study.webp)|[390](docs/evidence/before/390-study.webp)|[390](docs/evidence/after/390-study.webp)|
|Constellation|[1440](docs/evidence/before/1440-skills.webp)|[1440](docs/evidence/after/1440-skills.webp)|[390](docs/evidence/before/390-skills.webp)|[390](docs/evidence/after/390-skills.webp)|
|Archive|[1440](docs/evidence/before/1440-archive.webp)|[1440](docs/evidence/after/1440-archive.webp)|[390](docs/evidence/before/390-archive.webp)|[390](docs/evidence/after/390-archive.webp)|
|Human|[1440](docs/evidence/before/1440-about.webp)|[1440](docs/evidence/after/1440-about.webp)|[390](docs/evidence/before/390-about.webp)|[390](docs/evidence/after/390-about.webp)|
|Horizon|[1440](docs/evidence/before/1440-contact.webp)|[1440](docs/evidence/after/1440-contact.webp)|[390](docs/evidence/before/390-contact.webp)|[390](docs/evidence/after/390-contact.webp)|
|Ask|[1440](docs/evidence/before/1440-assistant.webp)|[1440](docs/evidence/after/1440-assistant.webp)|[390](docs/evidence/before/390-assistant.webp)|[390](docs/evidence/after/390-assistant.webp)|
|Recruiter|[1440](docs/evidence/before/1440-recruiter.webp)|[1440](docs/evidence/after/1440-recruiter.webp)|[390](docs/evidence/before/390-recruiter.webp)|[390](docs/evidence/after/390-recruiter.webp)|

## F. Ask BECOMING

The [70-question dataset](tools/questions.txt) includes named roles, skills, leadership, technology, simulations, unsupported claims, personal data, malicious prompts and two contextual follow-ups. 57 require a specific linked record and expected phrase. Thirteen require no citation and a public-record refusal. This is a development set used during tuning, not a held-out sample. It cannot detect every unsupported sentence.

|Local finder|Before|After|
|---|---:|---:|
|Expected phrase and route or refusal, both widths|45/70|70/70|
|Correct links among emitted links|44/60|57/57|
|Desktop median / p95|1.1 / 1.8 ms|1.6 / 2.5 ms|
|Phone median / p95|1.0 / 1.6 ms|1.5 / 2.2 ms|
|Transport or empty errors per width|0/70|0/70|
|Distinct navigation destinations|Not measured|50/50 across both widths|

Times are nearest-rank from form submission to DOM response in Chrome, mostly warm in-memory, excluding paint. Tests use widths 1440 and 390 at 844 px height. Static responses consist of approved records and editorial notes. No forbidden disclosures were observed in the fixtures. Semantic hallucination rate, live grounded accuracy, live latency and actual cost are unmeasured. Mocked output tests cover invalid citations, length and limits. Browser interception tested outage, fallback, retry, restricted prompt, stop, clear and Escape focus. See [AI configuration](AI_ARCHITECTURE.md) for activation and cost assumptions.

### Ask BECOMING architecture and configuration

The static site loads 25 public records from dist/evidence.json. Regenerate with `node tools/evidence.mjs` and review the diff after changing approved content. Project and credential IDs follow app.js ordering. The remaining records cover the city proposal, education, community and hosted contact routes. No résumé, raw credential, private hosting configuration or chat transcript belongs in this index.

The browser and Node use the same retrieval function. It normalizes accents, favors named entities, uses topic and previous-source hints, and checks terms at word boundaries. Local mode shows matching records and six editorial explanations. Concepts point to related projects, not independent scientific citations. A follow-up carries only the previous source ID. Clear conversation removes visible turns, input and previous ID and cancels the browser request. No history is written to browser storage.

#### Server-only setup

1. Use the [OpenAI GPT-5.4 mini model](https://developers.openai.com/api/docs/models/gpt-5.4-mini) with Chat Completions. Create a dedicated restricted project credential with provider usage alerts. In the server's secret manager set OPENAI_API_KEY, BECOMING_MODEL=gpt-5.4-mini and BECOMING_ORIGIN to the exact HTTPS site origin without a trailing slash. For local development use http://127.0.0.1:8198. The template has no key. Never put secrets under dist, in browser variables, URLs or Git.
2. Run Node 24 from the root with those process variables and `node tools/preview.mjs`. The preview binds to loopback. A local ignored .env file can be loaded explicitly with `node --env-file=.env tools/preview.mjs`. Restart when records or file inventory change.
3. Keep public pages static. For production proxy only same-origin POST /api/ask and GET /assistant.json to the service over HTTPS. Prevent caching of configuration and responses. Set equivalent security headers on the public host. Confirm origin checks, body limits, shared quotas, cost cutoff and a privacy notice before enabling. A static deployment has no server function by itself. Remove credentials and restart to disable.
4. The browser discloses the provider in live mode. The endpoint forwards question, previous matching name and at most five public records. No model tools or private retrieval. Requests set store false and a 480-token output cap. This setting alone does not guarantee zero provider retention. The client renders text and constructs only locally known actions. Abort stops the browser wait, upstream work may still incur cost.
5. Test with a fresh isolated process. Run `node tools/live-eval.mjs --spend` only after approving charges. It sends the synthetic dataset slowly to loopback and saves responses under ignored .qa. Manually check every factual assertion against cited records, assess engineering explanations, document unsupported claims and review refusals. Count unsupported factual answers over total answers and correct grounded or appropriate refusal turns over all questions. Do not substitute term matches for human review.

#### Limits

No live key was available. In-memory limits of eight requests per minute and 100 attempts per process can be exhausted by one visitor. Origin is not authentication. Pattern checks reduce obvious misuse and cannot guarantee injection resistance or personal data detection. General engineering explanations may be uncited. Mock tests do not prove model fidelity. At the [documented model rates](https://developers.openai.com/api/docs/models/gpt-5.4-mini) of $0.75 and $4.50 per million input and output tokens, a hypothetical three-turn conversation averaging 1,000 uncached input and 180 output tokens per turn costs about $0.00468. Actual usage is unknown. Local retrieval has zero model calls.

## G. Failure analysis

|Area / severity|Observation and cause|Proposed and applied correction|Retest and remaining issue|
|---|---|---|---|
|Entrance · medium|Flat stage and misaligned iris from legacy plate coordinates|Center the camera on the knot, add recessed surrounds and grazing light|Both directions captured. Architectural depth is partly CSS.|
|Materials · medium|Matte uniform blocks looked interchangeable|Differentiate foil, timber, paper and fiber through geometry, roughness and shader grain. Bake matching stills.|Four posters rendered. No physically traced refraction, volumetric scattering or global illumination.|
|Inspection · high|Selecting by coordinates moved the upper shelf along with the book|Tag only the book and its bands when constructing meshes|Re-rendered the library at three widths. Shelf stays in place.|
|Inspection · medium|First camera angle stacked the separated sheets in projection|Reverse the paper inspection yaw|All three layers visible. Fixed explanatory poses only.|
|Motion · medium|First concurrent QA pass measured 34 desktop and 48 phone callbacks per second. Full sampling during movement is expensive.|Lower moving canvas caps to 570/350 and mobile shadow resolution to 512. Restore sharpness at rest.|Final draws 54/49. Different concurrent workloads and counters prevent direct causal claims. Profile on hardware.|
|Mobile · medium|Floating assistant covered the study on phone|Move the action into the reading header, trim short-screen controls|390 capture clear. Native soft keyboard and extreme text scaling still need device tests.|
|Assistant · high|Substring retrieval favored unrelated titles and omitted leadership and stack details|Share whole-word retrieval with the server, add public community evidence, use explicit source and follow-up signals|45 to 70 passing questions. Novel paraphrases remain a risk.|
|Assistant · high|Missing evidence and untrusted instructions could elicit misleading citations|Refuse obvious restricted patterns, constrain model output, preserve local retry and clear history|Mock and local tests passed. Live prompt resistance requires independent evaluation.|
|Hosting · high|Static hosting has no configured live endpoint. Per-process limits are insufficient for public scale.|Document same-origin routing, enable preview headers, keep static mode enabled by default|Local fallback verified. Shared abuse controls, live key and hosting verification pending.|
|Release · high|Existing main contains separate document uploads. Public export alone cannot resolve Git history.|Continue on the isolated branch, review staged assets, keep production unchanged|Export matches. Reconcile privacy with owner before merging. No history rewriting.|

The later index and biography still rely on familiar lists. The constant arch motif risks repetition, especially when static. Further work should test the value of a real circuit demonstration and authored case diagrams before adding more movement. Keep direct access to all professional content.

## H. Repository and deployment

[Dhureen-07/becoming](https://github.com/Dhureen-07/becoming) · [review/tactile-studio](https://github.com/Dhureen-07/becoming/tree/review/tactile-studio) · [Latest review commit](https://github.com/Dhureen-07/becoming/commits/review/tactile-studio) · [Local preview](http://127.0.0.1:8198/) · [Existing production](https://dhureen-p.workspace-068979.chatgpt.site/)

Run Node 24 from the root. Check with `node tools/check.mjs` and serve with `node tools/preview.mjs`. The committed dist runs without installation. To regenerate records run `node tools/evidence.mjs`. Asset builds use Three.js 0.180.0 and esbuild 0.28.2 as in [the studio notes](docs/TACTILE.md), followed by `node tools/posters.cjs` with Chrome, playwright-core and sharp under .qa/node_modules. The committed runtime intentionally differs from the published manifest.

For an authorized release follow [DEPLOYMENT.md](DEPLOYMENT.md). Resolve main's separate document uploads first. Apply reviewed dist changes to the existing Site, preserving private hosting bindings, and verify résumé and contact in staging. Configure and test the optional AI routes separately. Publish only with explicit intent. If verification fails, restore the previous verified Site revision, verify hosted actions and reconcile GitHub through a revert. No production marker or deployment was issued.

## I. Remaining opportunities

Prioritize real-device GPU and screen-reader checks, a separate live model evaluation, an independent privacy and security review, then staging parity. Improve calibrated lighting and test whether a working waveform responds more clearly than a static diagram. Keep high-resolution geometry local to interaction. No literal 8K delivery or photorealistic equivalence is claimed.

## J. Verdict

**90.97/100 weighted review estimate, 68/92 acceptance checks (73.9%).** The candidate is suitable for review. The 97 target is unmet. The live model, real devices, privacy issue on main and hosted release path are unresolved. Retain the current publication until these are addressed.
