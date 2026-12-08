# G-System Editor – Anleitung

*English: [MANUAL.md](MANUAL.md)*

## Überblick

Der G-System Editor liest, bearbeitet und sichert alle Presets und Einstellungen des TC Electronic G-System vom Computer aus. Er ersetzt den alten Vyzor-Editor und läuft auf macOS, Windows, Linux und Android, auf Deutsch und Englisch.

- **Bänke**: alle 40 Bänke mit je 5 Presets lesen, durchsuchen, umbenennen, kopieren, tauschen und sichern
- **Preset-Editor**: alle 8 Effektblöcke mit sämtlichen Parametern, dazu Loops, Insert, Relay, Boost, Routing, Tempo und Pedal-Zuweisungen
- **Live**: jede Änderung sofort am Gerät hören, ohne etwas zu speichern
- **Store**: Presets ins G-System schreiben, jedes wird zur Kontrolle zurückgelesen
- **Mehrere G-Systeme**: jedes Gerät mit eigenem Arbeitsbereich und eigener Farbe
- **Dateien**: Vyzor-Bänke (.sqs) und SysEx-Dateien (.syx) öffnen und exportieren

Diese Anleitung beschreibt die internationale Fassung 1.0.5-intl.1. Sie basiert auf dem freien Editor von davidavalanches und steht unter der Lizenz GPL-3.0.

## Installation

Für jeden Rechner gibt es einen eigenen Installer, eine Internetverbindung oder zusätzliche Programme braucht der Editor nicht.

| System | Datei | Hinweis |
| --- | --- | --- |
| Mac mit Apple-Chip (M1 und neuer) | G-System Editor-…-arm64.dmg | für fast alle Macs ab 2021 |
| Mac mit Intel-Prozessor | G-System Editor-….dmg (ohne „arm64“) | ältere Macs |
| Windows 10/11 | G-System Editor Setup ….exe | Installer; alternativ die portable .exe ohne Installation |

**Mac**

1. Die .dmg-Datei doppelklicken.
2. „G-System Editor“ in den Ordner Programme ziehen.
3. Beim ersten Start die App im Finder mit **Rechtsklick → Öffnen** starten und bestätigen. Die App ist nicht von Apple notarisiert, deshalb fragt macOS einmal nach.
4. Meldet macOS, die App sei „beschädigt“, im Terminal einmal eingeben: `xattr -cr "/Applications/G-System Editor.app"`

**Windows**

1. Die Setup-Datei starten und die Sprache wählen.
2. Bei der SmartScreen-Warnung auf **Weitere Informationen → Trotzdem ausführen** klicken. Die App ist nicht signiert.
3. Der Installer legt eine Verknüpfung auf dem Desktop an.

Beim Aktualisieren die neue Version einfach darüber installieren. Bänke, Einstellungen und Farben bleiben erhalten.

## G-System verbinden

Der Editor spricht mit dem G-System über USB oder über die MIDI-Buchsen. Beim Verbinden sucht er selbst den richtigen Anschluss.

**Per USB (empfohlen)**: Das G-System mit einem USB-Kabel (USB-B) direkt an den Rechner anschließen, ohne Hub oder Dock. Ein Treiber ist nicht nötig. Am Android-Handy geht es mit einem OTG-Adapter.

**Per MIDI-Interface**: G-System MIDI OUT → Interface MIDI IN und Interface MIDI OUT → G-System MIDI IN. Beide Kabel sind nötig, weil der Editor Daten anfordert und die Antwort empfängt.

**Einstellungen am G-System, einmalig prüfen:**

| Einstellung am Gerät | Wert | Wofür |
| --- | --- | --- |
| Global › MIDI › SysEx ID | 1 (Standard); bei zwei Geräten verschiedene IDs | Erkennung des Geräts und Store |
| Global › MIDI › Prg. Change In | On | Preset-Aufruf aus dem Editor |

**Verbinden:**

1. G-System einschalten und anschließen.
2. Im Editor auf **Verbinden** klicken.
3. Der Editor prüft alle MIDI-Anschlüsse nacheinander, bis das G-System antwortet. Bei vielen Anschlüssen dauert das beim ersten Mal bis zu 15 Sekunden, danach merkt er sich den richtigen.
4. Beim ersten Kontakt mit einem neuen G-System fragt der Editor nach einem Namen, zum Beispiel „Proberaum“.

