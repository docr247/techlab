# TechLab: Electronics & Embedded Systems Sims

Interactive teaching simulations from **Ravi's Tech Lab**.

Live site: https://docr247.github.io/techlab/ Each sim is one self-contained HTML file with no external libraries, so it works offline and on GitHub Pages.

| Sim | Topic | Page |
| --- | --- | --- |
| RC Charging & Discharging | Circuits | `sims/rc-charging/` |
| From C Code to Pin: AVR GPIO Registers | Microcontrollers (ATmega328P) | `sims/avr-gpio-registers/` |

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Landing page listing every sim |
| `sims/<slug>/index.html` | Built, self-contained sim (this is what gets served) |
| `sims-src/<slug>/index.html` | Editable source of each sim |
| `tools/sim-core.js` | Shared drawing and simulation library |
| `tools/template.html` | Starting skeleton for a new sim |
| `tools/build.py` | Inlines `sim-core.js` into a source page |

## Add or rebuild a sim

```bash
python3 tools/build.py sims-src/<slug>/index.html sims/<slug>/index.html
```

Then add a card for it in `index.html`.

## Embed a sim in another page

```html
<iframe src="/techlab/sims/rc-charging/" width="100%" height="900" style="border:0" loading="lazy" title="RC Charging & Discharging"></iframe>
```

## Publish

Settings → Pages → Deploy from a branch → `main` / root.
