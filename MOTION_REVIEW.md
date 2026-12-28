# BECOMING · Motion and Featured credentials

[Open Featured](http://127.0.0.1:8198/#archive) · [Desktop](docs/motion/featured1440.webp) · [Phone](docs/motion/featured390.webp) · [Prior assessment](ATELIER.md#weighted-assessment)

## What changed

The three existing text records now have zoomable previews. The 12 records appear in priority order while keeping their original IDs. Datathon 2026 leads because the Karnataka State Police certificate confirms participation and successful submission. It does not establish a rank or identify the entry as KAAVAL. Tata's GenAI analytics simulation follows for evidence of applied AI practice. IIT Bombay’s IoT course connects the third slot to sensor projects. Claude 101 and LinkedIn Learning’s prompt engineering course are in the full collection. The new images omit certificate identifiers and embedded metadata. Source originals remain outside the repository.

The tour keeps its layout and controls. The knot has woven shading and eased rotation. The reports have binding rings, the books have page edges and timber grain, and the circuit has solder and trace detail. Meshes that move together share draw calls. A lamp moves with the shelf so its shadow map can be reused until the book slides. Moving resolution is reduced to keep input responsive and returns to full exhibit size at rest. The renderer stops drawing when settled.

[Desktop before](docs/motion/motionBefore1440.webp) · [Desktop after](docs/motion/motionAfter1440.webp) · [Phone before](docs/motion/motionBefore390.webp) · [Phone after](docs/motion/motionAfter390.webp) · [Reports](docs/motion/reports-open1440.webp) · [Shelf](docs/motion/library-open1440.webp) · [Circuit](docs/motion/board-open1440.webp)

## Seven follow-up checks

|Check|Result|Evidence and limits|
|---|---|---|
|Issuer links|Partial|Five of six Coursera pages matched name and course. Google Prompting Essentials returned a blank course record and is marked unconfirmed.|
|Cold theme selection|Desktop passed, mobile pending|Three fresh Chrome launches, disabled cache, 120 ms latency and 240 KB/s. System, saved dark and saved light resolved before the body and stayed consistent for 11 sampled frames each.|
|Sustained motion|Passed locally|Four 12-second pointer sweeps on the laptop. This measures WebGL submissions. Actual display presentation and longer thermal tests remain unmeasured.|
|Physical GPU|Passed|Intel UHD 0x9A68, ANGLE D3D11, Chrome 159, 1440×900, dark. Idle suspension passed.|
|Assistive technology|Partial|Keyboard and Chrome accessibility tree reached eight sections and named 78 controls at 1440 and 71 at 390. Dialog and Escape checks passed. Spoken screen reader output remains untested.|
|Live assistant|Blocked|No configured live model credentials. Local retrieval passed 70/70 at each of two widths, including 57/57 citation cases. Mock recovery passed.|
|Physical mobile devices|Pending|No attached test phone. Chrome emulation does not cover real touch, Safari or mobile GPU behavior.|

**37/42 scoped checks passed**, counting the two local GPU and motion checks. The five incomplete checks retain their full weight in the denominator.

|Exhibit|Baseline draws/s|Final draws/s|95th percentile interval, ms before → after|GL calls per frame before → after|
|---|---:|---:|---:|---:|
|Knot|45.4|60|29 → 17|6 → 6|
|KAAVAL|29.1|60|50 → 17|38 → 20|
|Library|27.9|60|50 → 17|156 → 13|
|Amplifier|28.0|60|49 → 17|94 → 22|

Baseline used four seconds per exhibit. Intermediate library results varied from 17 to 60 draws/s. After shadow reuse alone the shelf averaged 43.5. The final pass used a 400 px moving shelf canvas, with zero intervals above 33.34 ms across the four samples. Results depend on load and hardware.

## Reproduction

Start `node tools/preview.mjs` from the checkout. With Chrome and the optional QA dependencies installed, run `node tools/profile.cjs 12000` alone. Run `node tools/cold.cjs`, `node tools/access.cjs` and the online `node tools/issuer.cjs` separately. The issuer test exits nonzero for missing matches. The existing smoke suite now decodes all 12 previews at 1440 and 320 px in a six-width suite. Atelier checks Featured order, zoom, related case return, accessibility and focus. Inspection opened all 25 source routes at 1440 and 390. The export initially rejected the new images. After reviewing the three processed files and adding their exact paths to the allowlist, the export matched dist.

## Quality target

Isolated Lighthouse 13.9.1 navigation scored [91 on mobile](docs/motion/mobile.json) and [92 on desktop](docs/motion/desktop.json), with 100 for accessibility, best practices and SEO on both. LCP was 1.70 / 0.62 s, CLS 0.0065 / 0.0013 and blocking time 360 / 224 ms. The [first mobile run](docs/motion/mobile-busy.json) overlapped other tests and scored 74, with 1369 ms blocking. [First desktop](docs/motion/desktop-first.json) scored 96. Blocking time varies considerably. Field INP and on-device animation performance are unknown.

Using the previous weights in the same order, the mixed review estimate is **93.69/100**, below 97. Visual fidelity rises to 94 for the complete gallery, depth to 93 for modeled layers, motion to 94 for the measured frame pacing, materials to 93 for the new surfaces, and reliability to 94 for wider test coverage. Performance uses the lower isolated Lighthouse score of 91. All remaining judgments are unchanged. The assistant proxy still uses local fixtures only. The estimate includes subjective design ratings and cannot establish production quality. The review branch has no production release.