Der Punkt am MIDI-Symbol in der linken Leiste zeigt den Zustand: grün = verbunden, rot = Verbindung verloren.

## Erste Schritte: Bänke lesen und sichern

Vor dem ersten Speichern ins Gerät immer alle Bänke lesen und als Datei sichern. So lässt sich jederzeit der alte Zustand wiederherstellen.

1. Nach dem Verbinden **Alle Bänke lesen** wählen. Das dauert per USB etwa 2½ Minuten; die Liste füllt sich nach und nach. Noch nicht gelesene Plätze sind grau und gesperrt.
2. Menü **⋮ → Alle Bänke exportieren (.syx)** wählen und die Datei an einem sicheren Ort ablegen.
3. Optional zusätzlich **Alle Bänke exportieren (.sqs)** für eine Datei im Vyzor-Format.

Nur eine Bank lesen geht schneller: im Bankmenü (die drei Punkte an der Bank) **Bank vom G-System lesen**, etwa 0,8 Sekunden pro Preset.

Die gelesenen Bänke bleiben im Editor gespeichert. Beim nächsten Start wählst du **Letzte Sitzung fortsetzen** und kannst auch ohne angeschlossenes Gerät weiterarbeiten.

## Presets bearbeiten

In der Ansicht **Preset** stehen oben die Effektblöcke, darunter Loops und Boost, unten die Parameter des gewählten Blocks.

- **Effektblöcke**: Filter, Comp, Mod, Pitch, Delay, Reverb, EQ und Gate. Der Schalter in der Kachel schaltet den Block ein oder aus, ein Klick auf den Namen zeigt seine Parameter. Eingeschaltete Blöcke sind farbig hinterlegt.
- **Effekttyp**: oben im Parameterbereich auswählen. Jeder Typ zeigt nur die Parameter, die es laut G-System-Handbuch dafür gibt.
- **Regler**: mit der Maus nach oben oder unten ziehen; mit gedrückter Umschalttaste fein einstellen; Doppelklick öffnet die Feineinstellung. Mit der Tastatur gehen Pfeiltasten, Bild↑/↓, Pos1 und Ende.
- **Loops, Insert, Relay, Boost**: in der Leiste unter den Blöcken an- und ausschalten. Lange drücken oder Rechtsklick auf einen Loop vergibt einen Namen für das Pedal darin.
- **Routing** und **Modifiers**: eigene Kacheln für Signalweg, Ausgangspegel, Relais sowie Pedal- und Encoder-Zuweisungen.
- **Tempo**: oben im Display antippen. Ändert sich das Tempo, rechnet der Editor Delay- und Modulationszeiten mit, wie das Gerät.

**Live und Store:**

| Funktion | Was passiert | Bleibt erhalten? |
| --- | --- | --- |
| Live (Schalter oben) | Jede Änderung geht sofort in den Arbeitsspeicher des G-Systems; Preset-Wechsel am Fußschalter folgt der Editor | Nein, bis zum nächsten Preset-Wechsel |
| Store | Speichert das Preset im Editor und, falls verbunden, im G-System; danach liest der Editor es zur Kontrolle zurück | Ja |
| Rückgängig (Pfeil oben) | Zurück zum Stand vor den Änderungen | – |

Die Anzeige **Geändert** leuchtet, solange ein Preset nicht gespeichert ist. Ohne Verbindung landen gespeicherte Presets in der Liste **Store (n)** und werden beim nächsten Verbinden geschrieben.

Unter **Vergleich** lässt sich das Preset mit der gespeicherten Version oder einem anderen Platz vergleichen; einzelne Werte oder ganze Blöcke lassen sich mit **← Übernehmen** übertragen.

## Bänke und Presets verwalten

Die Ansicht **Bänke** zeigt alle 40 Bänke auf einen Blick, rechts die Details des gewählten Presets. Alle Änderungen lassen sich rückgängig machen (Menü ⋮ oder Cmd+Z / Strg+Z) und landen in der Liste **Store (n)**, bis sie ins G-System geschrieben sind.

