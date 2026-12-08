# G-System Editor – Manual

*Deutsch: [ANLEITUNG.md](ANLEITUNG.md)*

## Overview

The G-System Editor reads, edits and backs up all presets and settings of the TC Electronic G-System from a computer. It replaces the old Vyzor editor and runs on macOS, Windows, Linux and Android, in English and German.

- **Banks**: read, search, rename, copy, swap and back up all 40 banks of 5 presets
- **Preset editor**: all 8 effect blocks with every parameter, plus loops, insert, relay, boost, routing, tempo and pedal assignments
- **Live**: hear every change on the unit at once, without storing anything
- **Store**: write presets to the G-System; each one is read back to verify
- **Several G-Systems**: each unit with its own workspace and its own colour
- **Files**: open and export Vyzor banks (.sqs) and SysEx files (.syx)

This manual covers the international edition 1.0.5-intl.1. It is based on the free editor by davidavalanches and licensed under the GPL-3.0.

## Installation

There is an installer for each system; the editor needs no internet connection and no other software.

| System | File | Note |
| --- | --- | --- |
| Mac with Apple chip (M1 and later) | G-System Editor-…-arm64.dmg | almost all Macs from 2021 on |
| Mac with Intel processor | G-System Editor-….dmg (without “arm64”) | older Macs |
| Windows 10/11 | G-System Editor Setup ….exe | installer; or the portable .exe without installing |

**Mac**

1. Double-click the .dmg file.
2. Drag “G-System Editor” into the Applications folder.
3. On first launch, start the app in the Finder with **right-click → Open** and confirm. The app is not notarised by Apple, so macOS asks once.
4. If macOS says the app is “damaged”, run this once in Terminal: `xattr -cr "/Applications/G-System Editor.app"`

**Windows**

1. Run the setup file and choose the language.
2. At the SmartScreen warning, click **More info → Run anyway**. The app is not signed.
3. The installer puts a shortcut on the desktop.

To update, simply install the new version over the old one. Banks, settings and colours are kept.

## Connecting the G-System

The editor talks to the G-System over USB or through the MIDI sockets. On Connect it finds the right port by itself.

**Over USB (recommended)**: connect the G-System with a USB cable (USB-B) directly to the computer, without a hub or dock. No driver is needed. On an Android phone, use an OTG adapter.

**Through a MIDI interface**: G-System MIDI OUT → interface MIDI IN and interface MIDI OUT → G-System MIDI IN. Both cables are needed, because the editor requests data and receives the answer.

**Settings on the G-System, check once:**

| Setting on the unit | Value | Used for |
| --- | --- | --- |
| Global › MIDI › SysEx ID | 1 (default); different IDs for two units | recognising the unit, and Store |
| Global › MIDI › Prg. Change In | On | recalling presets from the editor |

**Connect:**

1. Switch the G-System on and plug it in.
2. In the editor, click **Connect**.
3. The editor tries every MIDI port in turn until the G-System answers. With many ports this takes up to 15 seconds the first time; then it remembers the right one.
4. The first time a new G-System connects, the editor asks for a name, such as “Rehearsal room”.

The dot on the MIDI icon in the left rail shows the state: green = connected, red = connection lost.

## First steps: read and back up the banks

Before the first Store, always read all banks and save them to a file. That way the previous state can be restored at any time.

1. After connecting, choose **Read all banks**. Over USB this takes about 2½ minutes; the list fills in as presets arrive. Slots not read yet are grey and locked.
2. Choose **⋮ → Export all banks (.syx)** and keep the file somewhere safe.
3. Optionally also **Export all banks (.sqs)…** for a file in Vyzor format.

Reading a single bank is quicker: in the bank menu (the three dots on the bank), **Read bank … from the G-System**, about 0.8 seconds per preset.

Banks once read stay in the editor. Next time, choose **Continue with last session** and keep working, even without the unit connected.

## Editing presets

In the **Preset** view, the effect blocks are at the top, the loops and boost below them, and the parameters of the selected block at the bottom.

- **Effect blocks**: Filter, Comp, Mod, Pitch, Delay, Reverb, EQ and Gate. The switch in a tile turns the block on or off; clicking its name shows its parameters. Blocks that are on are tinted.
- **Effect type**: choose it at the top of the parameter area. Each type shows only the parameters it has according to the G-System manual.
- **Knobs**: drag up or down with the mouse; hold Shift for fine steps; double-click opens fine adjustment. With the keyboard: arrow keys, Page Up/Down, Home and End.
- **Loops, insert, relay, boost**: switch them on and off in the row under the blocks. A long press or right-click on a loop names the pedal in it.
- **Routing** and **Modifiers**: their own tiles for the signal path, output levels, relays and pedal/encoder assignments.
- **Tempo**: tap it in the display at the top. When the tempo changes, the editor recalculates delay and modulation times, as the unit does.

**Live and Store:**

| Function | What happens | Kept? |
| --- | --- | --- |
| Live (switch at the top) | Every change goes straight into the G-System’s working memory; the editor follows preset changes made with your foot | No, until the next preset change |
| Store | Saves the preset in the editor and, when connected, in the G-System; the editor then reads it back to verify | Yes |
| Undo (arrow at the top) | Back to the preset before the changes | – |

The **Modified** light is on while a preset is not stored. Offline, stored presets go into the **Store (n)** list and are written at the next connection.

Under **Compare**, the preset can be compared with its stored version or another slot; single values or whole blocks can be copied over with **← Take**.

## Managing banks and presets

