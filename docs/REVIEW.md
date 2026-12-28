# Kinetic atlas review · 27 December 2026

## Baseline and delivery

The runtime at 8d32755 matches all 136 Git blobs in the published hash record. The following main commit only added documents and images outside dist. The review branch starts at the runtime parent to avoid carrying that upload. Review the privacy of the separate upload before merging. No history was rewritten.

The structural check passed before changes. Windows checkout line endings and directory separators initially prevented release verification. At 4ac7038 both checks passed with the untouched publication manifest. The new candidate changes four existing runtime files and adds one asset. A fresh public export matched all 137 candidate files byte for byte. The release verifier is expected to flag this candidate until a reviewed release has its own record.

The static production artifact is dist. The only new media is assets/gate.avif, an encoding of the existing 1672 × 941 gate.webp using Sharp AVIF quality 55 and effort 5. It is 57,963 bytes and carries no EXIF or XMP. Retain both formats. No new font, third-party script or runtime dependency was added.

## Test record

Windows, Node 24.18.0, headless Chrome 159, local gzip server, Lighthouse 13.9.1. Default simulated mobile and desktop preset, one final navigation per profile. These results describe the review build on loopback.

| Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | Total blocking time |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mobile | 98 | 100 | 100 | 100 | 2.18 s | 0 | 100 ms |
| Desktop | 100 | 100 | 100 | 100 | 0.43 s | 0 | 0 ms |

With the preview running, use the local Lighthouse CLI under .qa/node_modules/.bin against http://127.0.0.1:8197/ with --chrome-flags="--headless --enable-unsafe-swiftshader". Repeat with --preset=desktop. The earlier mobile pass on an uncompressed local server with WebP measured 88 and 3.8 s LCP. Both serving conditions and the runtime changed.

- Browser suite passed at 1440×900, 390×844, 320×568, 768×1024, 844×390 and 1920×800. Checked scene selection in both directions, keyboard entry and focus, mobile menu, recruiter return, nine cases and their steps, discovery persistence and reset, six skills, twelve credentials and filtering, three city conditions, backup power, personal details, touch rotation and three finishes. No page exceptions or HTTP error responses in the suite.
- Reduced motion and denied storage were combined at 320. WebGL 2 was disabled at 768. The desktop renderer ran in headless Chrome with software rendering permitted. A separate test exercised context loss and restoration, the recruiter deep link, Work and sound controls at 150 ms emulated latency and 200 kB/s download.
- Axe returned no violations for desktop entry, desktop case and phone entry. Manual screenshot comparisons covered the opening, featured stops, project index and remaining sections at phone, tablet and desktop sizes.
- Six linked public project repositories were checked through GitHub. Living Library and the six public verification links responded with HTTP 200. LinkedIn returned a sign-up response with status 999. The contact destination and download actions were present on the existing Site. No messages were sent.
- The three additional records use text only. Keep the Datathon entry as participation. Do not infer that Carvel and KAAVAL are the same project or assign disputed leadership end dates. The proposed urban twin uses an explicitly illustrative rule model here.

## Remaining checks

Sites reported version 3 and the release watch was enabled for 09:00 Asia/Kolkata with no recorded run. The end-to-end release path remains unverified. Follow [deployment and rollback](../DEPLOYMENT.md). Before publishing, review the hosted actions and access permissions, test physical phones and screen readers and check sustained hardware frame pacing. No field INP or production Lighthouse measurement is claimed.
