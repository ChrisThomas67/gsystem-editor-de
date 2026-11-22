# G-System Editor – international edition

*Deutsch: siehe [README.de.md](README.de.md).*

**Manual:** [docs/MANUAL.md](docs/MANUAL.md) · **Anleitung:** [docs/ANLEITUNG.md](docs/ANLEITUNG.md)

A free editor and librarian for the **TC Electronic G-System**, replacing the unmaintained Vyzor editor (Psicraft, 2009). It runs on **macOS**, **Windows**, **Linux** (Electron) and **Android** (Capacitor).

This edition is based on **[davidavalanches/gsystem-editor](https://github.com/davidavalanches/gsystem-editor)** (version 1.0.5) and, like the original, is licensed under the **GNU GPL 3.0** (see `LICENSE`). The original description (French) is in `README.fr.md`. According to the original, the project contains no Vyzor code; the data format was worked out from SysEx dumps, bank files and the TC manual.

## What this edition adds

- **Multilingual interface**: English and German. The editor starts in the system language; switch it in the ⋮ menu → “Language…”. Terms printed on the G-System itself (Store, Live, Boost, Routing, effect and parameter names) stay as on the unit.
- **Modern design** in the colours of the three G-System editions: **Silver**, **Red** and **Black**. Each G-System can have its own colour; the editor switches to it when that unit connects.
- **Automatic port detection**: on Connect the editor tries every MIDI port until a G-System answers (USB or a MIDI interface), and remembers it.
- **Installers**: macOS `.dmg` (Apple Silicon and Intel), Windows setup `.exe` and portable `.exe`, built by the included GitHub workflow.
- Desktop window opens maximised instead of full screen; ad-hoc signing with the built-in `codesign` on a Mac.

## Features

- **Banks**: read all 40 banks × 5 presets, search, rename, copy, swap, clear, write-protect; undo/redo
- **Preset editor**: the 8 effect blocks with all parameters from the G-System manual, loops 1–4, insert, relay, boost, routing, tempo, pedal/encoder assignments
- **Live**: hear every change at once in the unit’s working memory, without storing
- **Store**: write to the G-System and read back to verify; presets changed offline wait in the “Store (n)” list
- **Several G-Systems**: one workspace per unit (recognised by its SysEx ID), copy presets and banks between units
- **Settings & switches**: read, change and send the global settings and footswitch functions
- **Files**: open, import and export Vyzor banks (`.sqs`) and SysEx (`.syx`)

## Web version (iPad, iPhone, Android, browser)

The workflow `.github/workflows/pages.yml` publishes the editor on GitHub Pages (one-time: Settings → Pages → Source: “GitHub Actions”). Open the address `https://<user>.github.io/<repository>/`:

- **iPad / iPhone**: Safari has no Web MIDI; open the address in a Web MIDI browser such as **MIDIWeb Browser** (free, iOS 17.6 or later) and connect the G-System over USB or a Bluetooth MIDI adapter on its MIDI IN/OUT sockets.
- **Android / desktop**: Chrome or Edge.

## Run and build on a Mac

Requires **Node.js 22** or later (<https://nodejs.org>).

```bash
npm install            # once
npm run desktop        # start the app
npm run dist:mac       # build → release/G-System Editor-<version>-arm64.dmg (Apple Silicon) and -<version>.dmg (Intel)
```

The app is not notarised by Apple: on first launch, **right-click → Open**. If macOS says the app is “damaged” (only for downloaded files):

```bash
xattr -cr "/Applications/G-System Editor.app"
```

## Windows installer

Easiest through GitHub: **Actions → “Build installers” → Run workflow**; after about 10 minutes the `.dmg` and `.exe` files are under **Artifacts**. On a Windows PC: `npm install` and `npm run dist:win`. The `.exe` is not signed: SmartScreen → **More info → Run anyway**. On Windows a MIDI port can be used by one program at a time.

## Connecting

- **USB**: the G-System is a driverless USB MIDI device. Plug it in directly (no hub) and click Connect.
- **MIDI sockets**: through a MIDI interface: G-System MIDI OUT → interface IN, interface OUT → G-System MIDI IN.
- The **SysEx ID** in the MIDI view must match the unit (Global › MIDI › SysEx ID, default 1). Two G-Systems need different IDs. For preset recall from the editor, **Prg. Change In** must be On.
- If the G-System doesn’t appear on a Mac: check Audio MIDI Setup → Window → MIDI Studio; remove old TC drivers from `/Library/Audio/MIDI Drivers` and restart.

**Before the first Store:** read all banks and save them with ⋮ → “Export all banks (.syx)”.

## Translating

Texts are written in English in the source as ``tr`...` ``. A language is a table in `web/src/i18n/` (see `de.ts`) plus an entry in `LANGUAGES` in `web/src/i18n.ts`.

## Development

```bash
npm run dev     # web version with Vite, open in Chrome
npm test        # tests (vitest)
npm run build   # type check + production build to dist/
```

**GPL note:** if you pass the installers on, the source must be included or linked (e.g. this repository).
