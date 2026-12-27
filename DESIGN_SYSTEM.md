# Art direction and interaction

## Current review · Ivory and Obsidian

Load dist/theme.js before CSS and dist/atelier.css after paper.css. Ivory uses #faf7ef porcelain, #e6ded1 limestone and #89592e bronze. Obsidian uses #151619 graphite, #232428 smoked panels and #eac389 champagne. Use variable Bricolage for titles and Manrope for reading. Never change text or images within an issued certificate. Limit the wall to three columns and keep the phone order linear. See [Current Atelier review](ATELIER.md). Earlier rules below are historical.


## Gallery review overrides

Use Bricolage Grotesque for display and Manrope for reading. Paper #fff6df, ink #281c23 and a warm apricot action sit on lavender, amber, mint and clay. A stitched rim identifies navigation. Frost only small surfaces. Keep captions numbered, case access separate from inspection and the key light above left. The illustrated gate and earlier dark visual rules below describe earlier versions. The active origin is now the center of the niche. Keep paper.css after style.css.

The first frame pairs oversized warm-white lettering with the scale of a solitary figure facing a glowing circular opening. The architectural walls frame the name. A visitor can understand the identity and career focus before moving.

## Visual tokens

| Element | Baseline | Check |
| --- | --- | --- |
| Display | Archivo variable, hero weight 745, width 98%, tracking −0.068em, size min(13.75vw, 24svh) on desktop | Name stays on one line and clear of the portal |
| Reading | Manrope variable, base 16px, line height 1.55 | Body copy stays legible over artwork |
| Technical labels | Courier New with monospace fallback | Use sparingly for category and status |
| Ink, paper and accent | #151512, #f4f1eb, #fa5010 | Preserve contrast and visible focus |
| Stage | #080706 and #fffaf1 | Keep the cinematic dark-to-light transition |
| Page gutter | 5.25vw baseline | Preserve breathing room at narrow widths |

Use frost and thin highlights for navigation and controls. Keep editorial areas solid. Chrome belongs to the knot. Ember, Cobalt and Citrine show how a reflective surface changes with its inlay. Future experiments with liquid glass, dispersion, bevels and refraction must justify GPU cost and preserve readability. For type experiments compare Space Grotesk, Syne, Satoshi, Neue Montreal and the current pair on identical layouts. Verify licensing before adding font files.

## Motion and assets

The stage is sticky for four viewport lengths. The portal centre is 49.65% across and 69.6% down the source plate. Radius is 14.25% of plate width. The camera uses time-based easing and a circular clip. The 96 projected embers have independent depths. Reduced motion and short screens get linear chapters. The bottom controls allow direct scene changes.

- artwork/portal.png supplies gate.webp and the social cover. artwork/chapters.png contains three equal horizontal scenes in reading order. artwork/ridges.png supplies the landscape study.
- The sculpture is procedural. Its mesh and shaders live in dist/form.js. Each finish has a primary still and 35 additional rotation frames. No external model loader is needed.
- Keep the image layer separate from text and keyboard controls. Images are illustrations, never evidence of an actual fabrication or operational deployment.

## Reference index

| Reference | Design question |
| --- | --- |
| [Tracewood](https://www.aura.build/templates/tracewood) | Can depth remain coherent in reverse? |
| [Veloce Privé](https://www.aura.build/templates/veloce-prive) | How much space does an exhibit need? |
| [Pocket Quest](https://www.aura.build/templates/pocket-quest) | Can exploration feel rewarding without gating content? |
| [Oddloop](https://www.aura.build/templates/oddloop) | Where can composition surprise the viewer? |
| [Vanta Digital Atelier](https://www.aura.build/templates/vanta-digital-atelier) | How do materials and typography reinforce each other? |
| [Umbra](https://www.aura.build/templates/umbra-multipage-template) | Is the hierarchy clear between chapters? |
| [Kerrline Prism 48](https://www.aura.build/templates/kerrline-prism-48) | Where does light help direct attention? |
| [ITom](https://itomdev.com/) and [Lusion](https://lusion.co/) | Can motion explain a technical idea? |
| [Bruno Simon](https://bruno-simon.com/) and [Active Theory](https://activetheory.net/) | How does the visitor control the experience? |
| [Vision Pro](https://www.apple.com/apple-vision-pro/) | Spatial presentation only. Typography is excluded. |
| [Awwwards](https://www.awwwards.com/) and [CSS Design Awards](https://www.cssdesignawards.com/) | Compare craft, usability and performance. |

These links are references supplied for the project. Keep compositions and assets original.

## Review branch

The aperture is an array of 108 projected brass vanes. The camera and pointer change their depth and angle. Keep the silhouette unobstructed and the rim clear of the name and scroll cue. The name uses Archivo at weight 690 with a warm ivory highlight. Manrope remains the reading face. The chapter diagrams carry the same line motif into the case previews, personal interests and one orbit per visited project. The original WebGL study and its offline turns remain paired.

All seven Aura entries were reachable, with some previews limited to opening frames or loading screens. ITom, Lusion and Active Theory could only be inspected partially. Bruno Simon, Awwwards and CSS Design Awards offered additional examples of orientation cues, optional interaction and typographic hierarchy. No reference assets were imported.