The **Banks** view shows all 40 banks at a glance, with the details of the selected preset on the right. Every change can be undone (⋮ menu or Cmd+Z / Ctrl+Z) and waits in the **Store (n)** list until it is written to the G-System.

| Task | How |
| --- | --- |
| Open a preset | Double-click it, or **Open in editor** |
| Rename, copy, paste, clear | Right-click or long press on the preset; names in plain ASCII characters |
| Swap or copy presets | Drag a preset onto another and choose swap or copy |
| Swap or copy banks | Drag a bank’s header onto another bank, or ⋮ → “Swap this bank with…” |
| Clear a bank | Bank menu → **Clear bank**; the unit gets empty presets named “Empty” |
| Protect a bank | Bank menu → **Protect from writing**; the editor writes nothing to that bank |
| Find a preset | Magnifier at the top right, search by name |
| Send a bank to the unit | Bank menu → **Send bank to the G-System** overwrites the bank on the unit with the editor’s version |
| Send all banks to the unit | File menu → **Send all banks to the G-System…** writes every preset in turn (asks first, verifies each preset, skips protected banks; about 3–4 minutes) |

**Store list**: clicking **Store (n)** shows every preset not written yet. From there they can be written to the G-System (each one verified), removed from the list, or replaced by the unit’s version.

## Several G-Systems and their colours

Each G-System has its own workspace in the editor: its own banks, Store list, protected banks, settings and favourites. Presets meant for one unit never end up on another by mistake.

1. Give each G-System its own **SysEx ID** on the unit (Global › MIDI › SysEx ID), for example 1 and 2. That is how the editor tells them apart.
2. The first time a unit connects, the editor creates a workspace for it and asks for a name.
3. The top of the left rail shows which G-System is being edited. Click it to switch workspaces, also without a unit connected. With a unit connected, disconnect first.
4. In the same menu: **Rename this G-System…** and **Colour of this G-System…**.

**Colours**: the editor comes in the colours of the three G-System editions, **Silver**, **Red** and **Black**. Clicking one of the three colour dots at the bottom of the rail sets the colour of the current G-System. When a unit connects or you switch workspace, the editor changes to that unit’s colour, so you always see which unit you are working on.

**Copying between units**: in the menu of a preset or bank, choose **Copy to the other G-System…** and enter the target slot. The presets wait in the other workspace’s Store list until that unit is connected.

## Settings and switches

The **Settings** and **Switches** views show the settings that apply to all presets. They are read from the G-System on connecting and stay visible offline afterwards.

- **Settings**: levels (such as Boost Max), MIDI settings and the unit’s other global settings. Change values, then **Send**; the editor writes them to the G-System and reads them back to verify. **Cancel** discards the changes, **Re-read** fetches the current values from the unit.
- **Switches**: shows the pedalboard as on the unit. Click a switch and assign it a function. EDIT, UP and DOWN have fixed functions and cannot be reassigned.

Offline you can prepare changes; the number on **Send (n)** shows how many are pending. They are sent at the next connection.

## Files: .sqs and .syx

The editor works with two file formats. Both can be opened and imported from any G-System; the SysEx ID does not matter.

| Format | What it is | Typical use |
| --- | --- | --- |
| .syx | SysEx dump, the standard format for MIDI data | backing up all banks, exchange with other programs |
| .sqs | bank file of the old Vyzor editor | reusing old Vyzor backups |

All commands are in the **⋮** menu:

- **Open a file (.sqs, .syx)…** replaces the editor’s bank with the file.
- **Import banks from a file…** takes only the banks you pick, into the same banks or into the bank shown. The rest stays as it is; imported presets wait in the Store list.
- **Export all banks (.syx)** and **(.sqs)…** save everything. For the .sqs export the editor asks for an existing Vyzor file as a template; it is not modified.
- To export a single bank: bank menu → **Export bank (.syx)**.

On a Mac, exported files go to the Downloads folder.

## Language and appearance

- **Language**: the editor starts in the system language. Change it with **⋮ → Language…** and choose English or Deutsch; the app restarts briefly. Terms printed on the G-System itself (Store, Live, Boost, Routing, effect and parameter names) are the same in both languages.
- **Colour**: with the three colour dots at the bottom of the left rail, or **⋮ → Appearance…**. The choice applies to the current G-System (see “Several G-Systems and their colours”).
- **Full screen**: on a Mac with the green button or Ctrl+Cmd+F. The editor also adapts to small windows and phone screens.

## Troubleshooting

| Problem | Solution |
| --- | --- |
| “No G-System found” | Is the G-System on? Connected by USB directly to the computer, without a hub or dock? With a MIDI interface, are both cables (IN and OUT) plugged in? The message lists every port it checked. |
| The G-System doesn’t appear on a Mac | Check **Audio MIDI Setup → Window → MIDI Studio**. Remove old TC Electronic drivers from `/Library/Audio/MIDI Drivers` and restart the Mac. Try another cable or USB port. |
| Windows can’t find the port | On Windows a MIDI port can be used by one program at a time: close other MIDI programs (DAW, MIDI-OX). |
| The unit doesn’t follow preset changes | Switch **Prg. Change In** on, on the G-System. The editor offers to do this too. |
| Store is not confirmed | The SysEx ID in the editor’s MIDI view must match the unit’s. No other program may use the MIDI port. |
| “Memory damaged” on a slot | The G-System reports a faulty memory slot. The editor protects that bank until a new read finds it healthy. |
| macOS says the app is “damaged” | In Terminal: `xattr -cr "/Applications/G-System Editor.app"` |
| Reading stops | Check the connection and connect again. Presets already read are kept; missing slots stay grey until they are read. |

More help and the source code are in the project’s GitHub repository.
