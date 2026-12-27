# BECOMING · Dhureen P

**[Open the live 3D portfolio](https://dhureen-07.github.io/becoming/)**  ·  [Projects](https://dhureen-07.github.io/becoming/#work)  ·  [Credentials](https://dhureen-07.github.io/becoming/#archive)  ·  [Recruiter view & résumé](https://dhureen-p.workspace-068979.chatgpt.site/#recruiter)  ·  [LinkedIn](https://www.linkedin.com/in/dhureen-p-447679315/)

[![BECOMING in Obsidian mode, showing the woven 3D knot beside Dhureen’s introduction. Open the interactive portfolio.](https://raw.githubusercontent.com/Dhureen-07/becoming/review/tactile-studio/docs/motion/intro1440.webp)](https://dhureen-07.github.io/becoming/)

I’m Dhureen, an Electronics and Communication Engineering student at the National Institute of Engineering, Mysuru. I’m looking for internships in **applied AI and software engineering**. I work on problems that cross disciplines, from reading handwritten Kannada reports to designing a virtual library and simulating low-power electronics.

## Selected projects

| Project | What I worked on | Evidence |
| --- | --- | --- |
| **KAAVAL** | Handwriting recognition, Kannada–English translation and retrieval for a draft that a person can review. | [AI workflow prototype](https://github.com/Dhureen-07/KAAVAL) |
| **The Living Library** | A first-person WebGL library where readers can browse shelves and inspect books without knowing a title. | [Live demo](https://dhureen-07.github.io/living-library-preview/) · [Source](https://github.com/Dhureen-07/living-library-preview) |
| **BatchUp** | Study, mentorship and career flows for students, built with React and TypeScript. | [Application prototype](https://github.com/Dhureen-07/Batchup) |
| **LIC Experiments** | DC, AC and transient analysis of a 180 nm CMOS amplifier under a power constraint. | [LTspice simulations](https://github.com/Dhureen-07/LIC-Experiments) |

[Browse all nine projects](https://dhureen-07.github.io/becoming/#work) for individual contributions, team roles and project status.

## Explore the exhibition

- **Follow the thread** to separate the report layers, pull a book from the shelf and trace a circuit signal.
- **Press Ctrl K or ⌘ K** to find a project, skill or credential. Use the lighting control to switch between Ivory, Obsidian and your system preference.
- **Open the [credential gallery](https://dhureen-07.github.io/becoming/#archive)** to inspect 12 records. Featured work includes a successful Karnataka State Police Datathon submission, Tata’s GenAI analytics simulation and IIT Bombay’s IoT course.
- **Ask BECOMING** about a project or qualification. The GitHub Pages version searches public portfolio records locally and links to its sources.

[Phone layout](https://github.com/Dhureen-07/becoming/blob/review/tactile-studio/docs/motion/intro390.webp) · [Gallery walkthrough](https://github.com/Dhureen-07/becoming/blob/review/tactile-studio/docs/atelier/interaction.webp) · [Contact me](https://dhureen-07.github.io/becoming/#contact)

## Repository guide

| Location | Purpose |
| --- | --- |
| [Preview source](https://github.com/Dhureen-07/becoming/tree/review/tactile-studio) | Current exhibition, documentation and tests |
| [dist/](https://github.com/Dhureen-07/becoming/tree/review/tactile-studio/dist) | Browser files, local fonts, 3D renderer and reviewed images |
| [tools/](https://github.com/Dhureen-07/becoming/tree/review/tactile-studio/tools) | Preview server, editable 3D source, export checks and browser tests |
| [docs/](https://github.com/Dhureen-07/becoming/tree/review/tactile-studio/docs) | Screenshots, maintenance instructions and design history |
| [gh-pages](https://github.com/Dhureen-07/becoming/tree/gh-pages) | Static snapshot served by GitHub Pages |
| [main](https://github.com/Dhureen-07/becoming/tree/main) | Repository landing page and earlier published source |

## Run the preview locally

Use Node.js 20 or newer. The static preview needs no package installation or API key.

```sh
git clone --branch review/tactile-studio https://github.com/Dhureen-07/becoming.git
cd becoming
node tools/check.mjs
node tools/preview.mjs
```

Open [localhost on port 8198](http://127.0.0.1:8198/). The browser uses WebGL when available and falls back to rendered images. Reduced motion keeps the projects accessible without the camera tour.

<details>
<summary>Engineering notes and verification</summary>

- [Project status](https://github.com/Dhureen-07/becoming/blob/review/tactile-studio/PROJECT_STATUS.md) · [Motion and device checks](https://github.com/Dhureen-07/becoming/blob/review/tactile-studio/MOTION_REVIEW.md)
- [Design system](https://github.com/Dhureen-07/becoming/blob/review/tactile-studio/DESIGN_SYSTEM.md) · [Assistant architecture](https://github.com/Dhureen-07/becoming/blob/review/tactile-studio/AI_ARCHITECTURE.md)
- [Maintenance](https://github.com/Dhureen-07/becoming/blob/review/tactile-studio/docs/MAINTENANCE.md) · [Publication and rollback](https://github.com/Dhureen-07/becoming/blob/review/tactile-studio/DEPLOYMENT.md)

The Pages snapshot comes from the reviewed `dist/` tree. Updates to the review branch do not automatically replace it. The [original hosted portfolio](https://dhureen-p.workspace-068979.chatgpt.site/) is maintained separately.

</details>

## Credits

The site combines custom geometry, shaders and line studies with AI-assisted landscape and chapter illustrations. Font licences are included for [Archivo](dist/assets/archivo.txt), [Manrope](dist/assets/manrope.txt) and [Bricolage Grotesque](https://github.com/Dhureen-07/becoming/blob/review/tactile-studio/dist/assets/bricolage.txt). Personal materials, certificates and issuer marks belong to their respective owners.
