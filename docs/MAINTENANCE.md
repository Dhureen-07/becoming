# Maintaining Becoming

## Featured sequence

1. The scene buttons in `dist/index.html` reference project indices 0, 1 and 4. Each chapter needs one image, one matching control in the deck and one project reference. Update `tools/check.mjs` alongside intentional changes to this order.
2. If you change the entrance image, measure the centre and radius of the new opening relative to its source image. Update the proportions in `measure()` in `dist/exhibit.js` and the matching transform origin in `dist/style.css`. Inspect desktop, tablet and narrow phone crops.
3. Check each stop in both directions, the project buttons, direct work navigation, the three jump controls and keyboard focus. The no-motion layout must still expose the same projects in order.
4. Keep the deployed address stable. Test the root URL, `#recruiter`, `#work`, `#study` and `#contact` after publication.

## Content changes

1. Edit the project, credential or skill arrays at the top of `dist/app.js`. Product descriptions are trusted, editor-controlled data. Never interpolate remote or user-supplied text into the HTML templates.
2. Project fields are title, category, summary, problem, contribution, technologies, status, optional repository slug and optional live link. Preserve existing order when adding items. The evidence map and discovery log use zero-based indices. If you reorder entries, update the mappings and increment the storage key version.
3. Keep the independent and collaborative roles explicit. Mark proposals and demonstrations at the point where they appear. A certificate confirms participation or completion according to its issuer.
4. Credential fields are asset ID, title, issuer, type, description and optional Coursera verification suffix. Export a reviewed preview to `dist/assets/credentials/<id>.jpg`. Exclude private enrolment codes and unrelated personal information. Update counts in the archive and release checks.
5. Synchronise the recruiter summary and biography with the public résumé. Keep the personal PDF, its generator and direct email outside the GitHub export. Test the links to the hosted recruiter and contact sections.

## Optional asset regeneration

The repository includes built assets. A normal deployment needs no asset pipeline. Regenerate from the repository root on Linux using Python 3, Bash, ImageMagick with WebP support and a working EGL implementation.

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install moderngl numpy fonttools brotli reportlab
sh tools/posters.sh
bash tools/turns.sh
```

The renderer reads the first three GLSL source literals in `dist/form.js`. Preserve that order when editing the shader. Match the starting poses in both shell scripts to those in the browser. The render scripts write WebP images directly under `dist/assets/`. Compare the front view and rotated views for continuity.

To rebuild the 1200 × 630 social image, install Sharp locally with Node.js, then combine the generated type outlines, portal artwork.

```bash
npm install --no-save --no-package-lock sharp
sh tools/cover.sh
```

## Release checklist

- Run `node tools/check.mjs`. Inspect changes with `git diff --stat` and verify that only public assets are staged.
- Test desktop and narrow layouts. Use the menu, switch finishes, rotate, reset and enable sound. Confirm every action is usable without hovering.
- Open and close a project with the keyboard. Check that recruiter view can return from an exhibit, that progress survives refresh, and that reset clears it.
- Select the three city states. Choose each skill, inspect credentials and review at least one verification link. Check PDF, contact and repository links.
- Repeat with reduced motion, storage blocked and WebGL unavailable. Verify no horizontal overflow and usable focus states.
- On a public test URL, run Lighthouse in a clean Chrome session for mobile and desktop. Record device, conditions, scores and dates. Use field measurements for INP. Automated accessibility checks need manual keyboard and screen-reader review as well.
- Serve only `dist/`. Confirm a successful response for the homepage, scripts, stylesheet, a certificate and the live recruiter view. Review canonical URL, structured data, share image, sitemap and robots directives if the hostname changes.
- Commit only reviewed changes. Use a short descriptive commit title and record user-visible changes in the release notes. Publish the corresponding source revision and hosting version.
- Roll back by redeploying the last known-good static output. Revert the faulty change with a new commit to preserve branch history.

## Quality record

The redesigned entrance was checked at 320, 390 and 768 CSS pixels in Chromium. Each initial view returned 24 passing rules and no violations in a focused axe-core scan using the WCAG 2.0 and 2.1 A and AA tags. No horizontal overflow was measured. This is a limited automated check. Test the interactive states manually, including keyboard operation and screen-reader announcements.

The browser preview used the pre-rendered rotation path. Verify real-time shading and frame rate separately on a WebGL 2 device.
