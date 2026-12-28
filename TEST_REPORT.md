# Atelier tests

[Latest motion and Featured review](MOTION_REVIEW.md) · 12 zoomable previews, Datathon first, 37/42 scoped checks and a 93.69/100 mixed estimate. Production remains unchanged.

## Previous Atelier review

[Earlier Atelier review](ATELIER.md)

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

---

# Engineering test report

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

### Ask BECOMING evaluation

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
