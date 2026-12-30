# Persephone Biosciences

[Open the presentation](https://persephone-biosciences.joshmcqueen.chatgpt.site/) · [Preview the phone layouts](https://persephone-biosciences.joshmcqueen.chatgpt.site/layout.html) · [Build an offline copy](#present-offline)

An interactive edition of Persephone Biosciences’ November 2026 seed extension deck. It brings the 23 source slides into **17 scenes across nine chapters**. A presenter can follow the story in order or open the evidence, assumptions and source material behind a particular figure.

[![Persephone Biosciences opening scene with a blue flower and the title “Bringing the gut microbiome back into bloom.”](docs/opening.jpg)](https://persephone-biosciences.joshmcqueen.chatgpt.site/)

For a short tour, [magnify a microbe](https://persephone-biosciences.joshmcqueen.chatgpt.site/#biome), [open a Bloom packet](https://persephone-biosciences.joshmcqueen.chatgpt.site/#packet), then [select the gross margin figure](https://persephone-biosciences.joshmcqueen.chatgpt.site/#forecast) to explore how a dollar of projected revenue splits between cost and gross profit.

## Run locally

Use Node.js 22 or newer, npm and a modern browser with JavaScript enabled. The lockfile pins Three.js for rendering, esbuild for packaging and Playwright for browser tests. No API keys, database, account or source PDF are required.

```sh
git clone https://github.com/joshmcqueen/persephone-biosciences.git
cd persephone-biosciences
npm ci
npm start
```

Open [the local presentation](http://127.0.0.1:4317/) or [the phone preview](http://127.0.0.1:4317/layout.html). The preview embeds the same presentation at 390 × 844 or 844 × 390 CSS pixels. Switch orientation to check how a selection or open detail behaves.

`npm start` builds once and serves `dist/` on the loopback interface. After editing a file, run `npm run build` in a second terminal and refresh the page. Stop the server with Ctrl+C. If port 4317 is in use, run `npm run build` followed by `npx esbuild --servedir=dist --serve=127.0.0.1:4318`.

## Present offline

```sh
npm run offline
```

Open **`release/Persephone-Interactive.html`** directly in a browser. Copy that one file to the presentation computer. It includes the scenes, JavaScript, styles, fonts, images, sound effects and third-party notices. The opening scene loads by default. For a demonstration that starts inside the packet, append `#packet` to the file URL.

Build the file before going offline. Linked papers, interviews and professional profiles still need internet access. If a mail client or file preview blocks scripts, save the HTML file and open it in a browser. The repository’s root `index.html` is a build template and needs the build step.

## Controls

| To do this | Use |
| --- | --- |
| Move through the story | Left and right arrow keys, footer arrows or a horizontal swipe across the scene |
| Read a long scene | Scroll vertically or select **More below**. Up, Down, Page Up, Page Down and Space scroll first when there is more to read. |
| Jump to a scene | Select **Chapters**, the current scene number or a segment of the desktop progress bar. |
| Return to the opening | Select the wordmark or press Home. End jumps to the appendix. |
| Inspect a figure or source | Select a detail button. Escape or the close button returns to the scene. |
| Adjust a slider or change tabs | Focus the control and use its arrow keys. The scene stays in place. |
| Share a position | Copy the URL with its scene fragment. Browser Back and Forward revisit scenes. |
| Control playback | Use the separate sound, motion and full-screen controls in the header. Full screen depends on browser support. |

Sound starts off. Enabling it loads five local WAV recordings used for nine short cues. Navigation stays quiet and there is no background track. Motion follows the system’s reduced-motion setting on entry. With motion paused or WebGL 2 unavailable, **Show packet** and **See inside** switch between still views.

## Scene guide

The scene links open the published edition. The fragments also work with the local server and standalone file. The last column maps each scene back to the November 2026 v2 source slides.

| Chapter | Scene | What to explore | Slides |
| --- | --- | --- | --- |
| 1 · The founders | [01 · In bloom](https://persephone-biosciences.joshmcqueen.chatgpt.site/#opening) | Select **Begin the story** for the flower reveal. | 1 |
| | [02 · Origins](https://persephone-biosciences.joshmcqueen.chatgpt.site/#founders) | Read about the founders, investors and research partners. | 2 |
| 2 · The discovery | [03 · My Baby Biome](https://persephone-biosciences.joshmcqueen.chatgpt.site/#biome) | Switch organism groups, magnify the illustration or open the cohort and category sources. | 3, 23 |
| 3 · The formulation | [04 · Strain selection](https://persephone-biosciences.joshmcqueen.chatgpt.site/#platform) | Select each group and inspect the full network diagram. | 5–6 |
| 4 · Bloom & Thrive | [05 · The two formulas](https://persephone-biosciences.joshmcqueen.chatgpt.site/#products) | Switch cartons and open the seven-brand comparison. | 4, 7 |
| | [06 · Inside the packet](https://persephone-biosciences.joshmcqueen.chatgpt.site/#packet) | Replay the pour or open **How it works** for the illustrated blend. | 8 |
| 5 · The evidence | [07 · ARTEMIS](https://persephone-biosciences.joshmcqueen.chatgpt.site/#artemis) | Read the trial design and the endpoints behind the two dishes. | 9 |
| | [08 · One infant](https://persephone-biosciences.joshmcqueen.chatgpt.site/#infant) | Compare two samples, highlight groups and inspect the original charts. | 9 |
| | [09 · Parent survey](https://persephone-biosciences.joshmcqueen.chatgpt.site/#survey) | Open all eight survey results, including the infant-only questions. | 10 |
| | [10 · Personal stories](https://persephone-biosciences.joshmcqueen.chatgpt.site/#voices) | Read the clinician endorsement and five parent accounts. | 11–12 |
| 6 · Routes to market | [11 · Subscriptions](https://persephone-biosciences.joshmcqueen.chatgpt.site/#demand) | Compare the waitlist, first-time buyers and subscribers at month three. | 13 |
| | [12 · Sales & partners](https://persephone-biosciences.joshmcqueen.chatgpt.site/#channels) | Explore direct sales, retail plans and research partnerships. | 14–15 |
| 7 · The outlook | [13 · Revenue](https://persephone-biosciences.joshmcqueen.chatgpt.site/#forecast) | Select a year and move the gross margin slider. | 16 |
| | [14 · Market size](https://persephone-biosciences.joshmcqueen.chatgpt.site/#markets) | Select a flower to inspect a planning period and its categories. | 17 |
| 8 · The people | [15 · Team & advisors](https://persephone-biosciences.joshmcqueen.chatgpt.site/#people) | Choose a portrait or open the wider directory. | 18–19 |
| 9 · Contact & appendix | [16 · Contact](https://persephone-biosciences.joshmcqueen.chatgpt.site/#contact) | Find the company contact details. | 20 |
| | [17 · Further reading](https://persephone-biosciences.joshmcqueen.chatgpt.site/#appendix) | Browse research, press, interviews and dated company updates. | 21–22 |

## Editing the presentation

The content is stored in JavaScript modules. The November 2026 figures are a dated snapshot. Preserve the distinction between study results, one infant’s samples, survey responses and testimonials. Keep forecasts and market estimates labeled with their dates and assumptions. The subscription graphics use different populations for first purchases and retention.

| Change | Start here |
| --- | --- |
| Chapter order, scene titles, dialogs and global controls | [src/app.js](src/app.js), [src/navigation.js](src/navigation.js), [index.html](index.html) |
| Scene copy, selections and detail buttons | [src/story.js](src/story.js), [src/details.js](src/details.js), [src/buttons.js](src/buttons.js) |
| Research views, captions and citations | [src/discovery.js](src/discovery.js), [src/dishes.js](src/dishes.js), [src/lens.js](src/lens.js), [src/scienceDetails.js](src/scienceDetails.js) |
| Comparison, testimonials and further reading | [src/comparison.js](src/comparison.js), [src/voices.js](src/voices.js), [src/appendix.js](src/appendix.js) |
| Business figures and interactive charts | [src/business-data.js](src/business-data.js), [src/traction.js](src/traction.js), [src/charts.js](src/charts.js), [src/dollar.js](src/dollar.js) |
| Profiles and interviews | [src/people-data.js](src/people-data.js), [src/gallery.js](src/gallery.js) |
| Three.js scenes and animation timing | [src/world.js](src/world.js), [src/micro.js](src/micro.js), [src/packet.js](src/packet.js), [src/sachet.js](src/sachet.js) |
| Shared layout and responsive styling | [src/base.css](src/base.css), [src/scenes.css](src/scenes.css) and the feature stylesheets linked in [index.html](index.html) |
| Sound cues, loading and interruption | [src/sound.js](src/sound.js) and [public/sound](public/sound) |
| Packaging and file resolution | [build.mjs](build.mjs), [src/asset.js](src/asset.js), [src/offline.js](src/offline.js) |

**Adding a scene.** Register its stable ID, chapter number, title and optional dark theme in `src/app.js`. Add its markup and event bindings in `src/story.js` or a dedicated renderer. Register detail panels by key in `src/details.js`. The chapter menu, progress bar and URL navigation use the scene list. Update the browser test’s expected sequence and the guide above.

**Adding media.** Put runtime files directly in `public/brand/`, `public/images/`, `public/people/` or `public/sound/`. In JavaScript, use `asset('images/example.webp')` from `src/asset.js`. In CSS, use `url(../images/example.webp)`. Add any new file type or directory to the build’s allowlist. Both editions package all supported files from these directories, including unreferenced files. Keep drafts and private source material outside them.

## Verification

```sh
npm test
npx playwright install chromium
npm run test:browser
```

- `npm test` exercises sound opt-in, timing, interruption, mute and load failures with a simulated audio context, then builds both editions.
- `npm run test:browser` repeats those checks and launches headless Chromium. It loads the static build under a simulated subdirectory and opens the standalone HTML from disk. It exercises all scenes, selection controls, dialogs, images, the margin slider and the packet fallback with WebGL disabled. It also checks every scene at four phone sizes for clipped navigation, horizontal overflow and missing scroll cues. Unexpected outbound HTTP requests fail the test.
- Install Chromium once per Playwright version. To use an existing compatible browser instead, set `CHROMIUM_PATH` to its executable path.

Before presenting, try the opening transition, packet replay and sound on the target device. Check a long scene and an open dialog in both phone orientations. The automated browser run uses reduced motion and cannot confirm GPU rendering, speaker volume or external link availability.

## Static deployment

Run `npm run build` and publish **only the contents of `dist/`**. The build replaces that directory, combines styles in document order, bundles the main module and Three.js scene code separately, and copies the runtime media and license notices. Keep the generated paths together. The web edition uses relative URLs and hash navigation, so it can live under a subdirectory without route rewrites.

Serve JavaScript modules with a JavaScript MIME type. If the page is blank, check that the host serves `dist/index.html` and that requests for `src/app.js`, `src/world.js` and `src/edition.css` return their files. The standalone build writes to `release/` separately. A GitHub push does not redeploy the linked presentation.

## Credits and notices

The presentation uses Persephone Biosciences’ source material, product imagery and branding. The appendix links to publications, media and company announcements. Trademarks, photographs, quotations and other third-party content remain with their respective owners.

The presentation includes [Three.js under the MIT license](public/vendor/three-license.txt) and [Plus Jakarta Sans under the SIL Open Font License](public/brand/OFL.txt). Both notices travel with the static and standalone editions.