| Aufgabe | So geht es |
| --- | --- |
| Preset öffnen | Doppelklick auf das Preset oder **Im Editor öffnen** |
| Umbenennen, kopieren, einfügen, leeren | Rechtsklick oder lange drücken auf das Preset; Namen nur mit Zeichen ohne Umlaute |
| Presets tauschen oder kopieren | Preset auf ein anderes ziehen und „tauschen“ oder „kopieren“ wählen |
| Bänke tauschen oder kopieren | Bankkopf auf eine andere Bank ziehen, oder Menü ⋮ → „Diese Bank tauschen mit …“ |
| Bank leeren | Bankmenü → **Bank leeren**; das Gerät bekommt leere Presets mit dem Namen „Empty“ |
| Bank schützen | Bankmenü → **Schreibschutz**; in diese Bank schreibt der Editor nichts mehr |
| Preset suchen | Lupe oben rechts, nach Namen suchen |
| Bank ans Gerät senden | Bankmenü → **Bank ans G-System senden** überschreibt die Bank im Gerät mit der Editor-Version |
| Alle Bänke ans Gerät senden | Datei-Menü → **Alle Bänke ans G-System senden …** schreibt alle Presets nacheinander (mit Rückfrage, je Preset geprüft, gesperrte Bänke werden übersprungen; ca. 3–4 Minuten) |

**Store-Liste**: Ein Klick auf **Store (n)** zeigt alle noch nicht geschriebenen Presets. Dort lassen sie sich ins G-System schreiben (jedes wird geprüft), aus der Liste entfernen oder durch die Version aus dem Gerät ersetzen.

## Mehrere G-Systeme und Gerätefarben

Jedes G-System hat im Editor seinen eigenen Arbeitsbereich: eigene Bänke, eigene Store-Liste, eigene geschützte Bänke, eigene Global-Einstellungen und eigene Favoriten. Presets für das eine Gerät landen so nie aus Versehen im anderen.

1. Jedem G-System am Gerät eine eigene **SysEx ID** geben (Global › MIDI › SysEx ID), zum Beispiel 1 und 2. Daran erkennt der Editor die Geräte.
2. Beim ersten Verbinden legt der Editor automatisch einen Arbeitsbereich an und fragt nach einem Namen.
3. Oben in der linken Leiste steht, welches G-System gerade bearbeitet wird. Ein Klick darauf wechselt den Arbeitsbereich, auch ohne angeschlossenes Gerät. Bei einem verbundenen Gerät vorher trennen.
4. Im selben Menü: **Dieses G-System umbenennen …** und **Farbe dieses G-Systems …**.

**Farben**: Der Editor gibt es in den drei Farben der G-System-Ausführungen, **Silber**, **Rot** und **Schwarz**. Ein Klick auf einen der drei Farbpunkte unten in der Leiste legt die Farbe für das aktuelle G-System fest. Beim Verbinden oder Wechseln des Arbeitsbereichs schaltet der Editor automatisch auf dessen Farbe um. So ist immer sichtbar, an welchem Gerät du arbeitest.

**Zwischen Geräten kopieren**: Im Menü eines Presets oder einer Bank **Zum anderen G-System kopieren …** wählen und den Zielplatz angeben. Die Presets warten im anderen Arbeitsbereich in der Store-Liste, bis jenes Gerät verbunden ist.

## Global-Einstellungen und Fußschalter

Die Ansichten **Global** und **Fußschalter** zeigen die Einstellungen, die für alle Presets gelten. Sie werden beim Verbinden vom G-System gelesen und bleiben danach auch offline sichtbar.

- **Global**: Pegel (zum Beispiel Boost Max), MIDI-Einstellungen und weitere Grundeinstellungen des Geräts. Werte ändern, dann **Senden**; der Editor schreibt sie ins G-System und liest sie zur Kontrolle zurück. **Abbrechen** verwirft die Änderungen, **Neu lesen** holt die aktuellen Werte vom Gerät.
- **Fußschalter**: zeigt das Pedalboard wie am Gerät. Einen Schalter anklicken und ihm eine Funktion zuweisen. EDIT, UP und DOWN haben feste Funktionen und lassen sich nicht neu belegen.

