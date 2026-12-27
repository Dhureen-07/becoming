# Working on BECOMING

## Start here

1. Read PROJECT_STATUS.md, MASTER_SPEC.md and DESIGN_SYSTEM.md. Check ROADMAP.md for open work. The source has been recovered. Continue from the checkout.
2. Inspect `git status --short --branch` and the latest commits. Keep unrelated edits. Branch from current main for experiments.
3. Use Node 20+ and run `node tools/check.mjs`. On an unchanged published baseline, also run `node tools/release.mjs`. A mismatch means there are runtime changes to reconcile. Never refresh the record just to silence a failure.
4. Serve with `python3 -m http.server 8080 --bind 127.0.0.1 --directory dist`. No package install, bundler, environment file or backend is required. The optional Python tooling is for asset generation.
5. Before changing motion, capture the opening frame, each scene stop and the index at phone and desktop sizes. Compare the same states after edits. Review both scrolling directions.

## Code ownership

- Edit the actual source in dist. Keep filenames and relative URLs portable. The artwork directory is for editing, outside the served root.
- index.html owns semantics, navigation, chapter markup, social metadata and the JSON-LD identity. Keep one h1 with the exact text DHUREEN P.
- app.js owns project, skill and credential arrays. Preserve positional relationships, discovery state and return navigation from nested dialogs. Revise storage versioning if IDs change. Use trusted content only in HTML templates.
- exhibit.js owns the camera. Keep original wheel, touch, Page Down and keyboard behaviour. Avoid continuous rendering while idle. Ensure inactive scenes have no tab stops.
- form.js contains mesh generation, the three GLSL literals, error recovery and the rotation fallback. tools/render.py reads the first three template strings in order. Bake replacements together after shader changes.
- style.css owns variable typography, motion, surface treatments and breakpoints. Keep single-purpose changes scoped. Avoid wholesale framework migrations.

## Editorial boundaries

Lead with applied AI, then software, embedded systems and research. State ownership, evidence and limits. Keep Carvel and KAAVAL separate unless the owner confirms otherwise. Treat the urban digital twin as a proposal and the city switches as a hypothetical simulation. Do not turn course participation into work experience. Use no inferred employers, testimonials, metrics or new portrait without evidence and approval.

## Definition of done

- Exercise entry, scene jumps, the index, project details, recruiter return path, discovery reset, city switches, finishes, skill filters, certificate previews and contact links.
- Check 320, 390, 768 and 1440 CSS pixels, landscape, keyboard, reduced motion, storage denied, slow network and unavailable WebGL. Check Escape and restored focus. See docs/MAINTENANCE.md.
- Report actual tests and residual gaps. Keep version status current. Target Lighthouse performance 90+, accessibility, SEO and best practices 95+, LCP ≤2.5 s, CLS ≤0.1 and field INP ≤200 ms.
- Never stage private PDFs, raw certificates, direct contact records, private hosting manifests, .env files or tokens. Review the complete staged diff and image metadata.
- Follow DEPLOYMENT.md. Never add the production marker for ordinary commits. Do not publish without explicit release intent. Never force push.
