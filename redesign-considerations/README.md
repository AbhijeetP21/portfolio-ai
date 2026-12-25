# Emerald · Portfolio redesign

The opening leads with Abhijeet’s name, current role and work samples. The emerald knot and the contour landscape use repeating lines to connect the introduction with the footer.

This is a design study for [AbhijeetP21/portfolio-ai at d0b3f26](https://github.com/AbhijeetP21/portfolio-ai/tree/d0b3f267f5a9efed5ff3c35b10bad97eb05c35f1). The running site does not import these files.

## Design decisions

- Pair a serif name with compact technical labels. Keep the résumé and featured work one click away.
- Set project results beside the evidence and preserve the benchmark qualifications.
- Stack the illustration below the actions on phones. Keep the contour landscape below the footer links in both themes.

## Screenshots

Open a screenshot to inspect it at full resolution.

### Introduction

| Desktop · 1440 px | Mobile · 390 px |
| --- | --- |
| ![Introduction desktop](screenshots/desktop.png) | ![Introduction mobile](screenshots/mobile.png) |

### Dark theme

| Desktop · 1440 px | Mobile · 390 px |
| --- | --- |
| ![Dark theme desktop](screenshots/desktop-dark.png) | ![Dark theme mobile](screenshots/mobile-dark.png) |

### Footer

| Desktop · 1440 px | Mobile · 390 px |
| --- | --- |
| ![Footer desktop](screenshots/desktop-footer.png) | ![Footer mobile](screenshots/mobile-footer.png) |

## Review before adopting

Compare the visual weight of the knot with the project list. Check the long name, credential row and contact actions at 320 px and at increased text sizes.

## Run the concept locally

Use a separate worktree so your current checkout stays intact. Run these commands from the repository root with Python 3, Git, Node.js and npm installed. The patch contains the changed source files. The original artwork is in [assets](assets/).

```sh
git worktree add --detach ../portfolio-ai-preview d0b3f267f5a9efed5ff3c35b10bad97eb05c35f1
python -c "import pathlib, subprocess; subprocess.run(['git', '-C', '../portfolio-ai-preview', 'apply', str(pathlib.Path('redesign-considerations/source.patch').resolve())], check=True)"
python -c "import shutil; shutil.copytree('redesign-considerations/assets', '../portfolio-ai-preview/public', dirs_exist_ok=True)"
cd ../portfolio-ai-preview
npm ci
npm run dev
```

Open the localhost address printed by Next.js. Run `npm run build` to check the production build.

## Other studies in this folder

- [Gate](claude-opus-5.5-gate-concept/), built by Claude Opus 5.5: a sales rep's question beside the SQL that runs, with a canal-lock footer. It is a standalone static page with its own screenshots.
