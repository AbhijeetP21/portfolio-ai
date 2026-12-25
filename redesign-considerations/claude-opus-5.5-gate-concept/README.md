# Gate · Portfolio redesign by Claude Opus 5.5

**Built by Claude Opus 5.5** (model ID `claude-opus-5-5`), working in Claude Code on 24 December 2026, at Abhijeet's request. It uses two Claude Code skills: `design-taste-frontend` (Taste Skill 2.6) for layout, type and checks, and `scenic-footer` for the footer scene.

The opening shows a sales rep's question beside the SQL that actually runs, with the safety gate as the seam between them. The headline sits at that seam: "I make LLMs safe to run on real data." The footer closes the page with a canal lock, a gate that lets a boat through only when it's safe.

This is a design study for [AbhijeetP21/portfolio-ai](https://github.com/AbhijeetP21/portfolio-ai). It is a standalone static page. It is not a patch to the Next.js app, and the running site does not import these files.

## Design decisions

- **Lead with the work, not a slogan.** A visitor sees what Abhijeet builds before they read about him. "Try another question" cycles three samples. The third is a `DELETE`, which is stopped at the gate.
- **Explain the Paxel AI system in order:** a labelled diagram of the question's path, then the six gate checks, each with a small example, then the eval numbers at a much larger scale.
- **Keep experience short and expandable.** Each role shows one line, and "More detail" opens the full bullets.
- **Set the second project at a different distance from the first,** then list the rest by name.
- **Take colours from the setting:** a dark terminal for the opening, warm paper for reading, and the red of the Great Salt Lake's north arm as the one accent. Light and dark mode both work, and the footer scene changes with them.
- **Draw the footer as an SVG in the page's own ink:** a canal lock with a boat waiting, a red signal, and the Wasatch range in the distance.

## Screenshots

Captured at 1440 px and 390 px with the skill's `shoot.mjs`. The full-page captures are in this folder too.

### Opening

| Desktop · 1440 px | Mobile · 390 px |
| --- | --- |
| ![Opening desktop](screenshots/01-opening-desktop.jpg) | ![Opening mobile](screenshots/01-opening-mobile.jpg) |

### How a question becomes an answer

| Desktop · 1440 px | Mobile · 390 px |
| --- | --- |
| ![Paxel diagram desktop](screenshots/02-paxel-diagram-desktop.jpg) | ![Paxel diagram mobile](screenshots/02-paxel-diagram-mobile.jpg) |

### Six gate checks

| Desktop · 1440 px | Mobile · 390 px |
| --- | --- |
| ![Safety gate desktop](screenshots/03-safety-gate-desktop.jpg) | ![Safety gate mobile](screenshots/03-safety-gate-mobile.jpg) |

### Evals, experience, projects, research, contact

![Evals](screenshots/04-evals-desktop.jpg)
![Experience](screenshots/05-experience-desktop.jpg)
![Projects](screenshots/06-projects-desktop.jpg)
![Research](screenshots/07-research-desktop.jpg)
![Contact](screenshots/08-contact-desktop.jpg)

### Footer

| Light | Dark | Mobile |
| --- | --- | --- |
| ![Footer light](screenshots/09-footer-desktop-light.jpg) | ![Footer dark](screenshots/09-footer-desktop-dark.jpg) | ![Footer mobile](screenshots/09-footer-mobile-light.jpg) |

### Full pages

- [Desktop, light](screenshots/full-page-desktop-light.jpg) · [Desktop, dark](screenshots/full-page-desktop-dark.jpg)
- [Mobile, light](screenshots/full-page-mobile-light.jpg) · [Mobile, dark](screenshots/full-page-mobile-dark.jpg)

## Review before adopting

- **Availability.** "Open to SWE, AI and security roles across the US" is copied from the live site, but the page also says Abhijeet works at Paxel AI. Keep one of the two.
- **Sample SQL.** The questions, SQL, view names and the account "Cedar Ridge Medical" are made up to illustrate the design. They are labelled as illustrations on the page. Check that they describe the real system fairly and reveal nothing about it.
- **Figures.** Every number comes from the live site's experience text (for example ~90% across 270 graded turns, 98.6% cache hits, 17 views). Check them again before publishing.
- **Project images** load from abhijeetpachpute.com, so they need a connection. Copy them locally when porting.
- **Checker notes left as they are.** Taste Skill's `look.mjs` still says the opening has six small text groups. Those are the demo's own parts, so they stay.

## Run the concept locally

You need Node.js 18 or later. Nothing to install.

```sh
node site/serve.mjs
```

Then open http://127.0.0.1:4173. Add `?theme=light` or `?theme=dark` to the address to force a theme.

## Files

| Path | What it is |
| --- | --- |
| `site/index.html` | The page, with the diagrams and the footer scene as inline SVG |
| `site/site.css` | Layout, colour tokens, light and dark mode |
| `site/site.js` | Question switcher, quote rotation, copy email, theme toggle |
| `site/font.css`, `site/OFL.txt` | Instrument Sans, embedded, under the SIL Open Font License |
| `site/menu.css`, `site/menu.js` | Taste Skill's menu, which folds into a disclosure on phones |
| `site/button.css` | Taste Skill's "letter" button for "Email me" |
| `site/serve.mjs` | A tiny static server for local preview only |
| `screenshots/` | Section and full-page captures, light and dark |

## Credits

Design, code, copy and footer illustration: Claude Opus 5.5 (Anthropic), directed by Abhijeet Pachpute. Instrument Sans is © 2022 The Instrument Sans Project Authors, under the SIL Open Font License 1.1 (see `site/OFL.txt`). The `scenic-footer` skill's rules come from patterns in Yasir Ahmad Noori's "17 footers" post. None of his artwork is used.
