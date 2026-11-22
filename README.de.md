# G-System Editor – internationale Fassung (Deutsch)

*English: see [README.md](README.md).*

**Anleitung:** [docs/ANLEITUNG.md](docs/ANLEITUNG.md) · **Manual:** [docs/MANUAL.md](docs/MANUAL.md)

Freier Editor und Librarian für das **TC Electronic G-System**. Er ersetzt den nicht mehr gepflegten Vyzor-Editor (Psicraft, 2009) und läuft auf **macOS**, **Windows**, **Linux** (Electron) und **Android** (Capacitor).

Diese Fassung basiert auf **[davidavalanches/gsystem-editor](https://github.com/davidavalanches/gsystem-editor)** (Version 1.0.5) und steht wie das Original unter der **GNU GPL 3.0** (siehe `LICENSE`). Die Originalbeschreibung (Französisch) liegt in `README.fr.md`. Laut Original enthält das Projekt keinen Code von Vyzor; das Datenformat wurde aus SysEx-Dumps, Bankdateien und dem TC-Handbuch ermittelt.

## Änderungen gegenüber dem Original

- Mehrsprachige Oberfläche: Deutsch und Englisch. Der Editor startet in der Sprache des Systems; umstellen über das Menü ⋮ → „Sprache …“. Weitere Sprachen lassen sich über eine Übersetzungstabelle ergänzen (`web/src/i18n/`).
- Modernes Design in den drei Gehäusefarben des G-Systems (Silber, Rot, Schwarz); jedes G-System kann seine eigene Farbe bekommen.
- Der Editor sucht beim Verbinden selbst den Port, an dem das G-System antwortet (USB oder MIDI-Interface).
- Installer: macOS als `.dmg` (Universal: Apple Silicon + Intel) und `.zip`, Windows als Setup-`.exe` (NSIS, deutsch) und portable `.exe`.
- macOS: Ad-hoc-Signatur beim Bauen auf dem Mac mit dem eingebauten `codesign` (kein `rcodesign` nötig).
- Desktop-Fenster startet maximiert statt im Vollbild.
- GitHub-Workflow `.github/workflows/build.yml`, der beide Installer automatisch baut.

## Funktionen (Kurzüberblick)

- **Bänke**: alle 40 Bänke × 5 Presets lesen, durchsuchen, umbenennen, kopieren, tauschen, leeren, schreibschützen; Rückgängig/Wiederholen
- **Preset-Editor**: 8 Effektblöcke (Filter, Comp, Mod, Pitch, Delay, Reverb, EQ, Gate) mit allen Parametern aus dem G-System-Handbuch, Loops 1–4, Insert, Relay, Boost, Routing, Tempo, Pedal-/Encoder-Zuweisungen (Modifiers)
- **Live**: jede Änderung sofort im Arbeitsspeicher des G-Systems hören, ohne zu speichern
- **Store**: ins G-System schreiben und zur Kontrolle zurücklesen; offline geänderte Presets warten in der Liste „Store (n)“
- **Global & Fußschalter**: globale Einstellungen und Schalterbelegung lesen, ändern, senden
- **Dateien**: Vyzor-Bänke (`.sqs`) und SysEx (`.syx`) öffnen, importieren, exportieren
- **Vergleich**: Preset mit gespeicherter Version oder anderem Platz vergleichen und Werte übernehmen

## Web-Version (iPad, iPhone, Android, Browser)

Der Workflow `.github/workflows/pages.yml` veröffentlicht den Editor auf GitHub Pages (einmalig: Settings → Pages → Source: „GitHub Actions“). Adresse: `https://<name>.github.io/<repository>/`

- **iPad / iPhone**: Safari kann kein Web MIDI; die Adresse in einem Web-MIDI-Browser wie **MIDIWeb Browser** öffnen (kostenlos, ab iOS 17.6) und das G-System per USB oder Bluetooth-MIDI-Adapter an MIDI IN/OUT verbinden.
- **Android / Computer**: Chrome oder Edge.

## Auf dem Mac starten und bauen

Voraussetzung: **Node.js 22** (LTS) von <https://nodejs.org>.

```bash
cd gsystem-editor-de
npm install            # einmalig
npm run desktop        # App direkt starten
npm run dist:mac       # Installer bauen → release/G-System Editor-<version>-universal.dmg
```

`.dmg` öffnen und „G-System Editor“ in den Programme-Ordner ziehen. Die App ist nicht von Apple notarisiert. Beim ersten Start daher **Rechtsklick → Öffnen**. Meldet macOS „beschädigt“ (nur bei Dateien aus dem Internet), im Terminal:

```bash
xattr -cr "/Applications/G-System Editor.app"
```

## Windows-Installer (.exe)

Am einfachsten über GitHub:

1. Projekt in ein eigenes GitHub-Repository hochladen (VS Code → Quellcodeverwaltung → „Auf GitHub veröffentlichen“).
2. **Actions → „Installer bauen“ → Run workflow**.
3. Nach ca. 10 Minuten unter **Artifacts** herunterladen: `G-System-Editor-macOS` (.dmg/.zip) und `G-System-Editor-Windows` (Setup-.exe und portable .exe).

Alternativ direkt auf einem Windows-PC: `npm install` und `npm run dist:win`.
Die `.exe` ist nicht signiert: SmartScreen → **Weitere Informationen → Trotzdem ausführen**. Unter Windows kann ein MIDI-Port nur von einem Programm gleichzeitig benutzt werden.

**Hinweis zur GPL:** Wenn du die Installer an andere weitergibst, muss der Quelltext mitgeliefert oder verlinkt werden (z. B. über das GitHub-Repository). Für den eigenen Gebrauch gilt nichts Besonderes.

## Verbindung

- **USB**: Das G-System ist ein treiberloses USB-MIDI-Gerät. Einfach anschließen und in der App „Verbinden“ wählen.
- **MIDI-Buchsen**: alternativ über ein MIDI-Interface (z. B. MIDISPORT 8×8): G-System MIDI OUT → Interface IN, Interface OUT → G-System MIDI IN. Das Lesen der Bänke dauert dann etwas länger.
- In der MIDI-Ansicht muss die **SysEx ID** mit der Einstellung am Gerät übereinstimmen (Global › MIDI › SysEx ID, Standard 1). Für den Preset-Aufruf aus dem Editor muss am Gerät **Prg. Change In** eingeschaltet sein.
- Erscheint das G-System am Mac nicht: In „Audio-MIDI-Setup → Fenster → MIDI-Studio“ prüfen, ob es dort auftaucht. Alte TC-Treiber aus `/Library/Audio/MIDI Drivers` entfernen und neu starten. Direkt am Mac anschließen, ohne Dock.

## Vor dem ersten Schreiben

Zuerst **alle Bänke lesen** und über das Menü ⋮ → **„Alle Bänke exportieren (.syx)“** sichern. Store überschreibt die Plätze im G-System.

## Entwicklung

```bash
npm run dev     # Web-Version mit Vite, im Chrome öffnen
npm test        # Tests (vitest)
npm run build   # Typprüfung + Produktions-Build nach dist/
```

Die Oberflächentexte stehen direkt in `web/src/ui/*.ts`, das Geräteformat in `web/src/core/`.
