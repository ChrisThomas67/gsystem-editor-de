This program is a modified version of “G-System Editor” by davidavalanches
(https://github.com/davidavalanches/gsystem-editor), licensed under the GNU General Public
License version 3 (see LICENSE).

Changes (November 2026): multilingual interface (English, German; web/src/i18n.ts,
web/src/i18n/); modern design in the colours of the three G-System editions, with a colour per
unit (web/src/modern.css, web/src/ui/skin.ts, web/src/ui/units.ts); automatic detection of the
G-System's MIDI port; installer configuration (.dmg, NSIS setup, portable .exe); ad-hoc signing
with codesign on macOS; maximised window instead of full screen; GitHub workflow building the
installers. Changed files: web/index.html, web/src/main.ts, web/src/ui/*.ts,
web/src/midi/transport.ts, desktop/main.cjs, scripts/adhoc-sign.cjs, package.json,
package-lock.json, README.md, README.de.md, .github/workflows/build.yml.

Diese Fassung ist eine geänderte Version des oben genannten Programms (GPL-3.0).