Ohne Verbindung kannst du Änderungen vorbereiten; die Zahl auf dem Knopf **Senden (n)** zeigt, wie viele offen sind. Sie werden beim nächsten Verbinden gesendet.

## Dateien: .sqs und .syx

Der Editor arbeitet mit zwei Dateiformaten. Beide lassen sich von jedem G-System öffnen und importieren, die SysEx ID spielt dabei keine Rolle.

| Format | Was es ist | Typische Verwendung |
| --- | --- | --- |
| .syx | SysEx-Dump, Standardformat für MIDI-Daten | Sicherung aller Bänke, Austausch mit anderen Programmen |
| .sqs | Bankdatei des alten Vyzor-Editors | Alte Vyzor-Sicherungen weiterverwenden |

Alle Befehle stehen im Menü **⋮**:

- **Datei öffnen (.sqs, .syx) …** ersetzt die Bank im Editor durch die Datei.
- **Bänke aus Datei importieren …** übernimmt nur ausgewählte Bänke, wahlweise in dieselben Bänke oder in die gerade angezeigte. Der Rest bleibt unverändert; die importierten Presets warten in der Store-Liste.
- **Alle Bänke exportieren (.syx)** und **(.sqs) …** sichern alles. Für den .sqs-Export fragt der Editor nach einer vorhandenen Vyzor-Datei als Vorlage; diese wird nicht verändert.
- Eine einzelne Bank exportierst du über das Bankmenü → **Bank exportieren (.syx)**.

Am Mac landen exportierte Dateien im Ordner Downloads.

## Sprache und Aussehen

- **Sprache**: Der Editor startet in der Sprache des Systems, auf einem deutschen Mac also auf Deutsch. Umstellen über **⋮ → Sprache …** und dann Deutsch oder English wählen; die App startet kurz neu. Begriffe, die so auf dem G-System stehen (Store, Live, Boost, Routing, Effekt- und Parameternamen), bleiben in beiden Sprachen gleich.
- **Farbe**: über die drei Farbpunkte unten in der linken Leiste oder **⋮ → Aussehen …**. Die Wahl gilt für das aktuelle G-System (siehe Abschnitt „Mehrere G-Systeme und Gerätefarben“).
- **Vollbild**: am Mac über den grünen Knopf oder Ctrl+Cmd+F. Der Editor passt sich auch kleinen Fenstern und Handy-Bildschirmen an.

## Problemlösung

| Problem | Lösung |
| --- | --- |
| „Kein G-System gefunden“ | G-System eingeschaltet? Per USB direkt am Rechner, ohne Hub oder Dock? Bei MIDI-Interface beide Kabel (IN und OUT) gesteckt? Die Meldung listet alle geprüften Anschlüsse auf. |
| G-System erscheint am Mac nicht | In **Audio-MIDI-Setup → Fenster → MIDI-Studio** nachsehen. Alte TC-Electronic-Treiber aus `/Library/Audio/MIDI Drivers` entfernen und den Mac neu starten. Anderes Kabel oder anderen USB-Anschluss probieren. |
| Windows findet den Port nicht | Unter Windows kann ein MIDI-Port nur von einem Programm gleichzeitig benutzt werden: andere MIDI-Programme (DAW, MIDI-OX) schließen. |
| Preset wechselt am Gerät nicht mit | Am G-System **Prg. Change In** einschalten. Der Editor bietet das auch selbst an. |
| Store wird nicht bestätigt | SysEx ID in der MIDI-Ansicht des Editors muss mit der am Gerät übereinstimmen. Kein anderes Programm darf den MIDI-Port nutzen. |
| „Speicher beschädigt“ an einem Platz | Das G-System meldet einen defekten Speicherplatz. Der Editor schützt die Bank automatisch, bis ein erneutes Lesen sie als gesund erkennt. |
| Mac meldet „beschädigt“ beim Start | Im Terminal: `xattr -cr "/Applications/G-System Editor.app"` |
| Lesen bricht ab | Verbindung prüfen und erneut verbinden. Bereits gelesene Presets bleiben erhalten; fehlende Plätze bleiben grau, bis sie gelesen sind. |

Weitere Hilfe und den Quellcode gibt es im GitHub-Repository des Projekts.
