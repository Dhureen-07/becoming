# Releases and synchronization

Review candidate only. Include theme.js and atelier.css in the reviewed runtime. Preserve existing hosting bindings and check both themes, the archive and keyboard search in staging. Follow the explicit release and rollback process below.


For the current review candidate see [gallery delivery](QUALITY_REPORT.md) and [server configuration](AI_ARCHITECTURE.md). The kinetic handoff below is historical. Keep public records and browser files under dist. Server and QA tools stay outside that root.

[Production](https://dhureen-p.workspace-068979.chatgpt.site/) is the existing ChatGPT Site. GitHub holds a runnable public export. The runtime lives in dist. The three PNG originals, docs and tools stay outside the served directory. There are no build secrets or required environment variables.

## Routine development

1. Work on a branch from main. Run `node tools/check.mjs`, serve dist and follow [the manual checks](docs/MAINTENANCE.md#release-checklist).
2. Run `node tools/release.mjs` to compare every runtime byte with the last public export. A difference is expected for an intentional runtime edit. Review it before release.
3. Merge reviewed changes normally. Ordinary commits have no publication intent.

## Scheduled synchronization

A ChatGPT task checks daily at 09:00 Asia/Kolkata. It runs separately from GitHub Actions. It requires continued access to GitHub and the existing Site. Cloning this repository does not install that task in another account.

| Situation | Expected behaviour |
| --- | --- |
| Only a draft changed | Ignore it |
| New successful Site publication and clean GitHub runtime | Review the export, fast-forward main and refresh the manifest |
| GitHub changes only | Wait for the explicit publication signal |
| Both changed, private drafts, missing access or failed validation | Stop and report for reconciliation |

For an intentional production release the **current tip of main** must be authored by Dhureen-07 with a subject beginning `[publish-site]`. Leave that commit at the tip until the check runs. The task checks the recorded Site revision, preserves hosted contact and résumé bindings, validates the staged version and verifies publication. It then updates the record. Do not include this prefix in test commits. The scheduled path needs a real release to demonstrate end-to-end behaviour.

## Manual reconciliation

1. Match the latest successful production version to its exact hosting source revision. Do not use a newer draft or a stale ZIP.
2. On an unchanged public checkout run `node tools/release.mjs`. Export the hosting checkout to a fresh path using `node tools/public-export.mjs /path/to/site /path/to/new-export`. This helper reads the known file list from docs/release.json, omits the personal PDF and replaces direct contact and download bindings with public Site links. New filenames require review. Inspect images, metadata, link destinations and text manually.
3. Compare the candidate dist against the checkout. Keep independent edits, documentation, artwork and utilities. Do not replace an entire tree when there is a conflict.
4. For a GitHub-originated release, apply the reviewed delta to the existing hosting checkout. Preserve its local résumé, download actions, email actions and private hosting configuration. A blind copy back would make the public links point to themselves. Validate the preview, then publish to the same Site only when authorized.
5. Verify entry, recruiter mode, case studies, fonts, contact and résumé on the production URL. Export again. From the matching public checkout run `node tools/release.mjs --record PUBLISHED_SOURCE_SHA` using the actual 40-character Site source revision. Run the verification again without flags. Commit reviewed files and manifest together. This command records hashes only.
6. If a release fails, restore the last verified version on the same Site, verify it, then reconcile GitHub with a revert commit. Retain history and avoid force pushes.

## Review branch handoff

1. Review the changes from 4ac7038 to review/kinetic-atlas. Keep the existing production revision available for rollback. Resolve the separate privacy issue on main before a release. A normal merge preserves files already on main.
2. Use the existing Site and transfer only the reviewed dist changes. Include assets/gate.avif with image/avif MIME type and keep its WebP fallback. Reapply the hosted-only résumé and email actions to the hosting copy. Serve compressed text. Test those actions in a private hosting preview.
3. Follow the scheduled synchronization or manual reconciliation steps above only after review and explicit publication intent. Confirm the live revision, verify the public export and refresh the published hashes only after a successful release. Roll back to version 3 if verification fails.
