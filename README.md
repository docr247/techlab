# MTE 3123 Microcontrollers: course site

The student site for **MTE 3123: Microcontrollers** (Higher Colleges of Technology), from Ravi's Tech Lab.

Live site: https://docr247.github.io/techlab/

The site lists every lesson by course learning outcome (CLO 1 to CLO 5). Each lesson has its slides, self-check tutorial and lab sheet as PDFs, plus links to its videos. Students can also pick a week (1 to 15) to see only that week's work, and share a link to it, for example `?week=10`.

Only student material is published here. Tutorial answer keys stay in Blackboard's hidden Instructor Resources folder.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | The course page |
| `assets/site.css`, `assets/site.js` | Page style and the script that builds the lesson list |
| `data/course.js` | All course content: CLOs, lessons, files, videos and animations |
| `materials/<lesson-id>/` | Student PDFs for each lesson (`l1` to `l29`, `m1` to `m6`, `lab1` to `lab5`) |
| `sims/<slug>/index.html` | Built, self-contained animations |
| `sims-src/<slug>/index.html` | Editable source of each animation |
| `tools/` | Shared animation library, template and build script |
| `older/` | Earlier versions of pages, kept for reference |

## Show an animation in a lesson

Animations are listed under `animations` in `data/course.js`. Both current ones are hidden, so they don't appear on the page, although their URLs still work.

```js
{ "id": "avr-gpio-registers", "title": "From C code to pin: AVR GPIO registers",
  "href": "sims/avr-gpio-registers/", "lessons": ["l23"], "hidden": true }
```

To show it, set `"hidden": false` and list the lesson ids it belongs to in `lessons`. A "Try the animation" link then appears in each of those lessons. One animation can sit in several lessons.

To add a new animation, build it into `sims/<slug>/`, then add an entry like the one above.

```bash
python3 tools/build.py sims-src/<slug>/index.html sims/<slug>/index.html
```

## Build a new animation

Course animations use a shared page frame, so each one is a single fragment file:

```bash
python3 tools/course_sim.py <slug>              # sims-src/<slug>/frag.html → sims/<slug>/index.html
python3 tools/test_sim.py <slug>                # headless check at desktop and phone sizes (needs a local server on :8765)
python3 tools/register_sim.py <slug> "<title>" l22 l23   # attach it to lessons on the course page
```

The fragment holds the title, the lesson for the back link, the learning objectives, the key numbers and the script. See any folder in `sims-src/` for an example.

## Update a lesson

Replace the PDF in `materials/<lesson-id>/` with a file of the same name, or edit the lesson's `files`, `videos` or `outcome` in `data/course.js`.

## Publish

Settings → Pages → Deploy from a branch → `main` / root.

Designed by Dr Ravi Suppiah.
