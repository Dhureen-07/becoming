# Atelier scope

[Latest motion and Featured review](MOTION_REVIEW.md) · 12 zoomable previews, Datathon first, 37/42 scoped checks and a 93.69/100 mixed estimate. Production remains unchanged.

## Previous Atelier review

[Earlier Atelier review](ATELIER.md)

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

---

# Feature acceptance matrix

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
