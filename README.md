# BECOMING · DHUREEN P

[Current Atelier review](ATELIER.md) · [Credential recording](docs/atelier/interaction.webp) · [New phone view](docs/atelier/390-dark-gallery.webp)

![Obsidian Atelier](docs/atelier/1440-dark-entry.webp)

Run node tools/atelier.mjs after installing the optional QA modules and starting the preview. Press Ctrl or Cmd + K for search. Use the circle beside it to choose a lighting mode.


[Delivery report](QUALITY_REPORT.md) · [Watch the gallery](docs/evidence/tour.webp) · [Feature status](FEATURE_MATRIX.md) · [Assistant setup](AI_ARCHITECTURE.md)

![Previous review entrance](docs/evidence/after/1440-entry.webp)

[**Live portfolio**](https://dhureen-p.workspace-068979.chatgpt.site/) &nbsp; / &nbsp; [Recruiter view & résumé](https://dhureen-p.workspace-068979.chatgpt.site/#recruiter) &nbsp; / &nbsp; [Project index](https://dhureen-p.workspace-068979.chatgpt.site/#work) &nbsp; / &nbsp; [LinkedIn](https://www.linkedin.com/in/dhureen-p-447679315/)

[![DHUREEN P — a figure at the threshold of an amber-lit mountain landscape. Open the live portfolio.](dist/assets/cover.jpg)](https://dhureen-p.workspace-068979.chatgpt.site/)

I’m Dhureen P, a third-year Electronics and Communication Engineering student at the National Institute of Engineering, Mysuru. I’m looking for internships in **applied AI and software engineering**. My work ranges from recognising handwritten Kannada to designing a browser-based library and simulating an amplifier under a tight power budget.

**Here to evaluate my work?** [Recruiter view](https://dhureen-p.workspace-068979.chatgpt.site/#recruiter) opens a short technical profile with three case studies, education, contact options and a one-page résumé. Each project explains what I contributed and how far the work progressed.

## Review build

See [the tactile studio guide](docs/TACTILE.md) for the new tour, renderer, assistant configuration and test coverage.

Run `node tools/check.mjs` and `node tools/preview.mjs`, then open [the local review](http://127.0.0.1:8198/). Chrome users can run the optional regression suite in a second terminal with Node 24.

```sh
npm install --prefix .qa --no-save playwright-core@1.66.1 @axe-core/playwright@4.14.1 lighthouse@13.9.1 sharp@0.35.6
node tools/smoke.mjs
```

The [review record](docs/REVIEW.md) covers the changes, automated tests and unresolved checks. The links above open the existing production version.

## Codex handoff

Start on **main** with [agent instructions](AGENTS.md) and the [verified baseline](PROJECT_STATUS.md). The deployable source is in [dist](dist/). Use the publication verifier on the unchanged baseline at 4ac7038. Runtime differences are expected on this branch.

| Read | Purpose |
| --- | --- |
| [Current specification](MASTER_SPEC.md) · [Original brief](docs/ORIGINAL_BRIEF.md) | Resolve later creative decisions and retain the complete original requirements |
| [Design system and references](DESIGN_SYSTEM.md) · [Original artwork](artwork/) | Inspect typography, visual tokens, motion, source plates and attribution |
| [Deployment](DEPLOYMENT.md) · [File manifest](docs/release.json) | Understand release controls, public export differences and rollback |
| [Roadmap](ROADMAP.md) · [Change history](CHANGELOG.md) | Continue from the latest working version |

## Walk through the portfolio

Scroll through the illuminated opening or choose **Scroll to enter**. The first three scenes follow a single idea across disciplines. How do you make information easier to read, find and measure?

| Scene | Engineering question | Where to look |
| --- | --- | --- |
| KAAVAL | How can a reviewer turn a handwritten report into a searchable draft? | Handwriting recognition, translation and retrieval |
| The Living Library | How do you browse without already knowing a title? | First-person navigation, neighbouring shelves and book inspection |
| LIC Experiments | How does a power budget shape amplifier design? | DC operating point, time response and frequency sweep |

[![KAAVAL illustration of document layers under a scanner](dist/assets/chapter-0.webp)](https://github.com/Dhureen-07/KAAVAL)

Use the three controls at the bottom to revisit a scene. Choose **All projects** to leave the sequence. The illustrations introduce the projects. The linked repositories and demos provide the technical evidence.

## Project index

The collection distinguishes individual work, team contributions, simulations and early concepts. Project links lead to the corresponding public sources where available.

| Project | Contribution | Evidence or status |
| --- | --- | --- |
| [KAAVAL](https://github.com/Dhureen-07/KAAVAL) | Worked on document recognition, Kannada–English translation, retrieval and drafting | AI workflow prototype |
| [The Living Library](https://github.com/Dhureen-07/living-library-preview) | Designed and built a first-person library with WebGL, camera controls and book inspection | [Explore the independent simulation](https://dhureen-07.github.io/living-library-preview/) |
| [BatchUp](https://github.com/Dhureen-07/Batchup) | Developed a React and TypeScript student application with study, mentorship and career flows | Independent prototype |
| [Agri Drone](https://github.com/Dhureen-07/Agri-drone) | Collaborated on an agricultural drone application concept | Team software concept |
| [LIC Experiments](https://github.com/Dhureen-07/LIC-Experiments) | Simulated a common-source amplifier in LTspice using 180 nm CMOS | Independent DC, AC and transient analyses |
| [ML Best Repos](https://github.com/Dhureen-07/ml-best-repos) | Curated third-party ML resources by topic | Independent learning collection |
| BatchUp Glassflow | Developed student-facing screens and navigation | Independent interface study, private source |
| Carvel | Contributed frontend, database work and selected ML components | Team contribution |
| Solar monitoring | Designed a low-cost ESP32 sensing concept for Team BLADE | Parivarthan 2026 concept |

The **Cognitive Urban Digital Twin** is presented separately as a research proposal. The interactive city is a small explanatory model with no live infrastructure data or validated forecasts.

## Interactive studies

| Section | Try this | What it demonstrates |
| --- | --- | --- |
| [Project index](https://dhureen-p.workspace-068979.chatgpt.site/#work) | Open a case study, then select **Explored** | A resettable, device-local record of the projects you have read |
| [Urban digital twin](https://dhureen-p.workspace-068979.chatgpt.site/#lab) | Switch between normal operation, power loss and flooding | How a dependency between power and drainage can affect transport |
| [Material study](https://dhureen-p.workspace-068979.chatgpt.site/#study) | Rotate the knot and compare Ember, Cobalt and Citrine | How curvature, reflections and an inlay affect perceived depth |
| [Skills](https://dhureen-p.workspace-068979.chatgpt.site/#skills) | Pick one of six disciplines | The projects and courses behind each skill |
| [Credentials](https://dhureen-p.workspace-068979.chatgpt.site/#archive) | Expand the archive and inspect a record | Twelve course, simulation, assessment and participation records with issuer context and verification where available |
| [About](https://dhureen-p.workspace-068979.chatgpt.site/#about) | Expand education, leadership or interests | My ECE background and community work in Mysuru |

## Running the source

The site is static HTML, CSS and JavaScript. The repository includes the fonts, artwork and graphics fallbacks. It needs no build step, package installation, database or API keys to run.

```bash
git clone https://github.com/Dhureen-07/becoming.git
cd becoming
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open [the local site](http://127.0.0.1:8080/). Press Ctrl+C to stop the server. Only the contents of [dist](dist/) are intended for web hosting.

### Release checks

Use Node.js 20 or later from the repository root.

```bash
node tools/check.mjs
```

The check validates JavaScript syntax, chapter order, internal links, local assets, metadata, nine credential images and 105 additional rotation frames. It also checks that temporary test files stay outside the release. The [manual checklist](docs/MAINTENANCE.md#release-checklist) covers interactions and visual review.

## Architecture

| Path | Responsibility |
| --- | --- |
| [dist/index.html](dist/index.html) | Page structure, headings, featured scenes, navigation, social preview and structured data |
| [dist/style.css](dist/style.css) | Variable type, responsive crops, glass controls, scroll timelines and motion preferences |
| [dist/exhibit.js](dist/exhibit.js) | Camera interpolation, perspective projection, aperture, scene selection and keyboard focus |
| [dist/app.js](dist/app.js) | Project records, skill mapping, dialogs, local progress, city scenarios and optional sound |
| [dist/form.js](dist/form.js) | Parametric geometry, WebGL 2 shaders, adaptive rendering and fallback rotation |
| [dist/assets](dist/assets/) | WebP scenes, credential previews, font licences, social artwork and sculpture frames |
| [tools](tools/) | Release checks and optional offline rendering scripts |
| [Maintenance](docs/MAINTENANCE.md) | Editing content, regenerating assets, validation and rollback |

### How the scroll sequence works

The browser owns scrolling. A sticky viewport maps four viewport lengths to the entrance and three project scenes. The camera follows native scroll position with time-based damping. A circular mask opens at the portal’s measured centre. Independently projected embers, foreground walls and a moving text layer give the entrance depth. Each subsequent frame advances through CSS perspective.

The animation loop stops when the camera and pointer settle. Inactive scenes are inert, so hidden buttons stay out of the tab order. Reduced motion and short screens use a linear sequence. **Work** and the keyboard skip link go straight to the index.

### How the sculpture works

An intersection observer starts the study near the viewport. On larger displays with WebGL 2 available, the page builds a parametric trefoil from a moving cross section along a closed curve. The shader approximates studio reflections and self-shadowing using samples along that curve. Dragging changes the view. During interaction the renderer adjusts its resolution if frames become slow, then stops requesting frames when the pose settles.

On phones up to 600 CSS pixels wide, in reduced-motion or data-saving mode, and where WebGL is unavailable, a turntable uses 36 angles per finish. Each finish has a full-size starting image and 35 additional frames loaded as the visitor turns the sculpture. The first visit does not download the entire sequence.

### Input, motion and privacy

- **Pointer or touch** — drag the sculpture, inspect a project, or select a skill. Vertical swipes still scroll the page.
- **Keyboard** — use Tab to move between controls, arrow keys to rotate, Home to reset, and Escape to close dialogs.
- **Reduced motion** — native scrolling, static chapter layouts and manual sculpture controls remain available.
- **Sound** — off by default. The waveform control starts a locally synthesised ambient chord.
- **Progress** — only visited project indices are stored under `dp.explored.v1` in local storage. Reset them in the discovery log. Storage failures leave the page usable.
- **Contact and résumé** — the public source directs visitors to the live site for these actions. Only the served dist directory belongs in the deployment.

## Publishing and version history

The **[live preview](https://dhureen-p.workspace-068979.chatgpt.site/)** and the GitHub About link point to the same production address. Publishing a revision of the same ChatGPT Site updates what visitors see at that address. A saved draft remains private until published.

A daily ChatGPT task checks for successfully published Site revisions and explicit GitHub release requests. Ordinary commits stay in GitHub. Read the [release procedure](DEPLOYMENT.md) before requesting a publication. The original Site retains the personal résumé and direct email bindings. The public checkout links to those live actions.

[Release checklist](docs/MAINTENANCE.md#release-checklist) · [Contribution guide](docs/CONTRIBUTING.md)

## Credits and reuse

The portfolio uses custom geometry, shaders, line studies and an isometric city. The atmospheric landscapes and chapter illustrations were created with generative AI for this site. [Archivo](dist/assets/archivo.txt) and [Manrope](dist/assets/manrope.txt) ship with their SIL Open Font Licences. The personal identity, credentials, issuer marks and project materials belong to their respective owners. Please replace personal material before adapting the design.

[GitHub profile](https://github.com/Dhureen-07) · [LinkedIn](https://www.linkedin.com/in/dhureen-p-447679315/) · [Contact](https://dhureen-p.workspace-068979.chatgpt.site/#contact)
