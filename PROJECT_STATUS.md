# Project status · 27 December 2026

## Tactile review branch

The new candidate starts from 04906e8. See [the studio guide](docs/TACTILE.md) for build details and the assistant’s live service requirements.

## Earlier review candidate

See [verification and release notes](docs/REVIEW.md). The candidate has 137 runtime files, nine projects, six evidence areas and twelve credentials. The published manifest remains at version 3. No new publication or synchronization has run as part of this work.

## Recovered baseline

- [Production](https://dhureen-p.workspace-068979.chatgpt.site/) reported a successful publication of Site version 3. Source revision `84cf2fc9a5015a9f68340287af528c71cbbda77b` matched the original hosting checkout. This is a hosting revision. GitHub has independent history.
- The prior GitHub documentation baseline was `a805e8a3446fc789b79794b89a3b89ebf33c5c82`. The migration preserves that parent and supersedes the recovery instructions in its documents.
- 136 public runtime files include 129 assets. All assets match the hosting checkout. The only runtime changes are removal of one hosted-only résumé PDF and four link substitutions in app.js and index.html. The public copy points to the hosted recruiter and contact sections. The personal PDF generator and hosting metadata are excluded.
- Three original PNG plates, both font licences, the original development directive, artwork tools, runtime checks and release documentation are included. No redesign, rebake or production change was needed.

## Verification and limits

The original checks passed on the hosting checkout and on the public export. Two independent exports matched. [The manifest](docs/release.json) records SHA-256 for every public runtime file. Run `node tools/release.mjs` to reproduce the check. [Maintenance](docs/MAINTENANCE.md) distinguishes previous browser testing from this migration. No new hardware benchmark or Lighthouse score is claimed.

The daily synchronization task is configured. Its first real production transfer is pending. Keep the public versus hosted link differences intact. See [release instructions](DEPLOYMENT.md).

## Continue in Codex

Select Dhureen-07/becoming, branch main. Read AGENTS.md. Validate the baseline before making changes. The recovered version includes nine projects, nine credential previews, five evidence areas, the city proposal, three sculpture finishes and a keyboard-accessible recruiter shortcut. Confirm project relationships and leadership dates before changing claims.
